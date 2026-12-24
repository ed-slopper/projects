// The first bend: how to hold the phone and pull, one short line at a time. Each line goes when you have done it.
import * as motion from './motion.js';
import { phone } from './device.js';
import { el, save, settings } from './ui.js';

const TILT = [
  { show: 'back', text: 'Lean the phone back, like a tray.', done: () => motion.lean() < 50 },
  { show: 'press', text: 'Press your thumb on the pipe and keep it there.', done: (l) => l.held },
  { show: 'tilt', text: 'Tip the top of the phone toward you.', done: (l) => l.set.furthest > 12, needs: 1 },
  { show: 'press', text: 'Let go: the steel springs back a little.', done: (l) => !l.held && !l.set.loaded },
  { show: 'back', text: 'Lean back, hold again and pull more.', done: (l, c) => l.set.furthest > c.start + 8 },
];
const HANDS = [
  { show: 'back', text: 'The phone is the bender. Lean it back like a tray and hold it still.', done: (l) => l.held },
  { show: 'tilt', text: 'Tip the top of the phone toward you: that pulls the handle.', done: (l) => l.set.furthest > 12 },
  { show: 'back', text: 'Lean it back: the steel springs back a little.', done: (l) => l.set.furthest > 2 && !l.set.loaded },
];
const DRAG = [
  { show: 'press', text: phone ? 'Press on the pipe and keep holding.' : 'Hold the mouse button on the pipe, or hold the down arrow key.', done: (l) => l.held },
  { show: 'drag', text: phone ? 'Drag down to pull.' : 'Drag down to pull, or keep the key down.', done: (l) => l.set.furthest > 12, needs: 0 },
  { show: 'press', text: 'Let go: the steel springs back a little.', done: (l) => !l.held && !l.set.loaded },
  { show: 'drag', text: phone ? 'Hold and drag down again.' : 'Hold and pull again.', done: (l, c) => l.set.furthest > c.start + 8 },
];

export class Coach {
  constructor(lesson) {
    this.lesson = lesson;
    this.hands = lesson.hands;
    this.steps = this.hands ? HANDS : settings.motion && motion.live() ? TILT : DRAG;
    this.i = 0;
    this.box = el('#coach');
    this.show();
  }

  show() {
    const s = this.steps[this.i];
    this.start = this.lesson.set?.furthest ?? 0;
    this.box.hidden = false;
    this.box.innerHTML = `<div class="hand ${s.show}"><i><u></u></i></div>
      <p role="status">${s.text}</p><button id="known">I know how</button>`;
    el('#coach #known').onclick = () => this.finish();
  }

  /** Every frame while bending. */
  watch() {
    const l = this.lesson;
    const s = this.steps[this.i];
    if (this.over || !l.set) return;
    // Let go too soon: back to gripping.
    if (s.needs !== undefined && !l.held) { this.i = s.needs; this.show(); return; }
    if (!s.done(l, this)) return;
    if (++this.i < this.steps.length) this.show(); else this.finish();
  }

  finish() {
    settings[this.hands ? 'taughtHands' : 'taught'] = true;
    save();
    this.close();
  }

  close() { this.over = true; this.box.hidden = true; this.box.innerHTML = ''; }
}
