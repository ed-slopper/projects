// Bending a pipe in 3D: mark it, set the bender, turn the pipe, bend, and see it go up on the wall. Everything the
// pipe does comes from bender_core; this file is the hands.
//
// One line at the top says what to do now, one thing at the bottom does it. The pipe lies along z: the hook side
// away from you, the long side toward you, the handle coming back to you.
import * as THREE from '../vendor/three.js';
import * as core from './core.js';
import * as motion from './motion.js';
import * as sound from './sound.js';
import { IN, benderModel, connectorGeometry, dispose, label, markRing, model, pipeEnds, pipeGeometry, placeOn, printGeometry, printInk, strapGeometry, v3 } from './models.js';
import { Coach } from './coach.js';
import { phone } from './device.js';
import { tidy } from './jobs.js';
import { grade, judge } from './judge.js';
import { Tape } from './tape.js';
import { el, saveStars, save, settings } from './ui.js';

const RAD = Math.PI / 180;
/** How fast arms can work the handle, degrees a second. */
const HANDLE_RATE = 75;
/** With tilt on, a thumb that slides this far (pixels) while holding is not a drag. */
const THUMB = 36;
/** With help on, a mark or the bender this close to its place goes to it, inches. */
const PULLS_IN = 0.2;
/** With help on, the handle rests this long past the place to let go before it goes on, degrees. */
const REST = 7;
/** The same with the phone as the bender. */
const REST_HANDS = 25;
/** Holding a key: how fast it pulls and turns, degrees a second. */
const KEY_PULL = 26, KEY_TURN = 50;
const NAMES = { arrow: 'Arrow', star: 'Star', notch: 'Notch' };
/** Where the pipe is worked, metres in the room: the middle of the floor. */
const BENCH = new THREE.Vector3(-0.1, 0, -0.3);
const smooth = (t) => t * t * (3 - 2 * t);

export class Lesson {
  /** `job`: see jobs.js. `done` is called to leave: 'again', 'next' or 'leave'. */
  constructor(shop, tool, job, done) {
    Object.assign(this, { shop, tool, job, done, size: job.size, brand: job.brand });
    /** The foot stays on by itself and the angle shows. */
    this.easy = settings.skill === 'apprentice';
    /** There is a right place for everything, and it is shown. */
    this.guided = this.easy && !job.free;
    this.bends = [];
    this.flats = [];
    this.marks = [];
    this.roll = 0;
    this.step = -1;
    this.phase = 'idle';
    this.view = null;
    this.orbit = { yaw: 0, pitch: 0, zoom: 1 };
    this.root = new THREE.Group();
    this.root.position.copy(BENCH);
    shop.scene.add(this.root);
    this.pipe = new THREE.Group();
    this.pipe.matrixAutoUpdate = false;
    this.root.add(this.pipe);
    this.skin = new THREE.Mesh(new THREE.BufferGeometry(), shop.steel);
    this.print = new THREE.Mesh(new THREE.BufferGeometry(), printInk());
    this.print.userData.noShadow = true;
    this.print.visible = this.size < 3;
    this.ends = pipeEnds(shop, tool);
    this.pipe.add(this.skin, this.print, this.ends);
    this.rings = new THREE.Group();
    this.pipe.add(this.rings);
    this.bender = benderModel(shop, tool);
    this.bender.visible = false;
    this.root.add(this.bender);
    this.eye = new THREE.Vector3(0.7, 1.4, 1.6);
    this.look = new THREE.Vector3(0, 0.1, 0);
    shop.casts = [this.root];
    shop.shadow.on([0, 1, 0], BENCH.toArray(), [0, 0, 1]);
    this.set = null;
    this.seat = { at: 24, hook: job.from };
    this.touches = new Map();
    this.panel = el('#work');
    this.rebuild();
    if (job.level) this.onWall();
    this.next();
  }

  // ---- The pipe as it is now

  rebuild() {
    const shape = core.shape(this.size, this.job.length, this.bends);
    // A bend run off the end of the pipe or into another one cannot be made.
    if (!shape) return false;
    this.shape = shape;
    this.skin.geometry.dispose();
    this.skin.geometry = pipeGeometry(shape, this.tool.od, this.shop.level, this.flats);
    if (this.print.visible) {
      this.print.geometry.dispose();
      this.print.geometry = printGeometry(shape, this.tool.od, this.size);
    }
    for (const r of this.rings.children) placeOn(r, shape, r.userData.at);
    for (const e of this.ends.children) placeOn(e, shape, e.userData.end * shape.length);
    this.shop.shadow.stale = true;
    return true;
  }

  addMark(at) {
    this.marks.push(at);
    const ring = markRing(this.shop, this.tool.od);
    ring.userData.at = at;
    this.rings.add(ring);
    placeOn(ring, this.shape, at);
  }

  /** Puts the pipe in the world for a place on it: that place on the bender, turned by `roll`. */
  seatPipe(along, hook, roll, angle, air) {
    const f = core.at(this.shape, along);
    const t = v3(f.tangent), up = v3(f.up);
    const toward = up.clone().applyAxisAngle(t, roll * RAD);
    const long = hook === 'A' ? t.clone() : t.clone().negate();
    const local = new THREE.Matrix4().makeBasis(long, toward, long.clone().cross(toward));
    const { radius: r, od, handle } = this.tool;
    const bender = new THREE.Matrix4();
    const turnBack = new THREE.Matrix4();
    // On the floor the shoe rolls along the pipe and the long side lies still.
    const place = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0));
    const contact = r * angle * RAD;
    const y = Math.max(od / 2, this.lift ?? 0);
    place.setPosition(0, y * IN, contact * IN);
    bender.makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1, 0, 0));
    turnBack.makeRotationX(angle * RAD);
    // Turned about the middle of the shoe.
    const middle = new THREE.Vector3(0, (y + r) * IN, contact * IN);
    bender.premultiply(turnBack);
    const down = new THREE.Vector3(0, -r * IN, 0).applyMatrix4(turnBack);
    bender.setPosition(middle.add(down));
    if (air) {
      // Handle down on the floor: the bender stands still and the pipe comes down round it.
      const stand = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0), new THREE.Vector3(1, 0, 0));
      stand.setPosition(0, (handle + r) * IN, 0);
      const move = stand.clone().multiply(bender.clone().invert());
      place.premultiply(move);
      bender.copy(stand);
    }
    const back = local.clone().transpose();
    const p = v3(f.position).multiplyScalar(-IN).applyMatrix4(back);
    this.pipe.matrix.copy(place).multiply(back.setPosition(p));
    this.pipe.matrixWorldNeedsUpdate = true;
    bender.decompose(this.bender.position, this.bender.quaternion, this.bender.scale);
    this.bender.scale.setScalar(IN);
    this.bender.userData.boot.userData.ride(angle);
    this.shop.shadow.stale = true;
  }

  lay() {
    const s = this.set;
    if (s) {
      const along = s.hook === 'A' ? s.start + this.tool.radius * s.angle * RAD : s.start - this.tool.radius * s.angle * RAD;
      this.seatPipe(along, s.hook, this.roll, s.angle, s.air);
    } else {
      this.lift = 0;
      this.seatPipe(this.focus ?? 24, this.seat.hook, this.roll, 0, false);
      // Bent parts hold it up off the floor.
      const low = this.lowest();
      const rest = this.tool.od / 2;
      if (low < rest) {
        this.lift = rest + rest - low;
        this.seatPipe(this.focus ?? 24, this.seat.hook, this.roll, 0, false);
      }
      this.bender.visible = this.phase === 'set';
    }
  }

  /** The lowest the pipe reaches, inches above the floor. */
  lowest(shape = this.shape) {
    const { n, count } = shape;
    const e = this.pipe.matrix.elements;
    let low = Infinity;
    for (let i = 0; i < count; i += 4) {
      const k = i * 10 + 1;
      low = Math.min(low, (e[1] * n[k] + e[5] * n[k + 1] + e[9] * n[k + 2]) + e[13] / IN);
    }
    return low;
  }

  /** Turns a pipe on the floor the way it lies best: bends up, not into the slab. */
  turnUp(shape) {
    const best = [0, 180, 90, 270].map((roll) => {
      this.roll = roll;
      this.lift = 0;
      this.seatPipe(this.focus, 'A', roll, 0, false);
      return { roll, low: Math.round(Math.max(0, -this.lowest(shape))) };
    }).reduce((a, b) => (b.low < a.low ? b : a));
    this.roll = best.roll;
  }

  // ---- The wall it is for

  /** The boxes and what is in the way, where the level has them. Room places, inches. */
  onWall() {
    const { level } = this.job;
    this.wall = new THREE.Group();
    this.shop.scene.add(this.wall);
    const put = (geometry, material) => { const m = new THREE.Mesh(geometry, material); m.scale.setScalar(IN); this.wall.add(m); return m; };
    const frame = (m, x, y, z, at) => { m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); m.position.copy(at).multiplyScalar(IN); };
    for (const e of [level.a, level.b]) {
      const at = v3(e.at), out = v3(e.leaves);
      if (!e.box) {
        const disc = put(new THREE.CylinderGeometry(1.1, 1.1, 0.12, 24), this.shop.lit);
        disc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out);
        disc.position.copy(at).addScaledVector(out, -0.3).multiplyScalar(IN);
        continue;
      }
      const z = v3(e.against), y = Math.abs(out.y) > 0.5 ? out.clone().multiplyScalar(Math.sign(out.y)) : new THREE.Vector3(0, 1, 0);
      const box = put(new THREE.BufferGeometry(), this.shop.zinc);
      model('box').then((g) => { box.geometry = g; this.shop.shadow.stale = true; }).catch(() => {});
      frame(box, y.clone().cross(z), y, z, at.clone().addScaledVector(out, -2).addScaledVector(z, -1.0625));
      const [middle, long] = this.span(at, y.clone().cross(z), z);
      if (long > 10) {
        const plate = put(new THREE.BoxGeometry(long, 5, 0.08), this.shop.duct);
        frame(plate, y.clone().cross(z), y, z, at.clone().addScaledVector(out, -2).addScaledVector(z, -1.1).addScaledVector(y.clone().cross(z), middle));
      }
      const c = put(connectorGeometry(this.tool.od), this.shop.zinc);
      frame(c, out, z, out.clone().cross(z), at);
      c.visible = false;
      c.userData.fitting = true;
    }
    for (const o of level.obstacles) {
      const low = v3(o.min), size = v3(o.max).sub(low), pipe = size.x < 3;
      const m = put(pipe ? new THREE.CylinderGeometry(size.x / 2, size.x / 2, size.y, 24) : new THREE.BoxGeometry(...size.toArray()), pipe ? this.shop.copper : this.shop.duct);
      m.position.copy(low.addScaledVector(size, 0.5)).multiplyScalar(IN);
    }
    // One good pipe, where it goes.
    const { target, length } = this.job;
    const good = core.levelCheck(level.index, this.brand, length, target), shape = core.shape(this.size, length, target);
    if (good && shape) {
      this.goodPipe = new THREE.Mesh(pipeGeometry(shape, this.tool.od * 1.04, this.shop.level), this.shop.ghost);
      this.goodPipe.matrixAutoUpdate = false;
      this.goodPipe.matrix.copy(roomMatrix(good.at));
      this.goodPipe.userData.noShadow = true;
      this.wall.add(this.goodPipe);
      const spots = this.spotsOn(shape, this.goodPipe.matrix);
      for (const e of [level.a, level.b]) if (e.box) spots.push(v3(e.at).addScaledVector(v3(e.leaves), -4.5).multiplyScalar(IN));
      this.spots = spots;
    }
  }

  /** Places along a hung pipe. A box offset is all at the box: the rest of that stick is straight. */
  spotsOn(shape, matrix) {
    const long = this.job.id === 'box_offset' ? 15 : shape.length;
    return Array.from({ length: 33 }, (_, i) => v3(core.at(shape, (long * i) / 32).position).multiplyScalar(IN).applyMatrix4(matrix));
  }

  /** Where to stand to see the whole run: out from its own plane, into the room. */
  standBack(tall) {
    const { level } = this.job, box = { low: new THREE.Vector3(1e9, 1e9, 1e9), high: new THREE.Vector3(-1e9, -1e9, -1e9) };
    for (const p of this.spots) { box.low.min(p); box.high.max(p); }
    const middle = box.low.clone().add(box.high).multiplyScalar(0.5), size = box.high.clone().sub(box.low);
    const into = middle.clone().multiplyScalar(-1).setY(0);
    const a = this.spots[0], z = this.spots[32];
    let plane = null;
    for (const p of this.spots) { const n = p.clone().sub(a).cross(z.clone().sub(a)); if (!plane || n.length() > plane.length()) plane = n; }
    const wall = v3(level.b.against ?? level.a.against ?? [0, 0, 1]);
    // A run nearly straight, or one that stands off its wall, is looked at from in front of the wall.
    const flat = plane.length() >= 0.005 && Math.abs(plane.clone().normalize().y) > 0.7;
    if (plane.length() < 0.03 || Math.abs(plane.clone().normalize().y) > 0.7) plane = wall.clone();
    plane.normalize();
    if (plane.dot(into) < 0) plane.negate();
    const d = plane.clone().multiplyScalar(0.8).addScaledVector(wall, 0.45);
    // A long level run fits a tall screen seen along the wall.
    const long = Math.max(size.x, size.z);
    if (tall && long > size.y * 1.2) {
      const along = new THREE.Vector3(size.x >= size.z ? 1 : 0, 0, size.x >= size.z ? 0 : 1);
      d.addScaledVector(along, along.dot(into) >= 0 ? 0.75 : -0.75);
    }
    // A hump out from the wall shows from above.
    if (flat) d.addScaledVector(new THREE.Vector3(0, 1, 0), 0.85);
    d.y = Math.max(d.y, 0.22);
    d.normalize();
    const c = this.shop.camera, up = Math.tan((c.fov * RAD) / 2), side = up * c.aspect;
    // Far enough off that every place on the run is inside the picture.
    const right = new THREE.Vector3(0, 1, 0).cross(d).normalize(), top = d.clone().cross(right);
    let far = 0.6;
    const free = this.free ?? [0.62, 0.62];
    for (const p of this.spots) {
      const q = p.clone().sub(middle), near = q.dot(d);
      far = Math.max(far, near + (Math.abs(q.dot(right)) + 0.1) / (side * free[0]), near + (Math.abs(q.dot(top)) + 0.1) / (up * free[1]));
    }
    return [middle.clone().addScaledVector(d, far), middle];
  }

  // ---- Steps

  next() {
    this.release();
    this.step++;
    this.phase = 'idle';
    const line = this.job.lines[this.step];
    // One dot for each bend and one for the marks: fewer than the steps, and it moves when something is done.
    el('#dots').innerHTML = this.job.lines.map((_, i) => `<i class="${i < this.step ? 'past' : i === this.step ? 'now' : ''}"></i>`).join('');
    if (!line) return this.finish();
    this.why(line.text ?? '');
    ({ measure: () => this.measure(), mark: () => this.mark(line), set: () => this.setBender(line), bend: () => this.bendStep(line), check: () => this.finish() })[line.kind]();
  }

  /** The one line that says what to do now. */
  say(text, tone = '') {
    // 1-3/8" stays in one piece.
    text = text.replace(/(\d)-(\d)/g, '$1\u2011$2');
    const t = el('#steptext'); if (t.textContent !== text) t.textContent = text;
    t.className = tone;
  }

  /** The reason behind it, for who asks. */
  why(text) {
    el('#why').textContent = text;
    el('#why').hidden = true;
    el('#whybutton').hidden = !text;
    el('#whybutton').setAttribute('aria-expanded', 'false');
  }

  controls(html) {
    this.panel.innerHTML = html;
    this.panel.hidden = !html;
    this.panel.querySelectorAll('[data-do]').forEach((b) => {
      b.addEventListener('click', () => { sound.wake(); this[b.dataset.do](b.dataset.arg); });
    });
  }

  measure() {
    this.set = null;
    this.focus = restingPlace(this.job.target ?? [], this.job.length);
    this.seat.hook = this.job.from;
    if (this.wall) {
      // The job, on its wall, in green.
      this.view = 'wall';
      this.lay();
      const { target, length } = this.job;
      this.say(this.job.says);
      this.controls(`<p class="hint">Green is where your pipe goes. ${target.length > 1 ? `${target.length} bends` : 'One bend'}, ${core.inches(length).replace('-', '\u2011')} of ${core.catalog().sizes[this.size]} EMT, cut for you.</p><button class="go" data-do="next">Start</button>`);
      return;
    }
    if (!this.ghost && this.job.target?.length) {
      const shape = core.shape(this.size, this.job.length, this.job.target);
      if (shape) {
        this.ghost = new THREE.Mesh(pipeGeometry(shape, this.tool.od * 1.04, this.shop.level), this.shop.ghost);
        this.ghost.userData.noShadow = true;
        this.pipe.add(this.ghost);
        this.turnUp(shape);
        this.frameOn(shape);
      }
    }
    this.view = 'whole';
    this.lay();
    this.say(this.job.id === 'photo' ? this.job.says : `Green is what you are making: ${lower(this.job.name)}.`);
    this.controls('<button class="go" data-do="next">Start</button>');
  }

  /** Remembers where the bent part of a shape lies, to look at all of it. */
  frameOn(shape) {
    const { n, count } = shape, on = [];
    this.lift = 0;
    this.seatPipe(this.focus, this.seat.hook, this.roll, 0, false);
    const bends = this.job.target.concat(this.bends);
    const from = Math.min(...bends.map((b) => b.start)) - 14, to = Math.max(...bends.map((b) => b.start + b.radius * b.angle * RAD)) + 14;
    for (let i = 0; i < count; i += 4) if (n[i * 10] >= from && n[i * 10] <= to) on.push(v3([1, 2, 3].map((k) => n[i * 10 + k])).multiplyScalar(IN).applyMatrix4(this.pipe.matrix));
    this.near = on;
  }

  mark(line) {
    this.set = null;
    if (this.ghost) this.ghost.visible = false;
    if (this.wall) this.goodPipe.visible = false;
    this.view = 'mark';
    this.seat.hook = this.job.from;
    this.goal = line.at;
    const { from, length } = this.job, read = (at) => (from === 'B' ? length - at : at);
    const start = this.marks.length ? read(this.marks.at(-1)) : Math.max(1, Math.round(read(line.at) / 6) * 6 - 4);
    this.controls(`
      <canvas id="tape"></canvas>
      ${this.guided ? '' : '<div class="row"><button data-do="nudge" data-arg="-0.0625">− 1/16</button><button data-do="nudge" data-arg="0.0625">+ 1/16</button></div>'}
      <button class="go" id="markit" data-do="putMark">Mark it</button>`);
    this.tape = new Tape(el('#tape'), length, (v) => this.slideTo(read(v), true));
    this.pencil ??= (() => { const m = markRing(this.shop, this.tool.od, this.shop.hot); m.userData.noShadow = true; this.pipe.add(m); return m; })();
    this.pencil.visible = true;
    this.phase = 'mark';
    this.caught = false;
    this.slideTo(read(start));
  }

  /** `loose`: a finger is moving it, so with help on it goes to its place when it is near. */
  slideTo(v, loose = false) {
    v = Math.max(0.5, Math.min(this.job.length - 0.5, v));
    const { from, length } = this.job;
    if (this.phase === 'mark') {
      if (loose && !this.job.free) v = this.caughtAt(v, this.goal);
      this.focus = v;
      this.lay();
      placeOn(this.pencil, this.shape, v);
      const read = (at) => (from === 'B' ? length - at : at), on = Math.abs(v - this.goal) <= 1 / 32;
      this.tape.show(read(v), this.guided ? read(this.goal) : null);
      const many = this.job.lines.filter((l) => l.kind === 'mark').length, n = many > 1 ? ` ${this.marks.length + 1} of ${many}` : '';
      if (this.job.free) this.say(`${core.inches(read(v))} from the end. Slide the tape where you like.`);
      else this.say(on && this.guided ? `${core.inches(read(v))}: mark it.` : `Mark${n}: slide the tape to ${core.inches(read(this.goal))}.`);
      el('#markit').disabled = this.guided && Math.abs(v - this.goal) > 0.13;
    } else if (this.phase === 'set') {
      if (loose && (this.guided || this.job.free)) v = this.caughtAt(v, this.onMark);
      this.focus = this.seat.at = v;
      this.placeBender();
    }
  }

  /** The pull of the right place, with a tick when it is reached. */
  caughtAt(v, goal) {
    const near = (this.guided || this.job.free) && Math.abs(v - goal) < PULLS_IN;
    if (near && !this.caught) { sound.tick(); motion.buzz(12); }
    this.caught = near;
    return near ? goal : v;
  }

  nudge(by) {
    const on = this.phase === 'mark' && this.job.from === 'B' ? -1 : 1;
    this.slideTo((this.phase === 'mark' ? this.focus : this.seat.at) + on * Number(by));
  }

  putMark() {
    this.addMark(this.focus);
    this.pencil.visible = false;
    this.phase = 'idle';
    sound.scratch();
    motion.buzz(15);
    this.next();
  }

  setBender(line) {
    this.set = null;
    if (this.ghost) this.ghost.visible = false;
    this.view = 'set';
    this.want = line;
    this.phase = 'set';
    this.caught = false;
    this.bender.userData.boot.visible = this.bender.userData.hand.visible = false;
    this.seat.mark = this.guided ? line.mark : 'arrow';
    this.seat.hook = this.guided ? line.hook : this.job.from;
    // The sharpie mark to line up on: the one put down for this step.
    this.onMark = this.marks.reduce((a, b) => (Math.abs(b - line.at) < Math.abs(a - line.at) ? b : a), this.marks[0] ?? line.at);
    // The sharpie mark stays put; the bender moves.
    this.seat.at = this.onMark + (this.seat.hook === 'A' ? 2.2 : -2.2);
    this.controls(`${this.guided ? '' : `<div class="row marks">${Object.keys(NAMES).map((k) => `<button data-do="useMark" data-arg="${k}">${NAMES[k]}</button>`).join('')}</div>
      <div class="row"><button data-do="nudge" data-arg="-0.0625">−</button><button data-do="turnRound">Turn round</button><button data-do="nudge" data-arg="0.0625">+</button></div>`}
      <button class="go" id="stepon" data-do="seatIt">Step on it</button>`);
    this.useMark(this.seat.mark);
  }

  useMark(kind) {
    this.seat.mark = kind;
    this.bender.userData.use(kind);
    this.bender.userData.guide(true);
    this.panel.querySelectorAll('.marks [data-arg]').forEach((b) => b.classList.toggle('on', b.dataset.arg === kind));
    this.placeBender();
  }

  turnRound() {
    this.seat.hook = this.seat.hook === 'A' ? 'B' : 'A';
    this.placeBender();
  }

  /** The bend starts here, for the mark in use held over `seat.at`. */
  startOf() {
    const offset = this.tool[this.seat.mark];
    return this.seat.hook === 'A' ? this.seat.at - offset : this.seat.at + offset;
  }

  placeBender() {
    this.focus = this.startOf();
    this.lay();
    this.bender.visible = true;
    // A red band at the sharpie mark, where the shoe would hide it. Bring the orange line to it.
    if (!this.flag) {
      this.flag = new THREE.Mesh(new THREE.BoxGeometry((this.tool.od + 0.95) * IN, 0.05 * IN, 0.12 * IN), new THREE.MeshBasicMaterial({ color: 0xff2d20, toneMapped: false }));
      this.flag.userData.own = this.flag.userData.noShadow = true;
      this.root.add(this.flag);
    }
    this.flag.visible = true;
    const y = Math.max(this.tool.od / 2, this.lift) - this.tool.od / 2;
    this.flag.position.set(0, (y + 0.03) * IN, (this.seat.hook === 'A' ? 1 : -1) * (this.onMark - this.focus) * IN);
    const off = this.seat.at - this.onMark, on = Math.abs(off) <= 1 / 32;
    if (this.guided) this.say(on ? `The ${this.seat.mark} is on your mark. Step on it.` : `Slide the bender: orange ${this.seat.mark} to your red mark.`);
    else if (this.job.free) this.say(on ? `The ${this.seat.mark} is on your mark. Step on it.` : `The ${this.seat.mark} is ${core.inches(Math.abs(off))} off your mark.`);
    else this.say(`Bender on the red mark, hook toward the ${this.want.hook === this.job.from ? 'end you measured from' : 'other end'}.`);
    el('#stepon').disabled = this.guided && Math.abs(off) > 0.13;
  }

  seatIt() {
    this.flag.visible = false;
    const { hook, mark } = this.seat;
    this.set = { hook, mark, start: this.startOf(), angle: 0, furthest: 0, air: false, bend: null };
    this.phase = 'idle';
    sound.step();
    motion.buzz(20);
    this.next();
  }

  bendStep(line) {
    const s = this.set;
    if (!s) return this.next();
    this.bender.userData.guide(false);
    this.bender.visible = true;
    this.line = line;
    // A straight pipe is the same all the way round: the first bend can go any way.
    if (!this.bends.length) this.roll = line.roll;
    // Bent parts that would go into the floor: turn the bender over, handle down, and bend in the air.
    const now = this.roll;
    this.roll = line.roll;
    this.lift = 0;
    s.air = false;
    this.lay();
    s.air = this.lowest() < -0.5;
    this.roll = now;
    this.lay();
    const turn = ((line.roll - this.roll + 540) % 360) - 180;
    if (this.bends.length && (Math.abs(turn) > 0.5 || !this.guided)) return this.turnPipe(line, turn);
    this.pullPhase();
  }

  /** Whether the phone itself moves things. */
  tilts() { return settings.motion && motion.live(); }

  /** The phone is the bender: it is followed with no finger on the glass. Free bend starts that way. */
  get hands() { return phone && this.tilts() && (settings.hands ?? !!this.job.free); }

  /** Changes between holding the phone and holding the pipe with a thumb. The sensors may only be asked for in the tap. */
  async swapHands() {
    const on = !this.hands, ask = on && !motion.live() ? motion.start() : null;
    this.release();
    if (ask && !(await ask)) { this.say(motion.blocked() ? 'Your phone said no to motion. Close this page, open it again, and choose Allow.' : 'This phone sends no motion here. Use your finger.', 'bad'); return; }
    settings.hands = on;
    if (on) settings.motion = true;
    save();
    if (this.phase === 'roll') this.showRoll(); else if (this.phase === 'bend') { this.showBend(); this.teach(); }
    this.handsWord();
  }

  handsButton() { return phone && motion.possible() ? '<button id="hands" data-do="swapHands"></button>' : ''; }
  handsWord() { const b = this.panel.querySelector('#hands'); if (b) b.textContent = this.hands ? 'Use my thumb instead' : 'Make the phone the bender'; }

  /** Takes hold by itself once the phone is held still, and leaned back far enough to have room to pull. */
  arm(dt) {
    const { pull, turn } = motion.since();
    this.steady = Math.hypot(pull, turn) > 4 ? 0 : (this.steady ?? 0) + dt;
    if (!this.steady) motion.grab();
    const back = this.phase === 'roll' || motion.lean() < 45;
    if (back && this.steady > 0.7) {
      this.steady = 0;
      this.grasp(0, 0);
      if (this.phase === 'roll') this.showRoll(); else this.showBend();
    } else if (this.phase === 'roll' || !this.set.loaded) this.say(back ? 'Hold the phone still...' : 'Lean the phone back, like a tray.');
  }

  /** How to pull, in the words of what is in your hand. */
  pulling() { return this.hands ? 'tip the top of the phone toward you' : this.tilts() ? 'tip the phone toward you' : phone ? 'drag down' : 'drag down, or hold the down arrow key'; }

  turnPipe(line) {
    this.phase = 'roll';
    this.view = 'roll';
    this.rollFrom = this.roll;
    this.why(`The next bend has to lie true with the last one. If the pipe is not turned right in the bender the bends come out twisted: a dog-leg.${this.tilts() ? ' If the picture flips over while you turn, switch on your phone\'s rotation lock.' : ''}`);
    this.controls(`<div class="dial"><b id="rolled"></b><span id="rollgoal"></span></div>
      <div class="row"><button id="rollleft">⟲ Left</button><button id="rollright">Right ⟳</button></div>
      <button class="go" id="straight" data-do="pullPhase">That's straight</button>${this.handsButton()}`);
    this.handsWord();
    this.steady = 0;
    // The same as the arrow keys: hold to turn.
    for (const [id, name] of [['#rollleft', 'ArrowLeft'], ['#rollright', 'ArrowRight']]) this.hold(id, (on) => { if (on && this.hands) this.release(); this.key(name, on, false); });
    this.showRoll();
  }

  showRoll() {
    this.lay();
    const by = ((this.roll - this.rollFrom + 540) % 360) - 180;
    const off = ((this.line.roll - this.roll + 540) % 360) - 180;
    // The level on the pipe says how true it is, on any level of help.
    const right = Math.abs(off) <= 1;
    el('#rolled').textContent = this.guided ? `${Math.abs(off).toFixed(0)}°` : `${Math.abs(by).toFixed(0)}°`;
    el('#rolled').className = this.guided && right ? 'ok' : '';
    el('#rollgoal').textContent = this.guided ? (right ? 'true ✓' : 'to go') : 'turned';
    this.say(this.guided && right ? 'It lies true. Go on.' : this.hands ? 'Turn the phone like a steering wheel: the pipe twists with it.' : this.tilts() ? 'Hold the pipe and turn the phone like a wheel.' : phone ? 'Hold the pipe and drag sideways to turn it.' : 'Drag the pipe sideways to turn it, or hold an arrow key.');
    el('#straight').disabled = this.guided && Math.abs(off) > 3;
  }

  pullPhase() {
    this.release();
    const s = this.set;
    this.opening = false;
    this.zone = null;
    this.phase = 'bend';
    this.view = s.air ? 'air' : 'bend';
    this.why((this.line.text ?? '') + (s.air ? ' The bent end is in the way of the floor, so the bender is turned over: handle on the floor, and the pipe comes down round it.' : ''));
    core.bendStart(this.size, this.brand);
    s.angle = s.furthest = 0;
    s.bend = null;
    const foot = !this.easy;
    this.controls(`
      <div class="gauge">${this.guided ? protractor(this.line.angle, this.line.pullTo) : ''}<b id="angle">0°</b><span id="goal">${this.guided ? `${this.hands ? 'lean back at' : 'let go at'} <strong>${this.line.pullTo.toFixed(0)}°</strong>` : this.easy ? (this.hands ? 'lean back where you like' : 'let go where you like') : 'by the marks on the shoe'}</span></div>
      <div class="row">${foot ? `<button id="foot"${phone ? '>Hold: foot on it' : ' aria-pressed="false">Foot on it (F)'}</button>` : ''}<button id="open" hidden>Hold: ease it open</button><button class="go" id="benddone" data-do="bendDone" ${this.guided ? 'hidden' : ''}>Done</button></div>${this.handsButton()}`);
    this.handsWord();
    this.steady = 0;
    this.foot = !foot;
    if (phone) this.hold('#foot', (on) => this.footOn(on));
    // One mouse cannot hold two things: here a click puts the foot on and it stays.
    else this.panel.querySelector('#foot')?.addEventListener('click', () => this.footOn(!this.foot));
    this.hold('#open', (on) => { if (on && this.hands) this.release(); this.opening = on; });
    this.bender.userData.boot.visible = this.foot && !s.air;
    this.handle = 0;
    this.showBend();
    if (!(this.hands ? settings.taughtHands : settings.taught)) this.teach();
  }

  footOn(on) {
    this.foot = on;
    this.bender.userData.boot.visible = on && !this.set.air;
    this.shop.shadow.stale = true;
    const b = this.panel.querySelector('#foot');
    if (!phone && b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Foot is on (F)' : 'Foot on it (F)'; }
  }

  /** How to hold and pull, step by step. */
  teach() { this.coach?.close(); this.coach = new Coach(this); }

  hold(id, set) {
    const b = this.panel.querySelector(id);
    if (!b) return;
    // One finger owns it: another thumb brushing past must not let go.
    let owner = null;
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (owner !== null && !e.isPrimary) return;
      owner = e.pointerId;
      try { b.setPointerCapture(owner); } catch { /* a made-up touch */ }
      b.classList.add('on');
      set(true);
    });
    const off = (e) => { if (e.pointerId !== owner) return; owner = null; b.classList.remove('on'); set(false); };
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, off);
    b.letGo = () => { owner = null; b.classList.remove('on'); set(false); };
  }

  /** As far as the handle goes: to the floor, or right round in the air. */
  limit() {
    const { od, radius: r, handle } = this.tool;
    return this.set.air ? 125 : 90 + Math.asin(Math.min(1, (od / 2 + r) / handle)) / RAD;
  }

  /** Bends the pipe to an angle in the shoe. */
  bendTo(angle, from) {
    const s = this.set;
    const r = this.tool.radius;
    const start = s.hook === 'A' ? s.start : s.start - r * angle * RAD;
    const before = s.bend;
    const bend = { start, angle, radius: r, roll: this.roll, hook: s.hook, ovality: s.bend?.ovality ?? 0 };
    const others = this.bends.filter((b) => b !== before);
    this.bends = angle > 0.05 ? [...others, bend].sort((a, b) => a.start - b.start) : others;
    const was = s.angle;
    s.angle = angle;
    s.bend = bend;
    if (!this.rebuild()) {
      this.bends = before ? [...others, before].sort((a, b) => a.start - b.start) : others;
      s.angle = was;
      s.bend = before;
      this.rebuild();
      this.stuck = 'There is not enough straight pipe there for the bend.';
      return false;
    }
    if (from !== undefined && Math.abs(angle - from) > 1e-6) {
      const f = core.bendPull(from, angle, this.foot ? 1 : 0);
      this.feel = f;
      const at = s.hook === 'A' ? s.start + r * Math.min(angle, this.tool.shoeEnd) * RAD : s.start - r * Math.min(angle, this.tool.shoeEnd) * RAD;
      this.flats = this.flats.filter((x) => x !== s.flat);
      bend.ovality = f.ovality;
      if (f.ovality > 0) {
        s.flat = { at, ovality: f.ovality, roll: this.roll };
        this.flats.push(s.flat);
      }
      if (f.kinked && !s.kinked) {
        s.kinked = true;
        sound.crunch();
        motion.buzz([60, 30, 120]);
      }
    }
    return true;
  }

  bendDone() {
    this.release();
    this.letGo();
    this.opening = false;
    if (this.set.angle < 1) { this.say('Nothing is bent yet. ' + (this.hands ? 'Tip the phone toward you.' : 'Hold the pipe and pull.')); return; }
    this.coach?.close();
    this.phase = 'idle';
    sound.working(0);
    this.next();
  }

  /** Let go of the handle: the steel springs back. */
  letGo() {
    const s = this.set;
    if (!s || this.phase !== 'bend' || !s.loaded) return;
    s.loaded = false;
    this.bendTo(core.relaxed(this.size, this.brand, s.furthest));
    this.handle = s.angle;
    this.lay();
    this.showBend();
    if (this.guided && Math.abs(s.angle - this.line.angle) <= 1 && !s.kinked) { sound.good(); motion.buzz([20, 40, 20]); }
  }

  showBend() {
    const s = this.set, sits = !s.loaded, over = s.angle - this.line.angle, good = sits && Math.abs(over) <= 1;
    el('#angle').textContent = this.easy || sits ? `${s.angle.toFixed(sits ? 1 : 0)}°` : '';
    el('#angle').className = this.guided && good ? 'ok' : '';
    const open = this.panel.querySelector('#open');
    open.hidden = !(over > 1 && sits);
    // It goes away under your thumb when there is no more to open.
    if (open.hidden && this.opening) open.letGo();
    if (this.guided) {
      // Yellow once it is right; until then it can be left as it is, but that is not the thing to press.
      const done = el('#benddone');
      done.hidden = !(sits && s.angle > 1);
      done.textContent = good ? 'Next' : 'Keep it anyway';
      done.classList.toggle('go', good);
    }
    this.needle();
    const hands = this.hands, off = hands ? 'lean the phone back' : 'let go';
    let text = hands ? 'The phone is the handle: tip the top toward you.' : `Hold the pipe and ${this.pulling()}.`, tone = '';
    if (s.loaded) {
      const lb = Math.round(this.feel?.moment ? this.feel.moment / this.tool.handle : 0);
      text = this.guided ? `Pull to ${this.line.pullTo.toFixed(0)}°, then ${off}.` : `${lb} lb on the handle.${hands ? ' Lean back to let it spring.' : ''}`;
    } else if (this.guided && good) text = `It sprang back to ${tidy(s.angle)}°. That's it.`;
    else if (this.guided && s.angle > 1) text = over > 0 ? `${tidy(over)}° too far. Hold the button to ease it open.` : `${tidy(-over)}° short. ${hands ? 'Tip it toward you again.' : this.tilts() ? 'Lean back, hold again and pull.' : 'Hold and pull some more.'}`;
    else if (!this.guided && s.angle > 1) text = `It sprang back ${(s.furthest - s.angle).toFixed(1)}°. Done, or pull more?`;
    if (this.feel?.ovality > 0 && !this.foot) { text = `Going flat, ${(this.feel.ovality * 100).toFixed(0)}%. Get your foot on it!`; tone = 'bad'; }
    if (!s.air && this.handle >= this.limit() - 0.2) text = 'The handle is on the floor. That is as far as it goes.';
    if (this.stuck) { text = this.stuck; tone = 'bad'; }
    if (s.kinked) { text = 'Kinked: it folded in the bend. This piece is scrap.'; tone = 'bad'; }
    this.say(text, tone);
  }

  /** The protractor, and the word to let go. */
  needle() {
    const s = this.set, held = !!this.held;
    const hand = this.panel.querySelector('#needle');
    if (!hand) return;
    hand.setAttribute('transform', `rotate(${-Math.min(125, s.angle)})`);
    const past = s.furthest - this.line.pullTo;
    const zone = !held || past < -0.75 ? null : past <= 1.5 ? 'now' : 'over';
    const grip = el('#grip');
    grip.textContent = zone === 'now' ? 'Let go!' : zone === 'over' ? 'Too far: let go' : 'Holding';
    grip.className = zone ?? '';
    if (zone === 'now' && this.zone !== 'now') { motion.buzz(40); sound.now(); }
    this.zone = zone;
  }

  // ---- Hands

  down(e) {
    sound.wake();
    // The first finger on the glass: any others still listed were lost without a word.
    if (e.isPrimary) { if (!this.hands) this.release(); this.touches.clear(); }
    this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.touches.size === 2) { this.pinch = this.spread(); if (!this.hands) this.release(); return; }
    this.main = { id: e.pointerId, x: e.clientX, y: e.clientY };
    this.pressed = null;
    // The right button looks round, whatever is being done.
    this.looking = e.button === 2;
    if (!this.looking && !this.hands) this.grasp(e.clientX, e.clientY);
  }

  /** Takes hold of the pipe, with the sign for it over a place on the page. */
  grasp(x, y) {
    if (this.phase === 'bend' || this.phase === 'roll') {
      motion.grab();
      this.held = { handle: this.handle ?? 0, roll: this.roll, slid: 0 };
      const grip = el('#grip');
      grip.hidden = this.hands;
      grip.className = '';
      grip.textContent = 'Holding';
      // Over the finger, where the finger does not cover it.
      grip.style.left = `${Math.max(70, Math.min(window.innerWidth - 70, x))}px`;
      grip.style.top = `${Math.max(150, y)}px`;
      if (this.phase === 'bend' && !this.set.air) { this.bender.userData.hand.visible = true; this.shop.shadow.stale = true; }
      motion.buzz(10);
    }
  }

  spread() {
    const [a, b] = [...this.touches.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  move(e) {
    const t = this.touches.get(e.pointerId);
    if (!t) return;
    const dx = e.clientX - t.x, dy = e.clientY - t.y;
    t.x = e.clientX;
    t.y = e.clientY;
    if (this.touches.size >= 2) {
      const now = this.spread();
      this.orbit.zoom = Math.max(0.45, Math.min(2.2, this.orbit.zoom * (this.pinch / now)));
      this.pinch = now;
      this.orbit.yaw -= dx * 0.004;
      this.orbit.pitch += dy * 0.003;
    } else if (this.held && !this.hands) {
      const bend = this.phase === 'bend';
      let by = bend ? dy : dx;
      if (this.tilts()) {
        // Tipping the phone drags the thumb a little. Only a real slide counts.
        const past = (v) => Math.sign(v) * Math.max(0, Math.abs(v) - THUMB);
        const before = past(this.held.slid);
        this.held.slid += by;
        by = past(this.held.slid) - before;
      }
      if (bend) this.held.handle += by * 0.28;
      else this.held.roll += (this.set.hook === 'A' ? 1 : -1) * by * 0.7 * (this.set.air ? -1 : 1);
    } else if (!this.looking && (this.phase === 'set' || this.phase === 'mark')) {
      // The thing under the finger goes with it: the bender toward you, or the pipe away from you. A quick flick
      // covers more.
      const a = this.shop.camera.getWorldDirection(new THREE.Vector3()), across = Math.abs(a.z) < 0.75;
      const far = this.shop.camera.position.distanceTo(this.look), px = (2 * far * Math.tan((this.shop.camera.fov * RAD) / 2)) / this.shop.height / IN;
      const go = (across ? dx * -Math.sign(a.x || -1) * -1 : 0) * 0.7 + dy * 0.9;
      const by = go * px * (Math.abs(go) > 14 ? 2.5 : 1);
      const way = this.seat.hook === 'A' ? 1 : -1;
      this.loose = (this.caught ? this.loose ?? 0 : 0) + by;
      // Held by its place until the finger means it.
      if (this.caught && Math.abs(this.loose) < PULLS_IN) return;
      const from = this.phase === 'set' ? this.seat.at : this.focus, step = this.caught ? this.loose : by;
      this.caught = false;
      this.loose = 0;
      this.slideTo(from + (this.phase === 'set' ? 1 : -1) * way * step, true);
      return;
    } else {
      this.orbit.yaw -= dx * 0.006;
      this.orbit.pitch += dy * 0.004;
    }
    this.orbit.pitch = Math.max(-0.7, Math.min(0.9, this.orbit.pitch));
  }

  /** The wheel: a sixteenth at a time, or nearer and farther. */
  wheel(e) {
    if (this.held || !e.deltaY) return;
    if (this.phase === 'mark' || this.phase === 'set') this.slideKey(Math.sign(e.deltaY), 1 / 16);
    else this.orbit.zoom = Math.max(0.45, Math.min(2.2, this.orbit.zoom * (e.deltaY > 0 ? 1.1 : 0.9)));
  }

  /** Slides the tape or the bender: `way` 1 is right. */
  slideKey(way, by) {
    if (this.phase === 'mark') { this.slideTo(this.focus + (this.job.from === 'B' ? -way : way) * by, true); return; }
    // The way it goes on the screen, whichever side you look from.
    const a = this.shop.camera.getWorldDirection(new THREE.Vector3());
    this.slideTo(this.seat.at + (this.seat.hook === 'A' ? 1 : -1) * way * (Math.sign(a.x) || -1) * by, true);
  }

  /** A key went down or came up. True if it means something here. */
  key(name, down, again) {
    if (!down) {
      if (this.pressed?.name !== name) return false;
      this.pressed = null;
      this.opening = false;
      this.release();
      return true;
    }
    if (name === 'Enter') {
      const go = [...this.panel.querySelectorAll('button.go')].find((b) => !b.hidden && !b.disabled);
      if (!go) return false;
      if (!again) go.click();
      return true;
    }
    const side = { ArrowLeft: -1, ArrowRight: 1 }[name], pull = name === ' ' || name === 'ArrowDown';
    const means = { mark: side, set: side, roll: side, bend: pull || name === 'ArrowUp' || (/^f$/i.test(name) && !this.easy) }[this.phase];
    if (!means) return false;
    // A key held down says so over and over; and a hand on the mouse comes first.
    if (again || this.pressed || this.held) return true;
    if (/^f$/i.test(name)) { this.footOn(!this.foot); return true; }
    this.pressed = { name, side, t: 0 };
    if (this.phase === 'mark' || this.phase === 'set') this.slideKey(side, 1 / 16);
    else if (this.phase === 'roll' || pull) this.grasp(window.innerWidth * 0.4, window.innerHeight * 0.55);
    else this.opening = !this.panel.querySelector('#open').hidden;
    return true;
  }

  /** What a held key does each frame. */
  keep(dt) {
    const k = this.pressed;
    k.t += dt;
    if (this.phase === 'mark' || this.phase === 'set') {
      // A tap is a sixteenth; held, it runs faster and faster, and stops at its place.
      if (k.t > 0.3 && !this.caught) this.slideKey(k.side, Math.min(24, 3 + (k.t - 0.3) * 9) * dt);
    } else if (this.held && this.phase === 'bend') {
      this.held.handle += KEY_PULL * dt;
      // With help on it waits where it is time to let go.
      if (this.guided) this.held.handle = Math.min(this.held.handle, this.line.pullTo + 0.4 + REST * 0.8);
    } else if (this.held && this.phase === 'roll') {
      this.held.roll += (this.set.hook === 'A' ? 1 : -1) * k.side * KEY_TURN * dt * (this.set.air ? -1 : 1);
    }
  }

  /** True while something moves by itself or in your hand. */
  busy() { return !!(this.held || (this.hands && /^(bend|roll)$/.test(this.phase)) || this.flight || this.pressed || this.opening || this.touches.size); }

  up(e) {
    this.touches.delete(e.pointerId);
    if (this.main?.id === e.pointerId && !this.hands) this.release();
  }

  /** The page lost the fingers: a call, another app, a dialog. */
  letAllGo() {
    this.pressed = null;
    this.opening = false;
    this.release();
    this.touches.clear();
    for (const q of ['#foot', '#open', '#rollleft', '#rollright']) this.panel.querySelector(q)?.letGo?.();
  }

  release() {
    if (!this.held) return;
    this.held = null;
    this.bender.userData.hand.visible = false;
    this.shop.shadow.stale = true;
    el('#grip').hidden = true;
    sound.working(0);
    if (this.phase === 'bend') this.letGo();
    if (this.phase === 'roll') {
      // It settles to the nearest whole degree, as true as a torpedo level reads; with help on, to the right one.
      const off = ((this.line.roll - this.roll + 540) % 360) - 180;
      this.roll = this.guided && Math.abs(off) <= 4 ? this.line.roll : Math.round(this.roll);
      this.showRoll();
      if (this.guided && Math.abs(off) <= 4) { sound.tick(); motion.buzz(20); }
    }
  }

  // ---- Every frame

  frame(dt) {
    if (this.pressed) this.keep(dt);
    if (this.phase === 'bend') this.coach?.watch();
    if (this.hands && !this.held && !this.opening && !this.pressed && /^(bend|roll)$/.test(this.phase)) this.arm(dt);
    if (this.held && this.phase === 'bend') this.work(dt);
    else if (this.held && this.phase === 'roll') {
      const turn = this.tilts() ? motion.since().turn : 0;
      const way = (this.set.hook === 'A' ? -1 : 1) * (this.set.air ? -1 : 1);
      const want = this.held.roll + way * turn * settings.gain;
      const before = this.roll;
      this.roll += (want - this.roll) * Math.min(1, dt * 14);
      if (Math.floor(this.roll / 10) !== Math.floor(before / 10)) motion.buzz(5);
      this.showRoll();
    } else if (this.opening && this.phase === 'bend') {
      const s = this.set;
      const to = Math.max(0, s.furthest - 9 * dt);
      const now = core.relaxed(this.size, this.brand, to);
      const was = s.angle;
      s.furthest = to;
      this.bendTo(now, was);
      this.handle = s.angle;
      this.lay();
      this.showBend();
    }
    if (this.flight) this.fly(dt);
    const words = el('.steps').getBoundingClientRect(), work = this.panel.hidden ? null : this.panel.getBoundingClientRect();
    const { innerWidth: w, innerHeight: h } = window;
    if (w < h) {
      const top = words.bottom, bottom = work ? h - work.top : 0;
      this.free = [0.86, Math.max(0.3, 1 - (top + bottom) / h) * 0.92];
      this.shop.leave(top, bottom);
    } else {
      const right = work ? w - work.left : 0, left = work ? 0 : 0;
      this.free = [Math.max(0.3, 1 - right / w) * 0.86, 0.72];
      this.shop.leave(0, 0, left, right);
    }
    this.aimCamera(dt);
  }

  work(dt) {
    const s = this.set;
    const tilt = this.tilts() ? motion.since().pull : 0;
    let want = Math.max(0, Math.min(this.limit(), this.held.handle + tilt * settings.gain));
    // Leaned back past where it began: that is the new beginning, so there is always room to pull.
    if (this.hands) this.held.handle = Math.max(this.held.handle, -tilt * settings.gain);
    // With help on, the handle comes to rest where it is time to let go, unless you really lean on it.
    const stop = this.line.pullTo + 0.4;
    // Leaning back takes longer than lifting a thumb.
    if (this.guided && want > stop) want = Math.max(stop, want - (this.hands ? REST_HANDS : REST));
    const rate = HANDLE_RATE * dt;
    const before = this.handle;
    this.handle += Math.max(-rate * 2, Math.min(rate, (want - this.handle) * Math.min(1, dt * 12)));
    // Below where the bend sits the handle just swings free.
    if (this.handle <= s.angle && !s.loaded) { sound.working(0); return; }
    s.loaded = true;
    this.stuck = null;
    const least = core.relaxed(this.size, this.brand, s.furthest);
    // The handle came back up off the steel: that is letting go.
    if (this.hands && s.furthest > 2 && this.handle < least - 1) { this.letGo(); return; }
    const to = Math.max(least, this.handle);
    if (to > s.furthest) {
      if (to - s.angle < 0.15) return;
      if (this.bendTo(to, Math.max(s.angle, Math.min(s.furthest, to)))) {
        s.furthest = to;
        sound.working((this.handle - before) / dt);
        if (Math.floor(to / 10) !== Math.floor(before / 10)) { motion.buzz(8); sound.tick(); }
      } else this.handle = s.angle;
    } else {
      this.bendTo(to);
      sound.working(0);
    }
    this.lay();
    this.showBend();
  }

  /** Far enough off, along the way already looking, that all of `spots` is in the picture. */
  backOff(eye, look, spots) {
    const middle = spots.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / spots.length);
    const d = eye.clone().sub(look).normalize(), c = this.shop.camera, up = Math.tan((c.fov * RAD) / 2), side = up * c.aspect, free = this.free ?? [0.8, 0.6];
    const right = new THREE.Vector3(0, 1, 0).cross(d).normalize(), top = d.clone().cross(right);
    const reach = (v) => { const q = spots.map((p) => p.dot(v)); return [Math.min(...q), Math.max(...q)]; };
    const [r0, r1] = reach(right), [t0, t1] = reach(top);
    middle.addScaledVector(right, (r0 + r1) / 2 - middle.dot(right)).addScaledVector(top, (t0 + t1) / 2 - middle.dot(top));
    let far = 0.45;
    for (const p of spots) {
      const q = p.clone().sub(middle), near = q.dot(d);
      far = Math.max(far, near + (Math.abs(q.dot(right)) + 0.03) / (side * free[0]), near + (Math.abs(q.dot(top)) + 0.05) / (up * free[1]));
    }
    return [middle.clone().addScaledVector(d, far), middle];
  }

  aimCamera(dt) {
    const tall = this.shop.camera.aspect < 1;
    const s = this.set, r = this.tool.radius / 4.2;
    // Where to stand and what to look at, metres from the bench.
    const views = {
      whole: [[1.2, 0.95, 1.0], [0, 0.12, 0]],
      mark: [[0.2, 0.34, 0.2], [0, 0, 0]],
      set: [[0.5, 0.19, 0.2], [0, 0.06, 0]],
      // Back from the bender far enough that its handle can come round.
      swing: [[1.15, 0.75, 0.95], [0, 0.18, 0]],
      roll: [[0.85, 0.7, 1.05], [0, 0.12, -0.05]],
      bend: [[0.62, 0.42, 0.52], [0, 0.15, 0.03]],
      air: [[1.0, 1.32, 0.78], [0, 0.98, 0.06]],
      kink: [[0.42, 0.28, 0.34], [0, 0.07, -0.04]],
    };
    let [eye, look] = (views[this.view] ?? views.whole).map((a) => new THREE.Vector3(...a));
    let still = null;
    if (this.view === 'wall') {
      [eye, look] = this.standBack(tall).map((p) => p.sub(BENCH));
    } else if (this.view === 'whole' && this.near) {
      if (this.standFor) eye = look.clone().add(this.standFor(tall));
      [eye, look] = this.backOff(eye, look, this.near);
    } else {
      if (s?.air && this.view === 'roll') { eye = new THREE.Vector3(1.0, 1.4, 1.05); look = new THREE.Vector3(0, 0.98, 0); }
      const lift = (this.lift ?? 0) * IN;
      if (!s?.air) { eye.y += lift * 0.9; look.y += lift * 0.9; }
      if (['set', 'bend'].includes(this.view)) { eye.sub(look).multiplyScalar(Math.max(1, r * 0.92)).add(look); look.y *= r; }
      // With no numbers to go by, close enough to read the shoe.
      if (this.view === 'bend' && !this.guided) eye.sub(look).multiplyScalar(0.8).add(look);
      if (this.view === 'bend' && s) look.z += this.tool.radius * s.angle * RAD * IN;
      // The mark stays where it is on the screen and the bender moves.
      if (this.view === 'set' && this.flag) still = this.flag.position.z + 0.02;
    }
    const off = eye.sub(look).multiplyScalar(this.orbit.zoom * (tall || this.near || this.view === 'wall' ? 1 : 0.85));
    const round = new THREE.Spherical().setFromVector3(off);
    round.theta += this.orbit.yaw;
    round.phi = Math.max(0.12, Math.min(1.55, round.phi - this.orbit.pitch));
    off.setFromSpherical(round);
    const ease = this.eased === undefined ? 1 : 1 - Math.exp(-dt * (this.view === 'wall' ? 3 : 5));
    this.eased = true;
    // The bender's own slide is not a move of the camera.
    if (still !== null) { if (this.still !== undefined) { this.eye.z += still - this.still; this.look.z += still - this.still; } look.z += still; }
    this.still = still ?? undefined;
    this.eye.lerp(off.add(look), ease);
    this.look.lerp(look, ease);
    const c = this.shop.camera, at = this.look.clone().add(BENCH);
    c.position.copy(this.eye).add(BENCH);
    // Inside the four walls.
    c.position.x = Math.max(-2.85, Math.min(2.75, c.position.x));
    c.position.z = Math.max(-2.15, Math.min(2.1, c.position.z));
    c.lookAt(at);
    if (s) this.shoulder(c.position);
  }

  /** The arm comes from where you stand. */
  shoulder(eye) {
    const b = this.bender;
    if (!b.userData.hand.visible) return;
    b.updateMatrixWorld();
    b.userData.reach(b.worldToLocal(eye.clone().add(new THREE.Vector3(0.1, -0.25, 0.5))));
  }

  // ---- The end

  finish() {
    this.phase = 'done';
    this.set = null;
    this.why('');
    this.bender.visible = false;
    if (this.wall) return this.hangIt();
    this.focus = restingPlace(this.bends, this.job.length);
    this.seat.hook = 'A';
    this.turnUp(this.shape);
    this.frameOn(this.shape);
    this.view = this.flats.some((f) => f.ovality > 0.1) ? 'kink' : 'whole';
    this.lay();
    this.signBends();
    const result = judge(this.bends, this.job.target, this.flats, this.job.id, this.job.from, this.job.length);
    // A good one covers the green: show the steel.
    if (this.ghost) this.ghost.visible = result.stars < 3 && this.view !== 'kink';
    this.report(result, core.bendsCheck(this.size, this.job.length, this.bends) ?? [], null);
  }

  /** The angle of each bend, on a board by it. */
  signBends() {
    const { matrix } = this.pipe;
    const tag = this.view === 'wall' ? 0.055 : 0.04;
    for (const b of this.bends) {
      const l = label(`${tidy(b.angle)}°`, '#111', '#ffd84a', tag);
      const f = core.at(this.shape, b.start + (b.radius * b.angle * RAD) / 2);
      l.position.copy(v3(f.position).multiplyScalar(IN)).applyMatrix4(matrix);
      l.userData.sign = true;
      // Never cut in half by the wall.
      l.material.depthTest = false;
      l.renderOrder = 3;
      l.userData.from = l.position.clone();
      this.root.add(l);
    }
    this.signs = this.root.children.filter((c) => c.userData.sign);
  }

  /** Up on the wall it goes. */
  hangIt() {
    const { level, length } = this.job;
    const hung = core.levelCheck(level.index, this.brand, length, this.bends);
    const result = judge(this.bends, this.job.target, this.flats, this.job.id, this.job.from, length);
    this.say('Up it goes…');
    this.controls('');
    if (!hung) { this.report(result, [], null); return; }
    this.focus = this.job.from === 'B' ? length - 24 : 24;
    this.lay();
    this.root.updateMatrixWorld();
    const from = this.pipe.matrixWorld.clone(), to = roomMatrix(hung.at);
    const parts = (m) => { const p = new THREE.Vector3(), q = new THREE.Quaternion(); m.decompose(p, q, new THREE.Vector3()); return { p, q }; };
    // Turned about its middle, not its end: it is carried, not swung.
    const mid = v3(core.at(this.shape, length / 2).position).multiplyScalar(IN);
    this.flight = { t: 0, from: parts(from), to: parts(to), mid, hung, result };
    this.view = 'wall';
    this.orbit = { yaw: 0, pitch: 0, zoom: 1 };
    this.spots = [...this.spots, ...this.spotsOn(this.shape, to)];
    const wall = level.b.against ?? level.a.against;
    this.shop.casts = [this.root, this.wall];
    // Where each end lies: a wall, or the floor.
    const on = (e) => (e.against ? [e.against, v3(e.at).addScaledVector(v3(e.against), -1.0625)] : e.at[1] < 2 ? [[0, 1, 0], v3(e.at).setY(0)] : null);
    this.wallShadow = () => {
      const [first, second] = [on(level.b), on(level.a)].filter(Boolean);
      const put = (shadow, [n, p]) => {
        const middle = this.besideWall(p.clone().multiplyScalar(IN), n);
        // Its long way is the longer way the run goes on that surface.
        const long = [0, 1, 2].map((k) => (Math.abs(n[k]) > 0.5 ? -1 : Math.max(...this.spots.map((q) => Math.abs(q.getComponent(k) - middle[k])))));
        const way = long.indexOf(Math.max(...long));
        shadow.on(n, middle, [0, 1, 2].map((k) => Number(k === way)));
      };
      put(this.shop.shadow, first);
      this.shop.other.group.visible = !!second && second[0].join() !== first[0].join();
      if (this.shop.other.group.visible) put(this.shop.other, second);
    };
  }

  /** The middle of the run, brought onto the wall through `p`. */
  besideWall(p, wall) {
    const m = this.spots.reduce((a, q) => a.add(q), new THREE.Vector3()).multiplyScalar(1 / this.spots.length), w = v3(wall);
    return m.addScaledVector(w, p.clone().sub(m).dot(w)).toArray();
  }

  fly(dt) {
    const f = this.flight;
    f.t = Math.min(1, f.t + dt / 1.5);
    const t = smooth(f.t), q = f.from.q.clone().slerp(f.to.q, t);
    const a = f.mid.clone().applyQuaternion(f.from.q).add(f.from.p), b = f.mid.clone().applyQuaternion(f.to.q).add(f.to.p);
    const at = a.lerp(b, t).sub(f.mid.clone().applyQuaternion(q)).sub(BENCH);
    // Out from the wall, then in.
    this.pipe.matrix.compose(at, q, new THREE.Vector3(1, 1, 1));
    this.pipe.matrixWorldNeedsUpdate = true;
    this.shop.shadow.stale = true;
    if (f.t < 1) return;
    this.flight = null;
    this.wallShadow();
    this.goodPipe.visible = !f.hung.fits;
    this.strapIt(f.hung.fits);
    this.signBends();
    sound.step();
    motion.buzz(25);
    this.report(f.result, f.hung.findings, f.hung);
  }

  /**
   * What a strap or a box needs behind it: across two studs where it falls between them, or a short piece. The
   * middle of it from `at` along `across`, and how long. Inches.
   */
  span(at, across, out) {
    const steel = Math.abs(out.x) > 0.5 && at.x > 0, wood = out.z > 0.5, level = Math.abs(across.y) < 0.5;
    if (!level || (!steel && !wood)) return [0, 7];
    const along = steel ? at.z : at.x, first = steel ? 4.31 : -6.625, sign = steel ? across.z : across.x;
    const low = first + Math.floor((along - first) / 16) * 16;
    // On a stud already.
    if (Math.min(along - low, low + 16 - along) < 1) return [0, 7];
    return [(low + 8 - along) * Math.sign(sign), 17.6];
  }

  /** Connectors where the ends went in, and a strap a foot from each. */
  strapIt(fits) {
    const { level, length } = this.job, fittings = this.wall.children.filter((m) => m.userData.fitting);
    fittings.forEach((m, i) => { m.visible = fits || (i === 0 && level.a.box); });
    const strap = strapGeometry(this.tool.od / 2);
    const world = this.pipe.matrix.clone().premultiply(new THREE.Matrix4().makeTranslation(BENCH));
    // On the straight pipe out of each box, not on a bend.
    const sorted = [...this.bends].sort((p, q) => p.start - q.start), near = (straight) => Math.max(3.5, Math.min(12, straight * 0.6));
    const first = near(sorted[0]?.start ?? 20), last = sorted.at(-1), end = near(last ? length - last.start - last.radius * last.angle * RAD : 20);
    [[level.a, first], [level.b, length - end]].forEach(([e, along], i) => {
      if (i === 1 && !fits) return;
      const out = e.against ? v3(e.against) : Math.abs(e.at[1]) < 2 ? new THREE.Vector3(0, 1, 0) : null;
      if (!out) return;
      const f = core.at(this.shape, along), at = v3(f.position).multiplyScalar(IN).applyMatrix4(world), x = v3(f.tangent).transformDirection(world);
      x.addScaledVector(out, -x.dot(out)).normalize();
      const face = v3(e.at).multiplyScalar(IN).dot(out) - (e.against && e.box ? 1.0625 : this.tool.od / 2) * IN, gap = (at.dot(out) - face) / IN - this.tool.od / 2;
      const m = new THREE.Mesh(strap, this.shop.zinc);
      m.scale.setScalar(IN);
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, out, x.clone().cross(out)));
      m.position.copy(at);
      this.wall.add(m);
      if (gap > 0.12) {
        // A piece of strut behind it where the pipe stands off the wall.
        const across = x.clone().cross(out), [middle, long] = this.span(at.clone().multiplyScalar(1 / IN), across, out);
        const back = new THREE.Mesh(new THREE.BoxGeometry(1.625, gap, long), this.shop.duct);
        back.scale.setScalar(IN);
        back.quaternion.copy(m.quaternion);
        back.position.copy(at).addScaledVector(out, -(this.tool.od / 2 + gap / 2) * IN).addScaledVector(across, middle * IN);
        this.wall.add(back);
      }
    });
  }

  /** How it came out: stars, the one thing most worth knowing, and the inspector's list for who wants it. */
  report(result, findings, hung) {
    const { stars, verdict } = grade(result, findings, hung);
    this.stars = stars;
    if (stars) { sound.good(); saveStars(this.job.id, stars); }
    this.say(verdict);
    const help = result.help[0];
    const wrong = findings.filter((f) => !f.passed);
    this.controls(`<div class="stars" aria-label="${stars} of 3 stars">${'★'.repeat(stars)}<i>${'★'.repeat(3 - stars)}</i></div>
      ${help && stars < 3 ? `<div class="miss"><p>${help.which}${help.job}</p><p><b>Fix</b> ${help.fix}</p></div>` : this.job.tips?.length ? `<p class="hint">Tip: ${this.job.tips[Math.floor(Math.random() * this.job.tips.length)]}</p>` : ''}
      <details><summary>The inspector's list${wrong.length ? `: ${wrong.length} to fix` : ': all passed'}</summary>
      <ul class="report">${result.notes.map((n) => `<li class="${n.ok ? 'ok' : 'bad'}">${n.text}</li>`).join('')}${findings.map((f) => `<li class="${f.passed ? 'ok' : 'bad'}"><b>${f.check}</b> ${f.detail}${f.rule === 'Job' ? '' : ` <small>${f.rule}</small>`}</li>`).join('')}</ul></details>
      <div class="row"><button data-do="again" class="${stars < 2 ? 'go' : ''}">Again</button><button data-do="${this.job.level ? 'onward' : 'leave'}" class="${stars < 2 ? '' : 'go'}">${this.job.level ? 'Next job' : 'Done'}</button></div>`);
    this.view = this.view === 'kink' && stars ? 'whole' : this.view;
  }

  again() { this.done('again'); }
  onward() { this.done('next'); }
  leave() { this.done('leave'); }

  close() {
    this.shop.leave(0, 0);
    sound.working(0);
    this.coach?.close();
    dispose(this.root);
    dispose(this.wall);
    this.shop.casts = [];
    this.shop.other.group.visible = false;
    this.shop.shadow.stale = true;
    this.panel.innerHTML = '';
    this.panel.hidden = false;
    el('#grip').hidden = true;
  }

  /** Boards turn to face you, and keep out of the way of what they are about. */
  faceSigns() {
    const c = this.shop.camera, up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion), right = new THREE.Vector3(1, 0, 0).applyQuaternion(c.quaternion);
    this.signs?.forEach((l, i) => {
      // Every other one below, so close bends can both be read.
      const side = this.view === 'wall' && i % 2 ? -1 : 1;
      l.quaternion.copy(c.quaternion);
      const far = c.position.distanceTo(l.userData.from.clone().add(BENCH));
      // The same size on the screen from anywhere.
      l.scale.setScalar(Math.max(0.5, far / 1.6));
      l.position.copy(l.userData.from).addScaledVector(up, 0.045 * far * side).addScaledVector(right, 0.045 * far);
    });
  }
}

const lower = (t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
/** The twelve numbers of a hung pipe (inches) as a matrix (metres). */
function roomMatrix(n) {
  return new THREE.Matrix4().set(n[0], n[3], n[6], n[9] * IN, n[1], n[4], n[7], n[10] * IN, n[2], n[5], n[8], n[11] * IN, 0, 0, 0, 1);
}

/** The angle of the pipe drawn as you make it: green is what you want, yellow is where to let go. */
function protractor(angle, pullTo) {
  const at = (d, r) => `${(r * Math.cos(d * RAD)).toFixed(1)} ${(-r * Math.sin(d * RAD)).toFixed(1)}`;
  const line = (d, from, to, c) => `<path class="${c}" d="M${at(d, from)}L${at(d, to)}"/>`;
  const ticks = [0, 10, 22.5, 30, 45, 60, 90].map((d) => line(d, 70, 78, 'tick')).join('');
  return `<svg id="arc" viewBox="-44 -84 130 92" role="img" aria-label="Pull to ${pullTo.toFixed(0)} degrees, lands at ${angle}">
    <path class="rim" d="M${at(0, 78)}A78 78 0 0 0 ${at(120, 78)}"/>${ticks}
    <path class="zone" d="M${at(pullTo - 0.75, 71)}A71 71 0 0 0 ${at(pullTo + 1.5, 71)}"/>${line(angle, 58, 80, 'want')}
    <path class="pipe" d="M-40 0H0"/><g id="needle"><path class="pipe" d="M0 0H64"/></g></svg>`;
}

/** Where to hold a pipe so its longest straight lies on the floor and its bends are in front of you. */
export function restingPlace(bends, length) {
  if (!bends.length) return 24;
  const end = (b) => b.start + b.radius * b.angle * RAD;
  const sorted = [...bends].sort((a, b) => a.start - b.start);
  const gaps = sorted.map((b, i) => ({ from: end(b), long: (sorted[i + 1]?.start ?? length) - end(b) }));
  const best = gaps.reduce((a, b) => (b.long > a.long ? b : a));
  return sorted[0].start > best.long ? sorted[0].start - 0.01 : best.from + 0.01;
}
