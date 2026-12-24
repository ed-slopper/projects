// What there is to bend: the desktop game's levels, any bend with your own sizes, or a run off a picture. Each
// becomes the same list of steps for the lesson.
import * as core from './core.js';

/**
 * The levels that are all bending, in the desktop's order. Left out: the two that are only sawing, and the short
 * stub, which needs a coworker to stand on the pipe.
 */
const SAYS = {
  first_stub: ['90° stub', 'One 90: along the floor, then up into the box.'],
  back_to_back: ['Two 90s', 'Two 90s: down, over, and up into the other box.'],
  stud_wall_offset: ['Offset', 'An offset: up the studs and 16" over.'],
  kick: ['90 and a kick', 'A 90 up to the box, and a kick 6" over.'],
  saddle_pipe: ['3-point saddle', 'Up and over the water pipe, box to box.'],
  saddle_duct: ['4-point saddle', 'Over the wide duct, box to box.'],
  box_offset: ['Box offset', 'A small offset: into the box, and flat on the wall.'],
  rolling: ['Rolling offset', 'Over and out at once: 8" over, 6" off the wall.'],
  round_the_corner: ['3/4" 90', '3/4" pipe round the corner of the room.'],
  inch_offset: ['1" offset', '1" pipe, up the studs and 16" over.'],
};

export function levels() {
  const all = core.levels();
  return Object.keys(SAYS).map((id) => all.findIndex((l) => l.id === id)).filter((i) => i >= 0)
    .map((i, n) => ({ ...all[i], index: i, number: n + 1, kind: SAYS[all[i].id][0], says: SAYS[all[i].id][1] }));
}

/** Rounds away what no tape shows. */
export const tidy = (v) => String(Math.round(v * 10) / 10);

/** Marks and bends as steps: every mark first, all from the one end, then each bend in turn. */
function linesFor(marks, tool, from, length, why = {}) {
  const read = (at) => core.inches(from === 'B' ? length - at : at);
  const far = from === 'B' ? 'A' : 'B';
  const end = (hook) => (hook === far ? 'other end' : 'end you measured from');
  const byPlace = [...marks].sort((a, b) => (from === 'B' ? b.mark - a.mark : a.mark - b.mark));
  const lines = byPlace.map((m, i) => ({ kind: 'mark', at: m.mark, text: `${marks.length > 1 ? `Mark ${i + 1} of ${marks.length}` : 'The mark'} goes ${read(m.mark)} from the end. Always measure from the same end.` }));
  marks.forEach((m, i) => {
    lines.push({ kind: 'set', at: m.mark, mark: 'arrow', hook: m.hook, offset: tool.arrow, text: `The arrow on the shoe goes on the mark, with the hook toward the ${end(m.hook)}. The bend starts at the hook, not at the mark: that gap is the bender's take-up.` });
    lines.push({ kind: 'bend', angle: m.angle, pullTo: m.pullTo, roll: m.roll, text: `${why.bend?.(i) ?? ''}Keep your foot heavy on the heel. Pull to ${m.pullTo.toFixed(0)}° and the steel springs back to ${tidy(m.angle)}°.` });
  });
  return lines;
}

/** A level as a job. */
export function levelJob(level, brand) {
  const plan = core.levelJob(level.index, brand);
  if (!plan) return null;
  const tool = core.tool(level.size, brand);
  // A 90 first, then a kick in the long leg: the box end is the one that has to be right.
  const marks = level.id === 'kick' ? [...plan.marks].sort((a, b) => b.angle - a.angle) : plan.marks;
  const from = marks.every((m) => m.hook === 'B') ? 'B' : 'A';
  return {
    id: level.id, name: level.name, says: level.says, brief: level.brief, level, brand, size: level.size, from, length: plan.length, target: plan.target,
    lines: [{ kind: 'measure', text: `${level.brief} The stick is cut for you: ${core.inches(plan.length)}.` }, ...linesFor(marks, tool, from, plan.length), { kind: 'check' }], tips: [],
  };
}

/** One of the bends in the book, with your own sizes. */
export function bookJob(bend, i, size, brand, inputs) {
  const plan = core.steps(i, size, brand, inputs);
  if (plan.error || !plan.target) return { error: plan.error ?? 'Those sizes cannot be bent on one stick.' };
  return { ...plan, id: bend.id, says: bend.summary, size, brand, from: 'A', length: 120 };
}

/** A run worked out from a picture. */
export function runJob(run, size, brand) {
  const marks = run.marks.map((m) => ({ ...m }));
  const part = (i) => { const p = run.parts.find((q) => i >= q.first && i < q.first + q.count); return p?.count > 1 ? `Bend ${i - p.first + 1} of ${p.count} of ${p.name}. ` : ''; };
  return {
    id: 'photo', name: 'Your run', says: 'Your run, off the picture.', size, brand, from: 'A', length: run.length, target: run.bends, tips: [],
    lines: [{ kind: 'measure', text: `Cut the pipe ${run.lengthText} long and ream both ends.` }, ...linesFor(marks, core.tool(size, brand), 'A', run.length, { bend: part }), { kind: 'check' }],
  };
}
