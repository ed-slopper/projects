// Free bend: a straight pipe and no job. You say what the next bend is, make it with the same hands as in the jobs, and
// go on for as long as there is pipe.
import * as core from './core.js';
import * as THREE from '../vendor/three.js';
import * as motion from './motion.js';
import { IN, dispose, label, markRing, placeOn, v3 } from './models.js';
import { Lesson } from './lesson.js';
import { tidy } from './jobs.js';
import * as sound from './sound.js';
import { el } from './ui.js';

const ANGLES = [5, 10, 15, 22.5, 30, 45, 60, 90];
/** How far the pipe is turned from the last bend, degrees. */
const WAYS = [['lie', 'As it lies'], ['0', 'Same way'], ['180', 'Opposite'], ['90', 'Quarter +'], ['-90', 'Quarter −'], ['eye', 'By eye']];
const wayName = (v, t, hands) => (v === 'eye' && hands ? 'Twist phone' : t);

/** Turning by button: a tap is a step, a hold keeps going, degrees and degrees a second. */
const STEP = 15, SPIN = 60, TAP = 0.25;
/** How near the pipe a finger has to come down to mark it, pixels. */
const REACH = 44;
/** A swipe turns the bender round the pipe: degrees a pixel, and how far a finger may wander before it is a swipe. */
const SWIPE = 0.6, WANDER = 8;
/** The buttons that turn the pipe. */
const TURN = '<div class="row turn"><button id="rollleft">⟲ Left</button><button data-do="reverse">Reverse</button><button id="rollright">Right ⟳</button></div>';
const signed = (d) => ((d + 540) % 360 + 360) % 360 - 180;

export const freeJob = (size, brand, length) => ({ id: 'free', free: true, name: 'Free bend', says: '', size, brand, from: 'A', length, target: [], tips: [], lines: [] });

/** How far to pull so that it springs back to `angle`. */
function pullFor(size, brand, angle) {
  let low = angle, high = angle + 30;
  for (let i = 0; i < 30; i++) { const mid = (low + high) / 2; if (core.relaxed(size, brand, mid) < angle) low = mid; else high = mid; }
  return high;
}

/** The middle of the longest straight piece: laid on that, the pipe stays inside the room. */
function middleOf(bends, length) {
  const ends = [...bends].sort((a, b) => a.start - b.start).map((b) => [b.start, b.start + (b.radius * b.angle * Math.PI) / 180]);
  let from = 0, best = [0, 0];
  for (const [start, end] of [...ends, [length, length]]) { if (start - from > best[1] - best[0]) best = [from, start]; from = end; }
  return (best[0] + best[1]) / 2;
}

export class FreeBend extends Lesson {
  /** After each thing done: the bender is on, bend; bent, and straight on to the next mark. */
  next() {
    this.release();
    if (this.doing === 'set') { this.doing = 'bend'; return this.bendStep(this.plan); }
    if (this.doing === 'bend') this.lastRoll = this.roll;
    this.choose();
  }

  /** The whole pipe, waiting for the next mark. This is where every bend begins and where it comes back to. */
  choose() {
    this.doing = 'choose';
    this.coach?.close();
    this.phase = 'idle';
    this.set = null;
    this.guided = false;
    this.before ??= [];
    this.orbit = { yaw: 0, pitch: 0, zoom: 1 };
    this.bender.visible = false;
    if (this.flag) this.flag.visible = false;
    this.spin = null;
    this.sliding = false;
    this.spot = null;
    this.seat.hook = this.end ??= 'A';
    this.focus = middleOf(this.bends, this.job.length);
    if (this.bends.length) this.turnUp(this.shape);
    this.frameOn(this.shape);
    this.view = 'whole';
    this.lay();
    this.clearSigns();
    this.signBends();
    this.clearTags();
    if (this.pencil) this.pencil.visible = false;
    this.tags = { zero: { sign: label('0"', '#fff', '#14161a'), at: this.end === 'A' ? 0 : this.job.length } };
    this.root.add(this.tags.zero.sign);
    el('#dots').innerHTML = '';
    this.why('Tap the pipe where the mark goes; slide your finger or use the buttons to move it. Left and Right roll the pipe: tap for a step, or hold. Reverse swings it end for end. The black 0 is the end you measure from. The angle you pick is where the pipe ends up: it is pulled a little past, and springs back.');
    const n = this.bends.length, scrap = this.flats.some((f) => f.ovality > 0.1);
    this.say(scrap ? 'That one kinked. Undo it, or start a new pipe.' : `${n ? `Bend ${n + 1}: tap` : 'Tap'} the pipe where the mark goes.`, scrap ? 'bad' : '');
    this.choices();
  }

  /** What the next bend is to be, and once there is a mark, the buttons that move it. */
  choices() {
    if (el('#freeangle')) this.picked = { angle: el('#freeangle').value, way: el('#freeway')?.value ?? this.picked?.way };
    const n = this.bends.length, marked = this.spot !== null, angle = this.picked?.angle ?? '90', way = this.picked?.way ?? (this.hands ? 'eye' : '180');
    const option = (v, t, on) => `<option value="${v}"${String(v) === on ? ' selected' : ''}>${t}</option>`;
    const findings = n && !marked ? core.bendsCheck(this.size, this.job.length, this.bends) ?? [] : [], wrong = findings.filter((f) => !f.passed).length;
    this.controls(`${marked ? `<div class="row moves">${[[-1, '−1"'], [-0.0625, '−1/16'], [0.0625, '+1/16'], [1, '+1"']].map(([v, t]) => `<button data-do="moveMark" data-arg="${v}">${t}</button>`).join('')}</div>` : TURN}
      <div class="row"><label>Bend it<select id="freeangle">${ANGLES.map((a) => option(a, `${a}°`, angle)).join('')}${option('any', 'By feel', angle)}</select></label>
      ${n ? `<label>Which way<select id="freeway">${WAYS.map(([v, t]) => option(v, wayName(v, t, this.hands), way)).join('')}</select></label>` : ''}</div>
      ${marked ? '<button class="go" data-do="begin">Put the bender on</button>' : ''}
      <div class="row">${this.before.length ? '<button data-do="undo">Undo last bend</button>' : ''}<button data-do="again">New pipe</button></div>
      ${n && !marked ? `<details><summary>The inspector's list${wrong ? `: ${wrong} to fix` : ': all passed'}</summary><ul class="report">${findings.map((f) => `<li class="${f.passed ? 'ok' : 'bad'}"><b>${f.check}</b> ${f.detail} <small>${f.rule}</small></li>`).join('')}</ul></details>` : ''}`);
    if (!marked) this.turners();
  }

  /** All of the pipe in the picture, not only the bends. */
  frameOn(shape) {
    this.lay();
    const { n, count } = shape, on = [];
    for (let i = 0; i < count; i += Math.max(1, Math.floor(count / 60))) on.push(v3([1, 2, 3].map((k) => n[i * 10 + k])));
    on.push(v3(core.at(shape, shape.length).position));
    this.near = on.map((p) => p.multiplyScalar(IN).applyMatrix4(this.pipe.matrix));
  }

  /** A pipe is long and thin: it runs up a tall screen and across a wide one. */
  standFor(tall) { return tall ? new THREE.Vector3(0.3, 1, -0.45) : new THREE.Vector3(1, 0.9, 0.12); }

  // ---- The mark

  /** Where on the glass a place on the pipe is. */
  onGlass(along) {
    const p = v3(core.at(this.shape, along).position).multiplyScalar(IN).applyMatrix4(this.pipe.matrix).applyMatrix4(this.root.matrixWorld).project(this.shop.camera);
    const r = this.shop.renderer.domElement.getBoundingClientRect();
    return [r.left + ((p.x + 1) / 2) * r.width, r.top + ((1 - p.y) / 2) * r.height];
  }

  /** The place on the pipe nearest to a finger, and how far from it, in pixels. */
  under(x, y) {
    let best = { at: 0, far: Infinity };
    for (let at = 0; at <= this.job.length; at += 0.5) {
      const [px, py] = this.onGlass(at), far = Math.hypot(px - x, py - y);
      if (far < best.far) best = { at, far };
    }
    return best;
  }

  read(at) { return this.end === 'B' ? this.job.length - at : at; }

  /** Puts the next mark at a place on the pipe, or moves it there. */
  putAt(at) {
    const first = this.spot === null, { length } = this.job;
    at = Math.max(0.5, Math.min(length - 0.5, at));
    if (at === this.spot) return;
    this.spot = at;
    const words = core.inches(this.read(at));
    if (this.tags.mark) dispose(this.tags.mark.sign);
    this.tags.mark = { sign: label(words, '#fff', '#c8200f'), at };
    this.root.add(this.tags.mark.sign);
    this.pencil ??= (() => { const m = markRing(this.shop, this.tool.od, this.shop.hot); m.userData.noShadow = true; this.pipe.add(m); return m; })();
    this.pencil.visible = true;
    placeOn(this.pencil, this.shape, at);
    this.say(`Mark at ${words} from the 0 end. Slide it, or use the buttons.`);
    if (first) { sound.scratch(); motion.buzz(15); this.choices(); }
  }

  /** By button or key, inches: + is away from the end you measure from. */
  moveMark(by) { if (this.spot !== null) this.putAt(this.spot + (this.end === 'B' ? -1 : 1) * Number(by)); }

  /** To the whole inch under a finger; the buttons do the rest. */
  finger(at) { this.putAt(this.read(Math.round(this.read(at)))); }

  down(e) {
    const only = !this.touches.size || e.isPrimary, spot = this.doing === 'choose' && only && e.button !== 2 ? this.under(e.clientX, e.clientY) : null;
    super.down(e);
    this.swipe = this.doing === 'set' && this.touches.size === 1 && !this.looking ? 0 : null;
    this.sliding = !!spot && spot.far < REACH;
    if (this.sliding) this.finger(spot.at);
  }

  move(e) {
    const t = this.touches.get(e.pointerId);
    if (t && this.doing === 'set' && this.touches.size === 1 && !this.looking) {
      // The bender stays on its mark: up and down turns it.
      const up = t.y - e.clientY, was = this.swipe ?? 0;
      t.x = e.clientX;
      t.y = e.clientY;
      this.swipe = was + up;
      if (this.swiping || Math.abs(this.swipe) > WANDER) { this.swiping = true; this.swingBy(up * SWIPE); }
      return;
    }
    if (!this.sliding || !t) { super.move(e); return; }
    t.x = e.clientX;
    t.y = e.clientY;
    this.finger(this.under(t.x, t.y).at);
  }

  up(e) { this.sliding = false; this.endSwipe(); super.up(e); }

  letAllGo() { this.sliding = false; this.endSwipe(); super.letAllGo(); }

  endSwipe() {
    if (this.swiping && this.doing === 'set') this.settleSwing();
    this.swiping = false;
  }

  faceSigns() {
    super.faceSigns();
    const c = this.shop.camera, up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion), h = this.shop.renderer.domElement.getBoundingClientRect().height;
    for (const [name, t] of Object.entries(this.tags ?? {})) {
      const p = v3(core.at(this.shape, t.at).position).multiplyScalar(IN).applyMatrix4(this.pipe.matrix), far = c.position.distanceTo(p.clone().applyMatrix4(this.root.matrixWorld));
      // As big on the glass from anywhere: metres in a pixel.
      const px = (2 * far * Math.tan((c.fov * Math.PI) / 360)) / h;
      t.sign.scale.setScalar(px * 26);
      // Clear of the finger and of the angles.
      t.sign.position.copy(p).addScaledVector(up, px * (name === 'mark' ? 46 : 26));
      t.sign.quaternion.copy(c.quaternion);
      t.sign.material.depthTest = false;
      t.sign.renderOrder = name === 'mark' ? 5 : 4;
      if (name === 'mark') this.pencil.scale.set((this.tool.od * IN) / 2 + px * 2, px * 7, (this.tool.od * IN) / 2 + px * 2);
    }
  }

  // ---- Turning the pipe by button

  turners() { for (const [id, way] of [['#rollleft', -1], ['#rollright', 1]]) this.hold(id, (on) => (on ? this.startSpin(way) : this.stopSpin())); }

  startSpin(way) {
    if (this.spin || !['choose', 'set'].includes(this.doing)) return;
    this.clearSigns();
    this.spin = { way: way * (this.seat.hook === 'A' ? 1 : -1), t: 0, from: this.roll };
  }

  stopSpin() {
    const s = this.spin;
    if (!s) return;
    this.spin = null;
    const last = this.lastRoll ?? 0;
    // From the last bend: a tap goes to the next step, a hold stops on the degree, or true if it is near a quarter.
    let to = s.t < TAP ? (s.way > 0 ? Math.floor((s.from - last) / STEP + 1.001) : Math.ceil((s.from - last) / STEP - 1.001)) * STEP : Math.round(this.roll - last);
    const quarter = Math.round(to / 90) * 90;
    if (s.t >= TAP && Math.abs(to - quarter) <= 4) to = quarter;
    this.roll = last + to;
    this.turned();
  }

  /** The pipe lies another way than it did: that is now the way of the next bend. */
  turned() {
    if (this.doing === 'set') {
      this.plan.roll = this.roll;
      this.byEye = false;
      this.placeBender();
    } else {
      const way = el('#freeway');
      if (way) way.value = 'lie';
      this.frameOn(this.shape);
      this.lay();
      this.clearSigns();
      this.signBends();
    }
    const by = Math.round(Math.abs(signed(this.roll - (this.lastRoll ?? 0))));
    if (this.bends.length) this.say(by === 0 ? 'It lies the same way as your last bend.' : by === 180 ? 'It lies the opposite way to your last bend.' : `Turned ${by}° from your last bend.`);
  }

  /** End for end. */
  reverse() {
    if (this.spin) this.stopSpin();
    this.end = this.seat.hook = this.seat.hook === 'A' ? 'B' : 'A';
    if (this.doing === 'set') { this.placeBender(); return; }
    this.frameOn(this.shape);
    this.clearSigns();
    this.signBends();
    this.tags.zero.at = this.end === 'A' ? 0 : this.job.length;
    this.say(this.end === 'A' ? 'Back the first way round.' : 'Reversed: you measure from the other end now.');
  }

  frame(dt) {
    if (this.spin) {
      this.spin.t += dt;
      if (this.spin.t >= TAP) this.roll += this.spin.way * SPIN * dt;
      this.lay();
      if (this.doing === 'set') this.placeBender();
    }
    super.frame(dt);
  }

  busy() { return !!this.spin || super.busy(); }

  key(name, down, again) {
    if (this.doing === 'set' && /^Arrow(Up|Down)$/.test(name)) { if (down) this.swingBy(name === 'ArrowUp' ? 5 : -5); return true; }
    if (this.doing !== 'choose' || !/^Arrow(Left|Right)$/.test(name)) return super.key(name, down, again);
    // Before there is a mark the arrows roll the pipe; then they move the mark, faster while held.
    if (this.spot !== null && !this.spin) { if (down) this.moveMark((name === 'ArrowLeft' ? -1 : 1) * (again ? 0.5 : 1 / 16)); return true; }
    if (!down) this.stopSpin(); else if (!again) this.startSpin(name === 'ArrowLeft' ? -1 : 1);
    return true;
  }

  begin() {
    this.stopSpin();
    const angle = el('#freeangle').value, way = el('#freeway')?.value ?? this.picked?.way ?? (this.hands ? 'eye' : '180'), last = this.lastRoll ?? 0;
    this.picked = { angle, way };
    this.before.push({ bends: this.bends, flats: this.flats, marks: [...this.marks], lastRoll: this.lastRoll });
    this.byEye = way === 'eye';
    this.plan = { kind: 'bend', roll: this.bends.length ? (this.byEye || way === 'lie' ? this.roll : last + Number(way)) : 0, angle: null, pullTo: null, text: '' };
    if (angle !== 'any') {
      this.plan.angle = Number(angle);
      this.plan.pullTo = pullFor(this.size, this.brand, this.plan.angle);
      this.plan.text = `Pull to ${this.plan.pullTo.toFixed(0)}° and the steel springs back to ${tidy(this.plan.angle)}°.`;
    }
    this.clearSigns();
    this.clearTags();
    this.job.from = this.end;
    this.pencil.visible = false;
    this.addMark(this.spot);
    this.setIt();
  }

  setIt() {
    this.doing = 'set';
    const at = this.marks.at(-1);
    this.why('The hook points at the end that comes up. Swipe up or down to turn the bender round the pipe. Reverse to bend the other end, Left and Right to roll the pipe. Arrow for a stub, star for the back of a 90, notch for the middle of a saddle.');
    this.swing = this.swiped = 0;
    this.setBender({ at, mark: 'arrow', hook: this.end });
    this.onMark = at;
    // It is on the mark already, and a drag moves it: here the pipe is what needs turning.
    this.panel.querySelector('[data-do="turnRound"]').parentElement.outerHTML = TURN;
    this.panel.querySelector('[data-do="reverse"]').onclick = () => this.reverse();
    this.turners();
    this.slideTo(at);
    this.offerBack();
  }

  // ---- Turning the bender round the pipe

  /** Which way the pipe will lie once the bender stands up straight again. */
  swungRoll() { return this.roll + (this.seat.hook === 'A' ? 1 : -1) * (this.swing ?? 0); }

  placeBender() {
    super.placeBender();
    if (this.doing !== 'set') return;
    const a = (this.swing * Math.PI) / 180, { od, handle } = this.tool;
    this.view = this.swing ? 'swing' : 'set';
    if (this.swing) {
      // Held up off the floor as far as the handle needs.
      this.lift = Math.max(this.lift, od / 2 + 2 * Math.abs(Math.sin(a)) + handle * Math.max(0, -Math.cos(a)));
      this.seatPipe(this.focus, this.seat.hook, this.roll, 0, false);
      const middle = new THREE.Vector3(0, this.lift * IN, 0), round = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a);
      this.bender.position.sub(middle).applyQuaternion(round).add(middle);
      this.bender.quaternion.premultiply(round);
      this.flag.position.y = (this.lift - od / 2 + 0.03) * IN;
    }
    if (!this.swiped) this.say(`The ${this.seat.mark} is on your mark. Swipe up or down to turn the bender, or step on it.`);
    else if (!this.bends.length) this.say(`Bender turned ${Math.round(Math.abs(signed(this.swing)))}°. Step on it.`);
    else {
      const by = Math.round(Math.abs(signed(this.swungRoll() - (this.lastRoll ?? 0))));
      this.say(by === 0 ? 'Bends the same way as your last bend.' : by === 180 ? 'Bends the opposite way to your last bend.' : `Turned ${by}° from your last bend.`);
    }
  }

  /** Turns the bender by some degrees: up the screen is away from you. */
  swingBy(by) {
    const before = this.swing;
    this.swiped = true;
    this.swing += by;
    if (Math.floor(this.swing / 15) !== Math.floor(before / 15)) { sound.tick(); motion.buzz(8); }
    this.placeBender();
  }

  /** Let go: on the degree, or true with the last bend if it is near a quarter turn. */
  settleSwing() {
    const last = this.lastRoll ?? 0, way = this.seat.hook === 'A' ? 1 : -1, to = this.swungRoll() - last, quarter = Math.round(to / 90) * 90;
    this.swing = signed(way * (last + (Math.abs(to - quarter) <= 4 ? quarter : Math.round(to)) - this.roll));
    this.placeBender();
  }

  seatIt() {
    if (this.swiped) {
      // It stands up straight to be stepped on, and the pipe comes round with it.
      this.roll = this.plan.roll = this.swungRoll();
      this.byEye = false;
      this.swing = 0;
      this.lay();
    }
    super.seatIt();
  }

  offerBack() {
    const b = document.createElement('button');
    b.textContent = 'Move the mark';
    b.id = 'pickagain';
    // Back to the mark, where it was.
    b.onclick = () => { const at = this.marks.at(-1); this.undo(); this.putAt(at); };
    this.panel.append(b);
  }

  bendStep(line) {
    this.guided = !this.byEye;
    super.bendStep(line);
  }

  pullPhase() {
    this.release();
    this.guided = this.plan.angle !== null;
    if (this.byEye && this.bends.length) {
      // It lies the way you turned it: is there room over the floor?
      this.set.air = false;
      this.lift = 0;
      this.lay();
      this.set.air = this.lowest() < -0.5;
      this.lay();
    }
    super.pullPhase();
  }

  /** Back to how the pipe was before the last bend, or the one being made. */
  undo() {
    const was = this.before.pop();
    if (!was) return;
    this.release();
    this.set = null;
    Object.assign(this, { bends: was.bends, flats: was.flats, marks: was.marks, lastRoll: was.lastRoll, stuck: null });
    for (const r of [...this.rings.children]) this.rings.remove(r);
    this.rebuild();
    for (const at of this.marks) {
      const ring = markRing(this.shop, this.tool.od);
      ring.userData.at = at;
      this.rings.add(ring);
      placeOn(ring, this.shape, at);
    }
    this.choose();
  }

  clearSigns() {
    for (const s of this.signs ?? []) { dispose(s); this.root.remove(s); }
    this.signs = [];
  }

  /** The signs on the end and on the mark. */
  clearTags() {
    for (const t of Object.values(this.tags ?? {})) dispose(t.sign);
    this.tags = {};
  }
}
