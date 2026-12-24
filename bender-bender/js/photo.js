// Bend from a picture: four corners of something of a known size give the scale, a few taps give the path, and
// bender_core works out what to cut and where to mark it.
//
// Works for a run on one flat surface. The rectangle has to be on that same surface.
import * as core from './core.js';
import { phone } from './device.js';
import { tidy } from './jobs.js';
import { homography, inOrder, lieOnPlane, squareUp, through } from './plane.js';
import { FOUND, TAPPED, doubt, giveOrTake, snap } from './sight.js';
import { el, settings } from './ui.js';

const KNOWN = [
  ['A sheet of paper, sideways', 11, 8.5], ['A sheet of paper, upright', 8.5, 11], ['A 4" square box', 4, 4], ['A block (16 × 8)', 15.625, 7.625],
  ['A ceiling tile (48 × 24)', 47.75, 23.75], ['A door (36 × 80)', 36, 80], ['My own size', 0, 0],
];
export class PhotoPlanner {
  constructor(practice) {
    this.practice = practice;
    this.canvas = el('#photo');
    this.g = this.canvas.getContext('2d');
    this.corners = [];
    this.path = [];
    this.stage = 'picture';
    this.canvas.onpointerdown = (e) => this.down(e);
    this.canvas.onpointermove = (e) => this.move(e);
    this.canvas.onpointerup = this.canvas.onpointercancel = (e) => { if (e.pointerId === this.drag?.id) { this.drag = null; if (this.stage === 'corners') this.settle(); this.draw(); } };
    this.panel = el('#photopanel');
    this.show();
  }

  show() {
    const p = this.panel;
    const file = `<div class="row">${phone ? '<label class="go button">Take a picture<input id="shot" type="file" accept="image/*" capture="environment" hidden></label>' : ''}
      <label class="button${phone ? '' : ' go'}">${phone ? 'From my photos' : 'Choose a picture'}<input id="pick" type="file" accept="image/*" hidden></label></div>`;
    const sizes = KNOWN.map(([n], i) => `<option value="${i}">${n}</option>`).join('');
    p.innerHTML = {
      picture: `<p class="lead">Tape a sheet of paper flat on the wall by the run. Stand back and square to the wall, and get all of the run in.</p>
        ${file}<p class="hint">The paper gives the size. A box, a block or a tile will do too. The picture stays on this ${phone ? 'phone' : 'computer'}.</p>`,
      corners: `<p class="lead">Tap the four corners of the paper.</p>
        <label>What you are tapping<select id="known">${sizes}</select></label>
        <div class="row own" hidden><input id="ownw" type="number" inputmode="decimal" placeholder='width "' aria-label="Width, inches"><input id="ownh" type="number" inputmode="decimal" placeholder='height "' aria-label="Height, inches"></div>
        <p id="snapped" class="hint" role="status"></p>
        <div class="row"><button id="undo">Undo</button><button id="on" class="go" disabled>Next</button></div>`,
      path: `<p class="lead">Tap where the pipe starts, each turn, and where it ends.</p>
        <label class="check"><input id="square" type="checkbox" checked>Make nearly plumb and level lines true</label>
        <div class="row"><button id="undo">Undo</button><button id="on" class="go" disabled>Work it out</button></div>`,
      plan: '<div id="plan"></div>',
    }[this.stage];
    for (const id of ['#shot', '#pick']) p.querySelector(id)?.addEventListener('change', (e) => { const [file] = e.target.files; this.open(file).finally(() => { e.target.value = ''; }); });
    p.querySelector('#undo')?.addEventListener('click', () => { (this.stage === 'corners' ? this.corners : this.path).pop(); if (this.stage === 'corners') this.settle(); this.draw(); });
    p.querySelector('#on')?.addEventListener('click', () => this.on());
    const known = p.querySelector('#known');
    known?.addEventListener('change', () => { this.known = known.value; p.querySelector('.own').hidden = Number(known.value) !== KNOWN.length - 1; });
    if (known && this.known) { known.value = this.known; known.dispatchEvent(new Event('change')); }
    if (this.stage === 'plan') this.showPlan();
    this.draw();
  }

  async open(file) {
    if (!file) return;
    const link = URL.createObjectURL(file);
    const image = new Image();
    try {
      await new Promise((ok, no) => { image.onload = ok; image.onerror = no; image.src = link; });
      // A phone's picture is 12 to 48 million dots: keep a copy sharp enough for the magnifier and let the rest go,
      // or an iPhone throws the page out for using too much memory.
      const k = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
      const copy = document.createElement('canvas');
      copy.width = Math.round(image.naturalWidth * k);
      copy.height = Math.round(image.naturalHeight * k);
      if (!copy.width || !copy.height) throw new Error('empty');
      copy.getContext('2d').drawImage(image, 0, 0, copy.width, copy.height);
      if (this.image) this.image.width = this.image.height = 0;
      this.load(copy);
    } catch { this.tell('That picture could not be opened. Try another one.'); } finally {
      image.src = '';
      URL.revokeObjectURL(link);
    }
  }

  /** Something to put right, said on the page: a pop-up would throw away the tap. */
  tell(text) {
    let p = this.panel.querySelector('.bad.told');
    if (!p) { p = document.createElement('p'); p.className = 'bad told'; p.setAttribute('role', 'alert'); this.panel.append(p); }
    p.textContent = text;
  }

  load(image) {
    // Big enough to tap on, small enough for a weak phone.
    const k = Math.min(1, 1600 / Math.max(image.width, image.height));
    this.canvas.width = image.width * k;
    this.canvas.height = image.height * k;
    this.image = image;
    this.corners = [];
    this.path = [];
    this.found = null;
    this.gray = null;
    this.stage = 'corners';
    this.show();
  }

  /** Brings four taps onto the true corners by the edges between them. */
  settle() {
    const note = el('#snapped');
    this.found = null;
    if (this.corners.length < 4) { note.textContent = ''; return; }
    if (!this.gray) {
      const { width: w, height: h } = this.image, d = this.image.getContext('2d').getImageData(0, 0, w, h).data, gray = new Uint8ClampedArray(w * h);
      for (let i = 0; i < gray.length; i++) gray[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11;
      this.gray = { gray, w, h };
    }
    const k = this.image.width / this.canvas.width;
    const { corners, found } = snap(this.gray, this.corners.map((c) => c.map((v) => v * k)), 0.012 * Math.max(this.gray.w, this.gray.h));
    this.corners = corners.map((c) => c.map((v) => v / k));
    this.found = found;
    note.textContent = found.every(Boolean) ? 'Found its edges: the dots are on the true corners.' : 'Some edges are hard to see. Drag the dots right onto the corners.';
  }

  at(e) {
    const r = this.canvas.getBoundingClientRect();
    // The picture is fitted inside its box: there may be empty bands beside it.
    const k = Math.min(r.width / this.canvas.width, r.height / this.canvas.height);
    const on = (v, most) => Math.max(0, Math.min(most, v));
    return [on((e.clientX - r.left - (r.width - this.canvas.width * k) / 2) / k, this.canvas.width),
      on((e.clientY - r.top - (r.height - this.canvas.height * k) / 2) / k, this.canvas.height)];
  }

  down(e) {
    const list = this.stage === 'corners' ? this.corners : this.stage === 'path' ? this.path : null;
    // The heel of the hand or a second finger is not a tap.
    if (!list || !this.image || !e.isPrimary) return;
    try { this.canvas.setPointerCapture(e.pointerId); } catch { /* a made-up touch */ }
    const p = this.at(e);
    const near = 0.045 * Math.max(this.canvas.width, this.canvas.height);
    let i = list.findIndex((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < near);
    if (i < 0) {
      if (this.stage === 'corners' && list.length === 4) return;
      list.push(p);
      i = list.length - 1;
    }
    this.drag = { id: e.pointerId, list, i, x: e.clientX, y: e.clientY, at: p };
    this.draw();
  }

  move(e) {
    if (e.pointerId !== this.drag?.id) return;
    const p = this.at(e), { drag } = this, step = Math.hypot(e.clientX - drag.x, e.clientY - drag.y);
    // A slow finger moves the dot slower than itself, to land on a place smaller than a fingertip.
    const was = drag.list[drag.i], fine = step < 3 ? 0.4 : 1;
    drag.list[drag.i] = [was[0] + (p[0] - drag.at[0]) * fine, was[1] + (p[1] - drag.at[1]) * fine];
    Object.assign(drag, { x: e.clientX, y: e.clientY, at: p });
    this.draw();
  }

  on() {
    if (this.stage === 'corners') {
      const k = Number(el('#known').value);
      const [w, h] = k === KNOWN.length - 1 ? [Number(el('#ownw').value), Number(el('#ownh').value)] : KNOWN[k].slice(1);
      if (!(w > 0 && h > 0)) return this.tell('Type its width and height in inches.');
      // Inches on the wall, y up, from the bottom left corner.
      const wall = [[0, h], [w, h], [w, 0], [0, 0]];
      this.corners = inOrder(this.corners);
      this.wall = wall;
      this.toWall = homography(this.corners, wall);
      this.toPicture = homography(wall, this.corners);
      if (!this.toWall || !this.toPicture) return this.tell('Those four corners do not make a shape. Undo and tap them again in order.');
      this.stage = 'path';
    } else {
      const most = Math.max(this.canvas.width, this.canvas.height), square = el('#square').checked;
      const shaped = (points) => (square ? squareUp(points) : points);
      const run = (points) => core.run(settings.size, settings.brand, shaped(points).map(([x, y]) => [x, y, 0]));
      this.points = shaped(this.path.map((p) => through(this.toWall, p)));
      this.run = run(this.path.map((p) => through(this.toWall, p)));
      this.doubt = this.run.error ? null : doubt({
        corners: this.corners, wall: this.wall, path: this.path, tapSlip: TAPPED * most,
        slip: this.corners.map((_, k) => (this.found?.[k] ? FOUND : TAPPED) * most),
        work: (points) => { const r = run(points); return r.error ? null : { length: r.length, marks: r.marks.map((m) => m.mark), angles: r.marks.map((m) => tidy(m.angle)) }; },
      });
      this.stage = 'plan';
    }
    this.show();
  }

  showPlan() {
    const r = this.run, box = el('#plan');
    const back = '<button id="back">Move the points</button>';
    if (r.error) box.innerHTML = `<h3>That run will not work</h3><p>${r.error}</p><div class="row">${back}</div>`;
    else {
      const d = this.doubt, off = (v) => `± ${core.inches(giveOrTake(v))}`, rough = d.length > 1.5;
      box.innerHTML = `<h3>Cut ${core.catalog().sizes[settings.size]} EMT about ${roughly(r.length, d.length)}</h3>
        <p class="sure" id="sure">${rough ? `<b class="bad">Good for planning, too rough to cut from:</b> it could be off by ${core.inches(giveOrTake(d.length))}. For a closer answer stand closer, or tap something bigger than paper, like a door.`
    : `Give or take <b>${core.inches(giveOrTake(d.length))}</b>. A picture is a good guess, not a tape: check the length and the marks with a tape before you cut.`}${d.close ? ' One of the angles was a close call: check it too.' : ''}</p>
        ${r.length > 120 ? '<p class="bad">Longer than a 10 ft stick: it needs a coupling.</p>' : ''}
        ${r.total > 360 ? `<p class="bad">${tidy(r.total)}° of bends. Over 360° between pull points is not allowed: add a box or a conduit body.</p>` : ''}
        ${r.marks.length ? `<table><tr><th>Mark</th><th>From the end</th><th>Bend</th><th>Pull to</th><th>Turn pipe</th></tr>
        ${r.marks.map((m, i) => `<tr><td>${i + 1}</td><td><b>${roughly(m.mark, d.marks[i])}</b> <small>${off(d.marks[i])}</small></td><td>${tidy(m.angle)}°</td><td>${m.pullTo.toFixed(0)}°</td><td>${i ? tidy(turnBetween(r.marks[i - 1].roll, m.roll)) + '°' : '–'}</td></tr>`).join('')}</table>` : ''}
        <p class="hint" id="what">${r.parts.length ? `This is ${listed(r.parts.map((p) => p.name))}. Arrow on every mark. ${hooks(r.marks)}` : 'This is a straight piece: nothing to bend.'}</p>
        <button id="try" class="go wide">Practice it in 3D</button><div class="row">${back}<button id="lay">See the marks</button></div>`;
      el('#try').onclick = () => this.practice(this.run, 'shop');
      el('#lay').onclick = () => this.practice(this.run, 'camera');
    }
    el('#back').onclick = () => { this.stage = 'path'; this.show(); };
  }

  draw() {
    const { g, canvas: c } = this;
    c.hidden = !this.image;
    if (!this.image) return;
    const k = Math.max(c.width, c.height) / 900;
    g.drawImage(this.image, 0, 0, c.width, c.height);
    const line = (pts, color, width, close) => {
      g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
      if (close) g.closePath();
      g.strokeStyle = color; g.lineWidth = width * k; g.lineJoin = g.lineCap = 'round';
      g.stroke();
    };
    const dots = (pts, color) => pts.forEach((p, i) => {
      g.beginPath(); g.arc(p[0], p[1], 9 * k, 0, 7);
      g.fillStyle = color; g.fill(); g.lineWidth = 2.5 * k; g.strokeStyle = '#fff'; g.stroke();
      this.tag(String(i + 1), p[0] + 14 * k, p[1] - 14 * k, k);
    });
    line(this.corners, '#35d07f', 3, this.corners.length === 4);
    if (this.stage === 'corners') dots(this.corners, '#1b9e58');
    if (this.stage === 'path') { line(this.path, '#ffb300', 4); dots(this.path, '#e08600'); }
    if (this.stage === 'plan' && !this.run.error) this.drawPipe(k);
    if (this.drag) this.magnify(this.drag.list[this.drag.i], k);
    const on = el('#photopanel #on');
    if (on) on.disabled = this.stage === 'corners' ? this.corners.length < 4 : this.path.length < 2;
  }

  tag(text, x, y, k, back = '#111d') {
    const { g } = this;
    g.font = `700 ${17 * k}px system-ui, sans-serif`;
    const w = g.measureText(text).width + 12 * k;
    x = Math.min(x, this.canvas.width - w);
    g.fillStyle = back; g.beginPath(); g.roundRect(x, y - 13 * k, w, 26 * k, 6 * k); g.fill();
    g.fillStyle = back === '#111d' ? '#fff' : '#111'; g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText(text, x + 6 * k, y + k);
  }

  drawPipe(k) {
    const { g } = this;
    const shape = core.shape(settings.size, this.run.length, this.run.bends);
    if (!shape) return;
    const path = lieOnPlane(shape, this.points);
    const od = core.tool(settings.size, settings.brand).od;
    const pts = path.map((p) => through(this.toPicture, p));
    // As thick as the pipe really would be, there on the wall.
    const wide = path.map((p) => { const a = through(this.toPicture, p), b = through(this.toPicture, [p[0] + od, p[1]]), c = through(this.toPicture, [p[0], p[1] + od]); return Math.max(3 * k, Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - a[0], c[1] - a[1]))); });
    for (const [color, part] of [['#0007', 1.35], ['#8e969d', 1], ['#e6ebef', 0.4]]) {
      g.lineCap = 'round'; g.strokeStyle = color;
      for (let i = 1; i < pts.length; i++) { g.lineWidth = wide[i] * part; g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); g.stroke(); }
    }
    // Each offset or saddle by its name, in the middle of it, over the pipe.
    this.run.parts.filter((p) => p.count > 1).forEach((p) => {
      const near = (at) => { const j = path.findIndex((q) => q[2] >= at); return pts[j < 0 ? pts.length - 1 : j]; };
      const a = near(this.run.marks[p.first].mark), b = near(this.run.marks[p.first + p.count - 1].mark);
      this.tag(p.name.replace(/^an? /, ''), Math.max(4 * k, (a[0] + b[0]) / 2 - 90 * k), Math.max(a[1], b[1]) + 46 * k, k, '#35d07f');
    });
    this.run.marks.forEach((m, i) => {
      let j = path.findIndex((p) => p[2] >= m.mark);
      if (j < 1) j = 1;
      const [x, y] = pts[j], [a, b] = pts[j - 1];
      const l = Math.hypot(x - a, y - b) || 1, r = wide[j] * 0.9;
      g.strokeStyle = '#ff3b30'; g.lineWidth = 4 * k;
      g.beginPath(); g.moveTo(x - ((y - b) / l) * r, y + ((x - a) / l) * r); g.lineTo(x + ((y - b) / l) * r, y - ((x - a) / l) * r); g.stroke();
      this.tag(`${i + 1}: ${roughly(m.mark, this.doubt.marks[i])}, ${tidy(m.angle)}°`, x + 16 * k, y - 20 * k, k, '#ffd84a');
    });
  }

  /** What is under the finger, shown beside it. */
  magnify([x, y], k) {
    const { g, canvas: c } = this;
    const r = 75 * k, zoom = 3;
    const cx = x < c.width / 2 ? c.width - r - 10 * k : r + 10 * k, cy = r + 10 * k;
    g.save();
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip();
    g.fillStyle = '#222'; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    const s = this.image.width / c.width, span = r / zoom;
    g.drawImage(this.image, (x - span) * s, (y - span) * s, 2 * span * s, 2 * span * s, cx - r, cy - r, 2 * r, 2 * r);
    g.strokeStyle = '#ff3b30'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.moveTo(cx - r, cy); g.lineTo(cx + r, cy); g.moveTo(cx, cy - r); g.lineTo(cx, cy + r); g.stroke();
    g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 3 * k; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  }
}

/** A size no finer than it is known. */
const roughly = (inches, off) => { const to = off <= 0.3 ? 8 : off <= 0.8 ? 4 : 2; return core.inches(Math.round(inches * to) / to); };
const listed = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
const turnBetween = (a, b) => Math.abs(((b - a + 540) % 360) - 180);
function hooks(marks) {
  const all = new Set(marks.map((m) => m.hook));
  if (all.size === 1) return `Hook toward the ${all.has('A') ? 'end you measured from' : 'far end'}.`;
  return marks.map((m, i) => `Mark ${i + 1}: hook toward the ${m.hook === 'A' ? 'end you measured from' : 'far end'}.`).join(' ');
}
