// Builds close-up models: rounded edges, wear painted on by vertex colour, raised figures. The desktop game's
// crates/bender_game/src/solid.rs, in JavaScript. Sizes are inches; colours are linear light.
import { BufferAttribute, BufferGeometry } from '../vendor/three.js';

const TAU = Math.PI * 2;
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a) => { const l = Math.hypot(...a); return l > 1e-9 ? scale(a, 1 / l) : [0, 1, 0]; };
const mix = (a, b, t) => a + (b - a) * t;

/** Two directions square to `n` and to each other. */
function square(n) {
  const u = unit(cross(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n));
  return [u, cross(n, u)];
}

/** Smooth noise from 0 to 1, for scuffs and mottled castings. */
export function mottle([px, py, pz]) {
  const hash = (x, y, z) => {
    let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) & 0xffff) / 65535;
  };
  const [x, y, z] = [px, py, pz].map(Math.floor);
  const [fx, fy, fz] = [px - x, py - y, pz - z].map((f) => f * f * (3 - 2 * f));
  const layer = (k) => mix(mix(hash(x, y, k), hash(x + 1, y, k), fx), mix(hash(x, y + 1, k), hash(x + 1, y + 1, k), fx), fy);
  return mix(layer(z), layer(z + 1), fz);
}

/** Digits as strokes, 1 wide and 1.6 tall, corners cut like stamped figures. */
const GLYPHS = {
  0: [[[0.3, 0], [0.7, 0], [0.98, 0.35], [0.98, 1.25], [0.7, 1.6], [0.3, 1.6], [0.02, 1.25], [0.02, 0.35], [0.3, 0]]],
  1: [[[0.05, 1.25], [0.4, 1.6], [0.4, 0]]],
  2: [[[0.02, 1.25], [0.3, 1.6], [0.7, 1.6], [0.98, 1.28], [0.98, 1], [0.02, 0], [0.98, 0]]],
  3: [[[0.02, 1.3], [0.3, 1.6], [0.7, 1.6], [0.95, 1.3], [0.95, 1.1], [0.68, 0.85], [0.98, 0.55], [0.98, 0.3], [0.7, 0], [0.3, 0], [0.02, 0.3]], [[0.4, 0.85], [0.68, 0.85]]],
  4: [[[0.75, 0], [0.75, 1.6], [0, 0.45], [1, 0.45]]],
  5: [[[0.92, 1.6], [0.12, 1.6], [0.06, 0.9], [0.65, 0.98], [0.98, 0.7], [0.98, 0.3], [0.7, 0], [0.3, 0], [0.02, 0.25]]],
  6: [[[0.85, 1.6], [0.4, 1.4], [0.04, 0.8], [0.04, 0.3], [0.3, 0], [0.7, 0], [0.98, 0.3], [0.98, 0.62], [0.7, 0.92], [0.3, 0.92], [0.04, 0.6]]],
  9: [[[0.15, 0], [0.6, 0.2], [0.96, 0.8], [0.96, 1.3], [0.7, 1.6], [0.3, 1.6], [0.02, 1.3], [0.02, 0.98], [0.3, 0.68], [0.7, 0.68], [0.96, 1]]],
  '.': [[[0, 0.05], [0.02, 0.05]]],
};
const advance = (c) => (c === '.' ? 0.5 : c === '1' ? 0.8 : 1.25);
export const textWidth = (text) => [...text].reduce((s, c) => s + advance(c), 0) - 0.27;

export class Solid {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.colour = []; this.ind = []; }

  vertex(p, n, uv, shade) {
    this.pos.push(...p);
    this.nor.push(...unit(n));
    this.uv.push(...uv);
    this.colour.push(...shade);
    return this.pos.length / 3 - 1;
  }

  /** A triangle, turned to face the way its corners' normals do. */
  tri(a, b, c) {
    const { pos: P, nor: N } = this;
    const p = (i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], n = (i) => [N[i * 3], N[i * 3 + 1], N[i * 3 + 2]];
    const wound = cross(add(p(b), p(a), -1), add(p(c), p(a), -1));
    if (dot(wound, wound) < 1e-12) return;
    if (dot(wound, add(add(n(a), n(b)), n(c))) >= 0) this.ind.push(a, b, c); else this.ind.push(a, c, b);
  }

  quad([a, b, c, d]) { this.tri(a, b, c); this.tri(a, c, d); }

  /** A flat face of one colour. */
  face(corners, normal, shade) {
    const [u, v] = square(unit(normal));
    this.quad(corners.map((p) => this.vertex(p, normal, [dot(p, u) * 0.5, dot(p, v) * 0.5], shade)));
  }

  /** A box with its edges cut off, `at` its middle, turned `turn` radians about z. The cut edges are `edge` colour. */
  block(at, size, bevel, turn, shade, edge) {
    const h = scale(size, 0.5), b = Math.min(bevel, Math.min(...h) * 0.9);
    const c = Math.cos(turn), s = Math.sin(turn);
    const spin = ([x, y, z]) => [x * c - y * s, x * s + y * c, z];
    const put = (p) => add(at, spin(p));
    const axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let i = 0; i < 3; i++) {
      const [n, u, v] = [axes[i], axes[(i + 1) % 3], axes[(i + 2) % 3]];
      const [hn, hu, hv] = [h[i], h[(i + 1) % 3], h[(i + 2) % 3]];
      const at3 = (a, k, l) => put(add(add(scale(n, a), u, k), v, l));
      for (const s1 of [1, -1]) {
        this.face([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([k, l]) => at3(s1 * hn, k * (hu - b), l * (hv - b))), spin(scale(n, s1)), shade);
        for (const t of [1, -1]) {
          this.face([at3(s1 * hn, t * (hu - b), b - hv), at3(s1 * hn, t * (hu - b), hv - b), at3(s1 * (hn - b), t * hu, hv - b), at3(s1 * (hn - b), t * hu, b - hv)],
            spin(add(scale(n, s1), u, t)), edge);
        }
      }
    }
    for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) {
      const n = spin([x, y, z]);
      const [p, q, r] = [[h[0], h[1] - b, h[2] - b], [h[0] - b, h[1], h[2] - b], [h[0] - b, h[1] - b, h[2]]]
        .map((k) => this.vertex(put([x * k[0], y * k[1], z * k[2]]), n, [0, 0], edge));
      this.tri(p, q, r);
    }
  }

  /** Turned on a lathe about `axis` from `at`: `profile` is [along, radius, shade], each step a hard edge. */
  turned(at, axis, sides, profile) {
    const [u, v] = square(axis);
    for (let k = 1; k < profile.length; k++) {
      const [x0, r0, c0] = profile[k - 1], [x1, r1, c1] = profile[k];
      const l = Math.hypot(r0 - r1, x1 - x0) || 1, slope = [(r0 - r1) / l, (x1 - x0) / l];
      let last = null;
      for (let i = 0; i <= sides; i++) {
        const a = (i / sides) * TAU, out = add(scale(u, Math.cos(a)), v, Math.sin(a));
        const n = add(scale(axis, slope[0]), out, slope[1]), round = a * Math.max(r0, r1) * 0.5;
        const now = [[x0, r0, c0], [x1, r1, c1]].map(([x, r, c]) => this.vertex(add(add(at, axis, x), out, r), n, [x * 0.5, round], c));
        if (last) this.quad([last[0], last[1], now[1], now[0]]);
        last = now;
      }
    }
  }

  /** Raised strokes along `line` on a flat face `on`: {at, right, up, out, height, shade}. */
  strokes(on, line, width) {
    const point = ([x, y], h) => add(add(add(on.at, on.right, x), on.up, y), on.out, h);
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const go = [((b[0] - a[0]) / l) * width / 2, ((b[1] - a[1]) / l) * width / 2], side = [-go[1], go[0]];
      const spot = (p, k, m, h) => point([p[0] + go[0] * k + side[0] * m, p[1] + go[1] * k + side[1] * m], h);
      const top = [spot(a, -1, -1, on.height), spot(b, 1, -1, on.height), spot(b, 1, 1, on.height), spot(a, -1, 1, on.height)];
      const low = [spot(a, -1.35, -1.35, 0), spot(b, 1.35, -1.35, 0), spot(b, 1.35, 1.35, 0), spot(a, -1.35, 1.35, 0)];
      this.face(top, on.out, on.shade);
      [[0, side, -1], [1, go, 1], [2, side, 1], [3, go, -1]].forEach(([k, d, s]) => {
        const j = (k + 1) % 4, m = s / (width / 2);
        this.face([top[k], top[j], low[j], low[k]], add(add(on.out, on.right, d[0] * m), on.up, d[1] * m), scale(on.shade, 0.72));
      });
    }
  }

  /** Raised numbers, `height` tall, their middle at the face's origin. */
  number(on, text, height) {
    const k = height / 1.6;
    let x = -textWidth(text) / 2;
    for (const c of text) {
      for (const line of GLYPHS[c] ?? []) this.strokes(on, line.map(([gx, gy]) => [(x + gx) * k, (gy - 0.8) * k]), 0.27 * k);
      x += advance(c);
    }
  }

  geometry() {
    const g = new BufferGeometry();
    for (const [name, list, n] of [['position', this.pos, 3], ['normal', this.nor, 3], ['uv', this.uv, 2], ['color', this.colour, 3]]) {
      g.setAttribute(name, new BufferAttribute(new Float32Array(list), n));
    }
    g.setIndex(this.ind);
    return g;
  }
}
