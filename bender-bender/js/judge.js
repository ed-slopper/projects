// How a pipe came out against what was wanted, what a miss would mean on the wall, and what to do about it.
// The sizes of the misses are geometry; the ways to fix them are the journeyman's to correct.
import * as core from './core.js';

const RAD = Math.PI / 180;
const sin = (d) => Math.sin(d * RAD), tan = (d) => Math.tan(d * RAD);
const inches = (v) => core.inches(Math.abs(v));
const signed = (d) => ((d + 540) % 360) - 180;
const mid = (b) => b.start + (b.radius * b.angle * RAD) / 2;
/** Small enough that nobody would see it on the wall, inches. */
const HAIR = 0.09;

/** What an angle this far off does. */
function angleMiss(off) {
  const run = inches(12 * tan(Math.abs(off)));
  return {
    job: `The pipe drifts ${run} off line in every foot past this bend.`,
    fix: off < 0
      ? `Easy one. Put the bender back on the same mark, foot down, and pull the last ${Math.abs(off).toFixed(0)}°. It springs back, so pull a little past.`
      : 'Put the bender back on and ease it open a little at a time. Steel worked back and forth goes flat, so next time stop short and sneak up on it.',
  };
}

/** Both bends of an offset off by about the same: the ends still run true, but the depth is wrong. */
function depthMiss(bends, target) {
  const [a, b] = bends, [t, u] = target;
  const off = (a.angle - t.angle + b.angle - u.angle) / 2;
  const deep = (b.start - a.start) * sin((a.angle + b.angle) / 2) - (u.start - t.start) * sin((t.angle + u.angle) / 2);
  return {
    size: Math.abs(off) / 2,
    job: `Both ends still run true, but the offset comes out about ${inches(deep)} too ${deep > 0 ? 'deep' : 'shallow'}.`,
    fix: off < 0
      ? `Put the bender back on each mark, foot down, and pull both the last ${Math.abs(off).toFixed(0)}°. Keep the two the same.`
      : 'Ease both open the same amount, a little at a time. Next time stop short and sneak up on it.',
  };
}

const isOpposite = (t, before) => Math.abs(Math.abs(signed(t.roll - before.roll)) - 180) < 5;

/** What a bend in the wrong place does: `gap` is how far off it is from the one before, or from the end. */
function placeMiss(i, bends, target, gap, id) {
  const t = target[i], before = target[i - 1];
  const again = 'Read the tape twice, then look straight down at the arrow and the mark before you step on it.';
  if (!before) {
    const what = id === 'stub_up' || id === 'first_stub' ? 'The stub is' : 'The leg you measured is';
    return gap > 0
      ? { job: `${what} ${inches(gap)} too long.`, fix: target.length > 1 ? `The whole bend sits too far along. If that end is free, cut the extra off and ream it. ${again}` : `Cut the extra off that end and ream it. ${again}` }
      : { job: `${what} ${inches(gap)} too short.`, fix: `You cannot stretch pipe. If it will not reach, this one is a new stick. ${again}` };
  }
  if (isOpposite(t, before) && t.angle < 75) {
    const deep = gap * sin(Math.min(t.angle, before.angle));
    return {
      job: `The two bends are ${inches(gap)} too ${gap > 0 ? 'far apart' : 'close'}, so it comes out ${inches(deep)} too ${gap > 0 ? 'deep' : 'shallow'}.`,
      fix: `The space between the marks makes the depth. Measure from mark to mark, not to the bend. ${again}`,
    };
  }
  return {
    job: `This bend is ${inches(gap)} too ${gap > 0 ? 'far from' : 'close to'} the one before it, so the far leg misses by that much.`,
    fix: again,
  };
}

function rollMiss(roll, angle) {
  return {
    job: `Lay it on a flat floor and it rocks: this leg lifts ${inches(12 * sin(angle) * sin(Math.abs(roll)))} in every foot. On a wall the straps will not pull it flat.`,
    fix: 'A small dog-leg can sometimes be twisted out. A big one is a new stick. Before you pull, sight down the pipe or put a level on it.',
  };
}

/** The same pipe read from its other end. */
const flipped = (bends, length) => bends.map((b) => ({ ...b, start: length - b.start - b.radius * b.angle * RAD, roll: -b.roll, hook: b.hook === 'B' ? 'A' : 'B' })).reverse();

/** `from`: the end the marks were measured from, on a pipe `length` long. */
export function judge(bends, target, flats, id, from = 'A', length = 0) {
  if (from === 'B' && target) [bends, target] = [flipped(bends, length), flipped(target, length)];
  const kinked = flats.some((f) => f.ovality > 0.1);
  if (!target?.length) {
    return { stars: 0, notes: [], help: [], verdict: bends.length ? 'Free practice: that is your bend.' : 'Nothing bent.' };
  }
  const notes = [];
  const help = [];
  let worst = 0;
  const misses = target.map((t, i) => (bends[i] ? bends[i].angle - t.angle : NaN));
  const even = target.length === 2 && isOpposite(target[1], target[0]) && target[0].angle < 75
    && Math.abs(misses[0]) > 1 && Math.abs(misses[0] - misses[1]) <= 1;
  if (even) help.push({ which: '', ...depthMiss(bends, target) });
  target.forEach((t, i) => {
    const which = target.length > 1 ? `Bend ${i + 1}: ` : '';
    const b = bends[i];
    if (!b) { notes.push({ ok: false, text: `${which}missing` }); worst = 9; return; }
    const angle = b.angle - t.angle, along = mid(b) - mid(t), roll = signed(b.roll - t.roll);
    const score = Math.max(Math.abs(angle) / 2, Math.abs(along) / 0.1875, Math.abs(roll) / 2);
    worst = Math.max(worst, score);
    const parts = [];
    if (Math.abs(angle) > 1) parts.push(`${Math.abs(angle).toFixed(1)}° ${angle > 0 ? 'over' : 'under'}`);
    if (Math.abs(along) > 0.1) parts.push(`${inches(along)} too ${along > 0 ? 'far' : 'close'}`);
    if (Math.abs(roll) > 1) parts.push(`${Math.abs(roll).toFixed(0)}° dog-leg`);
    notes.push({ ok: score <= 1, text: `${which}${b.angle.toFixed(1)}°${parts.length ? ', ' + parts.join(', ') : ', right where it belongs'}` });
    const add = (size, miss) => help.push({ size, which, ...miss });
    if (Math.abs(angle) > 1 && !even) add(Math.abs(angle) / 2, angleMiss(angle));
    // Where the bend starts, not its middle: an angle that is off moves the middle by itself.
    const place = (p, q) => p.start - q.start + (p.hook === 'B' ? p.radius * (p.angle - q.angle) * RAD : 0);
    const gap = i && bends[i - 1] ? place(b, t) - place(bends[i - 1], target[i - 1]) : place(b, t);
    if (Math.abs(gap) > HAIR) add(Math.abs(gap) / 0.1875, placeMiss(i, bends, target, gap, id));
    if (Math.abs(roll) > 1) add(Math.abs(roll) / 2, rollMiss(roll, b.angle));
  });
  if (bends.length > target.length) { notes.push({ ok: false, text: 'An extra bend' }); worst = 9; }
  if (kinked) {
    notes.push({ ok: false, text: 'Kinked: scrap' });
    help.push({
      size: 99, which: '',
      job: 'Wire will not pull past a fold, and an inspector will turn it down: the code wants the inside left full size (NEC 358.24).',
      fix: 'Cut it out and start again. Keep your weight on the heel the whole pull, so the pipe stays down in the groove.',
    });
  } else if (flats.some((f) => f.ovality > 0.03)) {
    notes.push({ ok: false, text: 'Flattened in the bend' });
    worst = Math.max(worst, 1.5);
    help.push({ size: 3, which: '', job: 'Wire drags in a flat bend, and the skin of it can be cut.', fix: 'More foot, less arm: your heel keeps the pipe in the groove, and the groove keeps it round.' });
  }
  const stars = kinked ? 0 : worst <= 1 ? 3 : worst <= 2 ? 2 : worst < 9 ? 1 : 0;
  const verdict = kinked ? 'Kinked. Cut it off and start a new stick.'
    : ['Not the bend you were after. Look at the green one and try again.', 'It is a bend, but it will not fit. See what was off.', 'Close. It would go up with some persuading.', 'That goes right up on the wall.'][stars];
  // The biggest miss first: fix that one and try again.
  help.sort((a, b) => b.size - a.size);
  return { stars, notes, help, verdict, kinked, missing: bends.length < target.length };
}

/**
 * The last word: the bends against what was wanted, and where there is a wall, whether it went up on it. What fits
 * the job counts for more than what the angles were.
 */
export function grade(result, findings, hung) {
  const failed = findings.filter((f) => !f.passed && f.rule !== 'Job');
  const hits = findings.some((f) => !f.passed && f.check === 'Clear of what is in the way');
  let { stars, verdict } = result;
  if (hung && !result.kinked && !result.missing) {
    const off = hung.miss.distance;
    stars = off <= 0.25 ? 3 : off <= 0.75 ? 2 : off <= 3 ? 1 : 0;
    verdict = stars === 3 ? 'It fits, end to end.' : `With one end in, the other is ${hung.miss.words}.`;
    if (stars === 3 && result.stars < 3) verdict = 'It fits. One thing to clean up.';
    if (hits) { stars = Math.min(stars, 1); verdict = 'It hits what it was meant to clear.'; }
  }
  if (stars === 3 && failed.length) stars = 2;
  if (stars === 3 && hung) verdict = 'It fits, and it passes inspection.';
  return { stars, verdict };
}
