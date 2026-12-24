// The bender: the desktop game's crates/bender_game/src/bender_model.rs, in JavaScript. One casting with a rolled
// rim, ribs, a hook, a foot step, and raised figures that read.
//
// Its own axes: the pipe's centerline runs along +x through the origin at the hook, the shoe's middle is at
// (0, r, 0), and the pipe wraps up round the arc toward +y as it bends. Inches.
import { Solid, add, mottle, scale, textWidth } from './solid.js';

const RAD = Math.PI / 180;
export const ARC_FROM = -40, ARC_TO = 112;
const CHEEK = 0.28;
const PAINT = [0.03, 0.12, 0.33], WORN = [0.4, 0.4, 0.39], FIGURE = [0.93, 0.92, 0.87];
const DIRT = 0.55;
export const GRIP = 6.5, HANDLE_RADIUS = 0.525;

const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** A point at `radius` from the middle of the shoe, `deg` round from straight down. */
export const onArc = (r, radius, deg) => [Math.sin(deg * RAD) * radius, r - Math.cos(deg * RAD) * radius];

/** The sizes of a shoe that everything else is laid out from. */
export function shoeOf({ radius, od }) {
  const rim = radius - od / 2 + 0.55 * od, k = clamp(radius / 4.2, 0.95, 2.2);
  return { radius, half: od / 2, rim, band: rim - 1.72 * k, hub: 0.27 * radius, side: od / 2 + CHEEK, k };
}

/** Where a mark's point is: straight over its place on the unbent pipe, at the cheek's edge. */
const markPoint = (s, x) => [x, s.radius - Math.sqrt(Math.max(0, s.rim * s.rim - x * x))];

/** The colour of the casting: paint, worn to metal where `wear` is near 1, dirty where it is under 0. */
function casting(p, wear) {
  const blotch = mottle(add(scale(p, 1.3), [40, 40, 40])), fine = mottle(scale(p, 6));
  const paint = scale(PAINT, (0.8 + 0.35 * blotch) * (wear < 0 ? 1 + wear * (1 - DIRT) : 1));
  const bare = clamp(wear * 1.3 + 0.35 * fine + 0.35 * blotch - 1, 0, 1);
  const nick = clamp((fine * 0.6 + mottle(add(scale(p, 2.7), [9, 9, 9])) * 0.6 - 1) * 6, 0, 0.5);
  return lerp(paint, scale(WORN, 0.8 + 0.3 * fine), Math.max(bare, nick));
}

/** Half the shoe's section from the bottom of the groove, over a cheek and down to the hub: [radius, z, normal, wear]. */
function section(s) {
  const out = [], last = Math.acos(clamp((s.rim - s.radius) / s.half, -1, 1));
  for (let i = 0; i <= 8; i++) {
    const a = ((Math.PI - last) * i) / 8;
    out.push([s.radius - s.half * Math.cos(a), s.half * Math.sin(a), [Math.cos(a), -Math.sin(a)], 0.55]);
  }
  const round = (at, from, to, b, wear) => {
    for (let i = 0; i <= 3; i++) {
      const [x, y] = [0, 1].map((k) => from[k] * (1 - i / 3) + to[k] * (i / 3)), l = Math.hypot(x, y);
      out.push([at[0] + (x / l) * b, at[1] + (y / l) * b, [x / l, y / l], wear]);
    }
  };
  round([s.rim - 0.05, s.half + 0.05], [0, -1], [1, 0], 0.05, 0.9);
  round([s.rim - 0.09, s.side - 0.09], [1, 0], [0, 1], 0.09, 0.95);
  out.push([s.rim - 0.5, s.side, [0, 1], 0.12]);
  round([s.band + 0.07, s.side - 0.07], [0, 1], [-1, 0], 0.07, 0.6);
  const web = Math.max(0.18, s.half * 0.55), h = Math.SQRT1_2;
  out.push([s.band, web + 0.14, [-1, 0], -0.6], [s.band - 0.05, web + 0.04, [-h, h], -1], [s.band - 0.16, web, [0, 1], -0.8],
    [s.band - 0.45, web, [0, 1], -0.1], [s.hub, web, [0, 1], -0.5]);
  return out;
}

const bossTop = (s) => s.radius + s.hub + 1.45;

/** The iron head: shoe, web, ribs, hub, boss, hook and foot step. */
function head(s, fine) {
  const b = new Solid(), half = section(s), steps = Math.ceil((ARC_TO - ARC_FROM) / (fine ? 3 : 7));
  for (const side of [1, -1]) {
    let across = 0, before = null;
    half.forEach(([rho, z, n, wear], k) => {
      if (k) across += Math.hypot(rho - half[k - 1][0], z - half[k - 1][1]);
      const row = [];
      for (let i = 0; i <= steps; i++) {
        const deg = ARC_FROM + ((ARC_TO - ARC_FROM) * i) / steps, a = deg * RAD;
        const p = [...onArc(s.radius, rho, deg), z * side];
        row.push(b.vertex(p, [Math.sin(a) * n[0], -Math.cos(a) * n[0], n[1] * side], [a * s.radius * 0.5, across * 0.5], casting(p, wear)));
      }
      if (before) for (let i = 0; i < steps; i++) b.quad([before[i], before[i + 1], row[i + 1], row[i]]);
      before = row;
    });
  }
  ends(b, s);
  const web = Math.max(0.18, s.half * 0.55);
  for (const deg of [-20, 16, 52, 88]) {
    for (const side of [1, -1]) {
      const p = [...onArc(s.radius, (s.band + s.hub) / 2, deg), side * (web + 0.09)];
      b.block(p, [0.24, s.band - s.hub + 0.1, 0.3], 0.08, deg * RAD, casting(p, 0.1), casting(p, 0.55));
    }
  }
  const sides = fine ? 28 : 12, tone = (w) => casting([w, s.radius, 0.3], w);
  const hub = s.hub + 0.12, w = s.side * 0.92;
  b.turned([0, s.radius, 0], [0, 0, 1], sides, [[-w, 0, tone(0.2)], [-w, hub * 0.55, tone(0.1)], [-w + 0.08, hub * 0.6, tone(-0.6)], [-w + 0.08, hub - 0.2, tone(-0.4)],
    [-w, hub - 0.14, tone(0.7)], [-w, hub - 0.06, tone(0.8)], [-w + 0.08, hub, tone(0.7)], [w - 0.08, hub, tone(0.7)], [w, hub - 0.06, tone(0.8)],
    [w, hub - 0.14, tone(0.7)], [w - 0.08, hub - 0.2, tone(-0.4)], [w - 0.08, hub * 0.6, tone(-0.6)], [w, hub * 0.55, tone(0.1)], [w, 0, tone(0.2)]]);
  const boss = 0.72 + 0.1 * s.k, top = bossTop(s) - s.radius;
  b.turned([0, s.radius, 0], [0, 1, 0], sides, [[0.2, boss * 1.12, tone(0)], [s.hub + 0.3, boss, tone(0.1)], [top - 0.42, boss, tone(0.2)], [top - 0.34, boss + 0.1, tone(0.7)],
    [top - 0.07, boss + 0.1, tone(0.4)], [top, boss + 0.03, tone(0.95)], [top, 0.6, tone(0.5)], [top - 0.25, 0.54, tone(-1)]]);
  hook(b, s);
  footStep(b, s);
  return b;
}

/** Closes the two ends of the shoe. */
function ends(b, s) {
  const web = Math.max(0.18, s.half * 0.55), bottom = s.radius - s.half;
  for (const [deg, sign] of [[ARC_FROM, -1], [ARC_TO, 1]]) {
    const n = [Math.cos(deg * RAD) * sign, Math.sin(deg * RAD) * sign, 0];
    const at = (rho, z) => [...onArc(s.radius, rho, deg), z], shade = casting(at(s.rim, 0), 0.2);
    b.face([at(s.hub, -web), at(s.hub, web), at(s.band, web), at(s.band, -web)], n, shade);
    b.face([at(s.band, -s.side), at(s.band, s.side), at(bottom, s.side), at(bottom, -s.side)], n, shade);
    const inner = (rho) => Math.sqrt(Math.max(0, s.half * s.half - (rho - s.radius) ** 2));
    for (const side of [1, -1]) for (let i = 0; i < 6; i++) {
      const [p, q] = [i, i + 1].map((k) => bottom + ((s.rim - 0.03 - bottom) * k) / 6);
      b.face([at(p, side * inner(p)), at(p, side * s.side), at(q, side * s.side), at(q, side * inner(q))], n, shade);
    }
  }
}

/** The hook: cheeks down the pipe's sides just behind where the bend starts, and a rounded lip under it. */
function hook(b, s) {
  const from = -1.12, to = -0.36, middle = (from + to) / 2, outer = s.half + CHEEK, inner = s.half + 0.02, steps = 14;
  const path = (r, i) => { const a = (Math.PI * i) / steps; return [r * Math.cos(a), -r * Math.sin(a), [Math.cos(a), -Math.sin(a)]]; };
  const tone = (z, y, w) => casting([middle, y, z], w);
  const sweep = (make) => {
    let last = null;
    for (let i = 0; i <= steps; i++) { const now = make(i); if (last) b.quad([last[0], last[1], now[1], now[0]]); last = now; }
  };
  for (const r of [inner, outer]) {
    const sign = r === outer ? 1 : -1;
    sweep((i) => {
      const [z, y, n] = path(r, i), c = tone(z, y, sign > 0 ? 0.35 : 0.75);
      return [from + 0.06, to - 0.06].map((x) => b.vertex([x, y, z], [0, n[1] * sign, n[0] * sign], [x * 0.5, r * i * 0.2], c));
    });
  }
  for (const [x, sign] of [[from, -1], [to, 1]]) {
    const rings = [[inner, x - sign * 0.06, [-0.7, 0.7]], [inner + 0.05, x, [0, 1]], [outer - 0.06, x, [0, 1]], [outer, x - sign * 0.06, [0.9, 0.4]]];
    for (let k = 1; k < rings.length; k++) {
      sweep((i) => [rings[k - 1], rings[k]].map(([r, at, n]) => {
        const [z, y, out] = path(r, i);
        return b.vertex([at, y, z], [sign * n[1], out[1] * n[0], out[0] * n[0]], [r, i * 0.1], tone(z, y, 0.9));
      }));
    }
  }
  const lift = s.half + 0.45;
  for (const side of [1, -1]) {
    const p = [middle, lift / 2 - 0.02, (side * (inner + outer)) / 2];
    b.block(p, [to - from, lift + 0.04, outer - inner], 0.055, 0, casting(p, 0.2), casting(p, 0.85));
  }
}

/** The foot step over the hook, wider than the shoe, with bars so a boot does not slip. */
function footStep(b, s) {
  const front = onArc(s.radius, s.rim, ARC_FROM), at = [front[0] - 0.6, front[1] + 0.4, 0];
  b.block(at, [2.4, 0.3, 3.5], 0.09, 0, casting(at, 0.15), casting(at, 0.95));
  const lip = add(at, [-1.1, 0.2, 0]);
  b.block(lip, [0.22, 0.32, 3.5], 0.08, 0, casting(lip, 0.4), casting(lip, 0.95));
  for (let k = 0; k < 6; k++) for (const [z, long, wear] of [[-1.12, 1, 0.4], [0, 1.14, 1], [1.12, 1, 0.4]]) {
    const p = add(at, [-0.72 + 0.32 * k, 0.17, z]);
    b.block(p, [0.13, 0.12, long], 0.04, 0, casting(p, wear), casting(p, wear));
  }
  for (const side of [1, -1]) {
    const p = [front[0] - 0.15, front[1] + 0.1, side * (s.side - 0.14)];
    b.block(p, [1.5, 0.3, 0.26], 0.07, -0.55, casting(p, -0.2), casting(p, 0.4));
  }
}

/** Raised and painted on both faces: a tick and number at every degree mark, and the marks. */
function figures(s, tool) {
  const b = new Solid(), degrees = [...tool.marks], k = s.k, tall = 0.37 * k, near = s.rim - k;
  if (!(degrees[0] <= 0)) degrees.unshift(0);
  const free = [-1e9, -1e9];
  for (const deg of degrees) {
    const text = String(deg), wide = (textWidth(text) * tall) / 1.6 + 0.12 * k;
    // A number too close to the one before it goes a row further in, on a longer tick.
    const row = (i) => near - i * tall * 1.75, halfDeg = (i) => wide / 2 / row(i) / RAD;
    const i = deg - halfDeg(0) < free[0] ? 1 : 0;
    free[i] = deg + halfDeg(i);
    const a = deg * RAD;
    for (const side of [1, -1]) {
      const face = (rho) => ({ at: [...onArc(s.radius, rho, deg), side * s.side], right: [Math.cos(a) * side, Math.sin(a) * side, 0], up: [-Math.sin(a), Math.cos(a), 0], out: [0, 0, side], height: 0.045, shade: FIGURE });
      b.number(face(row(i)), text, tall);
      b.strokes(face(s.rim - 0.06), [[0, 0.05], [0, s.rim - 0.06 - (row(i) + tall * 0.64)]], 0.065 * k);
    }
  }
  for (const kind of ['arrow', 'star', 'notch']) markFigure(b, s, tool, kind, 0.05, FIGURE);
  return b;
}

/** One of the three marks on both faces, its point at the rim square over its place on the pipe. */
function markFigure(b, s, tool, kind, height, shade) {
  const k = s.k, big = (line) => line.map(([x, y]) => [x * k, y * k]);
  const star = Array.from({ length: 11 }, (_, i) => { const a = i * 36 * RAD, r = i % 2 ? 0.085 : 0.19; return [-r * Math.sin(a), 0.24 - r * Math.cos(a)]; });
  const lines = { arrow: [[[0, 0.05], [0, 0.6]], [[-0.16, 0.26], [0, 0.05], [0.16, 0.26]]], star: [star], notch: [[[-0.1, 0.36], [0, 0.04], [0.1, 0.36], [-0.1, 0.36]]] }[kind];
  for (const side of [1, -1]) {
    const on = { at: [...markPoint(s, tool[kind]), side * s.side], right: [side, 0, 0], up: [0, 1, 0], out: [0, 0, side], height, shade };
    for (const line of lines) b.strokes(on, big(line), 0.075 * k);
  }
}

/** The steel handle, up out of the boss, scuffed down its length. */
function handle(s, tool, fine) {
  const b = new Solid(), from = bossTop(s) - 0.3, grip = s.radius + tool.handle - GRIP;
  b.turned([0, 0, 0], [0, 1, 0], fine ? 24 : 10, Array.from({ length: 15 }, (_, i) => {
    const y = from + ((grip + 0.3 - from) * i) / 14;
    return [y, HANDLE_RADIUS, scale([0.72, 0.73, 0.74], 0.72 + 0.4 * mottle([y * 0.9, 3, 1]))];
  }));
  return b;
}

/** The rubber grip: ribbed, with a flange and a rounded end. */
function grip(s, tool, fine) {
  const b = new Solid(), end = s.radius + tool.handle, r = HANDLE_RADIUS, from = end - GRIP, dark = (k) => [0.045 * k, 0.045 * k, 0.045 * k];
  const profile = [[from, r, dark(1)], [from, r + 0.24, dark(1.6)], [from + 0.18, r + 0.26, dark(1.8)], [from + 0.3, r + 0.14, dark(1)]];
  const ribs = fine ? 13 : 5, step = (GRIP - 1) / ribs;
  for (let i = 0; i < ribs; i++) {
    const y = from + 0.4 + step * i;
    profile.push([y, r + 0.1, dark(0.7)], [y + step * 0.2, r + 0.17, dark(1.5)], [y + step * 0.7, r + 0.17, dark(1.5)], [y + step * 0.9, r + 0.1, dark(0.7)]);
  }
  profile.push([end - 0.3, r + 0.17, dark(1)], [end - 0.05, r + 0.1, dark(1.4)], [end + 0.05, r - 0.15, dark(1.4)], [end + 0.07, 0, dark(1)]);
  b.turned([0, 0, 0], [0, 1, 0], fine ? 22 : 10, profile);
  return b;
}

/** Every piece of a bender as a mesh shape, inches. */
export function benderParts(tool, fine) {
  const s = shoeOf(tool), chosen = {};
  for (const kind of ['arrow', 'star', 'notch']) {
    const b = new Solid();
    markFigure(b, s, tool, kind, 0.075, [1, 1, 1]);
    chosen[kind] = b.geometry();
  }
  const front = onArc(s.radius, s.rim, ARC_FROM);
  return {
    head: head(s, fine).geometry(), figures: figures(s, tool).geometry(), handle: handle(s, tool, fine).geometry(), grip: grip(s, tool, fine).geometry(), chosen,
    /** Where the ball of a boot goes, and where a hand holds. */
    step: [front[0] - 0.5, front[1] + 0.63], hold: s.radius + tool.handle - GRIP / 2, shoe: s,
  };
}
