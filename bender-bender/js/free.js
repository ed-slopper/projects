// Free bend: a straight pipe and no job. You say what the next bend is, make it with the same hands as in the jobs, and
// go on for as long as there is pipe.
import * as core from './core.js';
import { dispose, markRing, placeOn } from './models.js';
import { Lesson, restingPlace } from './lesson.js';
import { tidy } from './jobs.js';
import { el } from './ui.js';

const ANGLES = [5, 10, 15, 22.5, 30, 45, 60, 90];
/** How far the pipe is turned from the last bend, degrees. */
const WAYS = [['0', 'Same way as the last bend'], ['180', 'The opposite way'], ['90', 'A quarter turn one way'], ['-90', 'A quarter turn the other way'], ['eye', 'I turn it by eye']];

export const freeJob = (size, brand, length) => ({ id: 'free', free: true, name: 'Free bend', says: '', size, brand, from: 'A', length, target: [], tips: [], lines: [] });

/** How far to pull so that it springs back to `angle`. */
function pullFor(size, brand, angle) {
  let low = angle, high = angle + 30;
  for (let i = 0; i < 30; i++) { const mid = (low + high) / 2; if (core.relaxed(size, brand, mid) < angle) low = mid; else high = mid; }
  return high;
}

export class FreeBend extends Lesson {
  /** After each thing done: mark, set the bender, bend, and back to choosing. */
  next() {
    this.release();
    if (this.doing === 'mark') return this.setIt();
    if (this.doing === 'set') { this.doing = 'bend'; return this.bendStep(this.plan); }
    if (this.doing === 'bend') this.lastRoll = this.roll;
    this.choose();
  }

  choose() {
    this.doing = 'choose';
    this.phase = 'idle';
    this.set = null;
    this.guided = false;
    this.before ??= [];
    this.orbit = { yaw: 0, pitch: 0, zoom: 1 };
    this.bender.visible = false;
    if (this.flag) this.flag.visible = false;
    if (this.pencil) this.pencil.visible = false;
    this.seat.hook = 'A';
    this.focus = restingPlace(this.bends, this.job.length);
    this.near = null;
    if (this.bends.length) { this.turnUp(this.shape); this.frameOn(this.shape); }
    this.view = 'whole';
    this.lay();
    this.clearSigns();
    this.signBends();
    el('#dots').innerHTML = '';
    this.why('Pick a bend, then mark, set the bender and pull. The angle you pick is where the pipe ends up: it is pulled a little past, and springs back.');
    const n = this.bends.length, scrap = this.flats.some((f) => f.ovality > 0.1);
    this.say(scrap ? 'That one kinked. Undo it, or start a new pipe.' : n ? `${n} bend${n > 1 ? 's' : ''}. What next?` : 'A straight pipe. What do you want to bend?', scrap ? 'bad' : '');
    const { angle = '90', way = '180' } = this.picked ?? {}, option = (v, t, on) => `<option value="${v}"${String(v) === on ? ' selected' : ''}>${t}</option>`;
    const findings = n ? core.bendsCheck(this.size, this.job.length, this.bends) ?? [] : [], wrong = findings.filter((f) => !f.passed).length;
    this.controls(`<p class="hint">${core.inches(this.job.length)} of ${core.catalog().sizes[this.size]} EMT.</p>
      <label>Bend it<select id="freeangle">${ANGLES.map((a) => option(a, `${a}°`, angle)).join('')}${option('any', 'I stop where I like', angle)}</select></label>
      ${n ? `<label>Which way<select id="freeway">${WAYS.map(([v, t]) => option(v, t, way)).join('')}</select></label>` : ''}
      <button class="go" data-do="begin">Mark the pipe</button>
      <div class="row">${this.before.length ? '<button data-do="undo">Undo last bend</button>' : ''}<button data-do="again">New pipe</button></div>
      ${n ? `<details><summary>The inspector's list${wrong ? `: ${wrong} to fix` : ': all passed'}</summary><ul class="report">${findings.map((f) => `<li class="${f.passed ? 'ok' : 'bad'}"><b>${f.check}</b> ${f.detail} <small>${f.rule}</small></li>`).join('')}</ul></details>` : ''}`);
  }

  begin() {
    const angle = el('#freeangle').value, way = el('#freeway')?.value ?? this.picked?.way ?? '180', last = this.lastRoll ?? 0;
    this.picked = { angle, way };
    this.before.push({ bends: this.bends, flats: this.flats, marks: [...this.marks], lastRoll: this.lastRoll });
    this.byEye = way === 'eye';
    this.plan = { kind: 'bend', roll: this.bends.length ? (this.byEye ? this.roll : last + Number(way)) : 0, angle: null, pullTo: null, text: '' };
    if (angle !== 'any') {
      this.plan.angle = Number(angle);
      this.plan.pullTo = pullFor(this.size, this.brand, this.plan.angle);
      this.plan.text = `Pull to ${this.plan.pullTo.toFixed(0)}° and the steel springs back to ${tidy(this.plan.angle)}°.`;
    }
    this.clearSigns();
    this.doing = 'mark';
    this.why('Slide the tape to any place and mark it. The arrow on the shoe goes on this mark next.');
    this.mark({ at: Math.min(26, this.job.length / 2) });
    this.offerBack();
  }

  putMark() {
    // To the sixteenth, as the tape reads.
    this.focus = Math.round(this.focus * 16) / 16;
    super.putMark();
  }

  setIt() {
    this.doing = 'set';
    const at = this.marks.at(-1);
    this.why('The hook points at the end that comes up. Turn round to bend the other end. Arrow for a stub, star for the back of a 90, notch for the middle of a saddle.');
    this.setBender({ at, mark: 'arrow', hook: 'A' });
    this.onMark = at;
    this.slideTo(at);
    this.offerBack();
  }

  offerBack() {
    const b = document.createElement('button');
    b.textContent = 'Pick again';
    b.id = 'pickagain';
    b.onclick = () => this.undo();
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
}
