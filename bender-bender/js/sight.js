// What a picture can and cannot tell: finding true corners near a tap, and how far off an answer may be. Only
// numbers in and numbers out, so web/test/sight.mjs can hold it against pictures where the truth is known.
import { homography, inOrder, through } from './plane.js';

/** Nine in ten answers are at least this good. */
const SURE = 0.9;
const RAD = Math.PI / 180;

/** How far off a corner found by its edges is, as a part of the picture (web/test/sight.mjs holds it to this). */
export const FOUND = 0.00012;
/** The same for a finger, with the magnifier to help. */
export const TAPPED = 0.0022;

/** The same made-up slips every time, so the answer on the page does not flicker. */
function dice(seed = 7) {
  let s = seed;
  const flat = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
  return () => Math.sqrt(-2 * Math.log(flat())) * Math.cos(2 * Math.PI * flat());
}
const worst = (list) => list.sort((a, b) => a - b)[Math.min(list.length - 1, Math.floor(list.length * SURE))] ?? 0;

/** Brightness between the dots of a gray picture. */
function shade({ gray, w, h }, x, y) {
  const i = Math.max(0, Math.min(w - 2, Math.floor(x))), j = Math.max(0, Math.min(h - 2, Math.floor(y))), a = x - i, b = y - j, o = j * w + i;
  return (gray[o] * (1 - a) + gray[o + 1] * a) * (1 - b) + (gray[o + w] * (1 - a) + gray[o + w + 1] * a) * b;
}

/** The straight edge nearest the line from `a` to `b`: a place on it, its direction, and how well it was seen. */
function edge(image, a, b, reach) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / long, (b[1] - a[1]) / long], n = [-t[1], t[0]];
  const seen = [], COUNT = 48;
  for (let i = 0; i < COUNT; i++) {
    const along = long * (0.1 + (0.8 * i) / (COUNT - 1)), at = [a[0] + t[0] * along, a[1] + t[1] * along];
    const step = [];
    for (let d = -reach; d <= reach; d += 0.5) {
      const side = (q) => (shade(image, at[0] + n[0] * (d + q), at[1] + n[1] * (d + q)) + shade(image, at[0] + n[0] * (d + 2 * q), at[1] + n[1] * (d + 2 * q))) / 2;
      step.push([d, side(1) - side(-1)]);
    }
    for (const way of [1, -1]) {
      const k = step.reduce((m, s, j) => (way * s[1] > way * step[m][1] ? j : m), 0), high = way * step[k][1];
      if (high < 10) continue;
      // Between the dots: the top of the hump.
      const l = way * (step[k - 1]?.[1] ?? 0), r = way * (step[k + 1]?.[1] ?? 0), bow = l - 2 * high + r;
      seen.push({ along, d: step[k][0] + (bow < 0 ? (0.25 * (l - r)) / bow : 0), high, way });
    }
  }
  let best = null;
  // The line most of them agree on, light to dark the same way all along.
  for (let i = 0; i < seen.length; i++) for (let j = i + 7; j < seen.length; j += 5) {
    const p = seen[i], q = seen[j];
    if (p.way !== q.way || q.along - p.along < long * 0.25) continue;
    const slope = (q.d - p.d) / (q.along - p.along), at0 = p.d - slope * p.along;
    const on = seen.filter((s) => s.way === p.way && Math.abs(s.d - at0 - slope * s.along) < 1.2);
    // Where two edges are as long, a sheet and its shadow, the stronger.
    const score = on.reduce((m, s) => m + 1 + Math.min(1, s.high / 120), 0);
    if (!best || score > best.score) best = { on, score };
  }
  if (!best || best.on.length < COUNT * 0.55) return null;
  const { on } = best, m = on.length, mx = on.reduce((s, p) => s + p.along, 0) / m, my = on.reduce((s, p) => s + p.d, 0) / m;
  const slope = on.reduce((s, p) => s + (p.along - mx) * (p.d - my), 0) / on.reduce((s, p) => s + (p.along - mx) ** 2, 0);
  const at = (along) => { const d = my + slope * (along - mx); return [a[0] + t[0] * along + n[0] * d, a[1] + t[1] * along + n[1] * d]; };
  return [at(0), at(long)];
}

const cross = ([a, b], [c, d]) => {
  const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], z = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(z) < 1e-9) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / z;
  return [a[0] + r[0] * t, a[1] + r[1] * t];
};

/**
 * Four taps moved onto the true corners of the thing tapped, by its straight edges. `image`: {gray, w, h}, taps in
 * its dots. A corner that cannot be made out stays where it was tapped: `found` says which.
 */
export function snap(image, taps, reach) {
  const c = inOrder(taps), short = Math.min(...c.map((p, i) => Math.hypot(p[0] - c[(i + 1) % 4][0], p[1] - c[(i + 1) % 4][1])));
  const near = Math.min(reach, short * 0.2);
  const sides = c.map((p, i) => edge(image, p, c[(i + 1) % 4], near));
  const found = [], corners = c.map((p, i) => {
    const before = sides[(i + 3) % 4], after = sides[i], at = before && after ? cross(before, after) : null;
    found[i] = !!at && Math.hypot(at[0] - p[0], at[1] - p[1]) <= near * 1.6;
    return found[i] ? at : p;
  });
  return { corners, found };
}

/**
 * How far off a plan may be. The corners, the taps on the path and the lens each slip a little, a few dozen
 * different ways, and the plan is worked out again each time. `work(points)`: from places on the wall to
 * {length, marks: [inches], angles}, or null. Slips are in dots of the picture.
 */
export function doubt({ corners, wall, path, slip, tapSlip, lens = 0.006, work }) {
  const base = work(path.map((p) => through(homography(corners, wall), p)));
  if (!base) return null;
  const roll = dice(), off = { length: [], marks: base.marks.map(() => []) };
  let changed = 0;
  const slips = Array.isArray(slip) ? slip : corners.map(() => slip);
  for (let i = 0; i < 80; i++) {
    const h = homography(corners.map((c, j) => c.map((v) => v + roll() * slips[j])), wall), scale = 1 + roll() * lens;
    const made = h && work(path.map((p) => through(h, p.map((v) => v + roll() * tapSlip)).map((v) => v * scale)));
    if (!made || made.angles.join() !== base.angles.join()) { changed++; continue; }
    off.length.push(Math.abs(made.length - base.length));
    made.marks.forEach((m, k) => off.marks[k].push(Math.abs(m - base.marks[k])));
  }
  return { length: worst(off.length), marks: off.marks.map(worst), close: changed > 16 };
}

// ---- The camera over a pipe on the floor

const floor = (view, [x, y]) => {
  const { turn: m, tan, aspect, height } = view, v = [x * tan * aspect, y * tan, -1];
  const d = [0, 1, 2].map((r) => m[r][0] * v[0] + m[r][1] * v[1] + m[r][2] * v[2]);
  return d[1] < -1e-3 ? [(-d[0] * height) / d[1], (-d[2] * height) / d[1]] : null;
};
const seenAt = (view, [px, pz]) => {
  const { turn: m, tan, aspect, height } = view, p = [px, -height, pz];
  const v = [0, 1, 2].map((c) => m[0][c] * p[0] + m[1][c] * p[1] + m[2][c] * p[2]);
  return [v[0] / -v[2] / tan / aspect, v[1] / -v[2] / tan];
};
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** The height that puts two taps `long` apart on the floor, inches. */
export function heightFor(view, taps, long) {
  const [a, b] = taps.map((t) => floor({ ...view, height: 1 }, t));
  return a && b ? long / apart(a, b) : null;
}

/** Where a mark `along` inches from the first tap is drawn, for a phone held as `view` says. */
export function markOn(view, taps, along) {
  const [a, b] = taps.map((t) => floor(view, t)), l = apart(a, b);
  return seenAt(view, [a[0] + ((b[0] - a[0]) * along) / l, a[1] + ((b[1] - a[1]) * along) / l]);
}

/** Where on the real pipe a drawn place really is: inches from the end first tapped. */
export function truly(view, taps, at) {
  const [a, b, p] = [...taps, at].map((t) => floor(view, t));
  if (!a || !b || !p) return null;
  return ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / apart(a, b);
}

const spun = (m, a, axis) => {
  const c = Math.cos(a * RAD), s = Math.sin(a * RAD), [i, j] = axis === 0 ? [1, 2] : [0, 1];
  return m.map((row) => { const r = [...row]; r[i] = row[i] * c + row[j] * s; r[j] = row[j] * c - row[i] * s; return r; });
};

/**
 * How far off each drawn mark may be on the real pipe, inches. The phone does not know its own lens or height for
 * certain, its level is a degree or so out, and a finger is wide. `sized`: the two taps are the two ends of a pipe
 * of known length, which settles the height.
 */
export function markDoubt(view, taps, marks, { sized = 0, slip = 0.008 } = {}) {
  const roll = dice(), off = marks.map(() => []);
  const drawn = marks.map((m) => markOn(view, taps, m));
  for (let i = 0; i < 120; i++) {
    const real = { ...view, tan: view.tan * (1 + 0.05 * roll()), height: view.height + 2.5 * roll(), turn: spun(spun(view.turn, 1.2 * roll(), 0), 0.8 * roll(), 1) };
    const ends = taps.map((t) => [t[0] + (roll() * slip) / view.aspect, t[1] + roll() * slip]);
    if (sized) { const h = heightFor(real, ends, sized); if (!h) continue; real.height = h; }
    marks.forEach((m, k) => { const at = truly(real, ends, drawn[k]); if (at !== null) off[k].push(Math.abs(at - m)); });
  }
  return off.map(worst);
}

/** A doubt in words a tape can check: up to the next 1/8" under an inch, the next 1/2" over it. */
export const giveOrTake = (inches) => (inches <= 1 ? Math.max(1, Math.ceil(inches * 8 - 0.2)) / 8 : Math.ceil(inches * 2) / 2);
