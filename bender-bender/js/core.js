// bender_core, compiled to WebAssembly: the same bend math and bending physics as the desktop game.
// The other side of crates/bender_web/src/lib.rs.

let x;
const decoder = new TextDecoder();

export async function load() {
  // The page's own link to it says which one goes with these scripts.
  const from = globalThis.document?.querySelector('link[href*="core.wasm"]')?.href ?? new URL('../core.wasm', import.meta.url);
  const bytes = await (await fetch(from)).arrayBuffer();
  x = (await WebAssembly.instantiate(bytes, {})).instance.exports;
}

const text = () => decoder.decode(new Uint8Array(x.memory.buffer, x.text_ptr(), x.text_len()));
const json = () => JSON.parse(text());
const numbers = () => new Float64Array(x.memory.buffer, x.numbers_ptr(), x.numbers_len()).slice();
const give = (list) => { for (const v of list) x.push(v); };
const flat = (bends) => bends.flatMap((b) => [b.start, b.angle, b.radius, b.roll]);

export const catalog = () => (x.catalog(), json());
/** The pipe and bender for a size and brand (their places in the catalog). */
export const tool = (size, brand) => (x.tool(size, brand), json());
/** The steps of a preset bend with this job's numbers in them. */
export const steps = (bend, size, brand, inputs) => (give(inputs), x.steps(bend, size, brand), json());
/** A run along corners [[x, y, z], ...] in inches: what to cut and where to bend. */
export const run = (size, brand, corners) => (give(corners.flat()), x.run(size, brand), json());
/** The desktop game's levels. */
export const levels = () => (x.levels(), json());
/** How to do a level: {length, marks, target}, or null. */
export const levelJob = (level, brand) => (x.level_job(level, brand), json());
const ovals = (bends) => bends.flatMap((b) => [b.start, b.angle, b.radius, b.roll, b.ovality ?? 0]);
/** Puts a bent pipe up in a level: where it hangs, how far off its end is, and what the inspector says. */
export const levelCheck = (level, brand, length, bends) => (give(ovals(bends)), x.level_check(level, brand, length), json());
/** What the inspector says of the bends alone. */
export const bendsCheck = (size, length, bends) => (give(ovals(bends)), x.bends_check(size, length), json());
export const inches = (v) => (x.inches_text(v), text());
export const relaxed = (size, brand, pulled) => x.relaxed(size, brand, pulled);

export const bendStart = (size, brand) => x.bend_start(size, brand);
export function bendPull(from, to, held) {
  x.bend_pull(from, to, held);
  const [ovality, kinked, moment, strain] = numbers();
  return { ovality, kinked: kinked > 0, moment, strain };
}

/** The centerline of a pipe: ten numbers a place (along, position, tangent, up), or null if it cannot be. */
export function shape(size, length, bends) {
  give(flat(bends));
  const count = x.shape(size, length);
  return count ? { count, n: numbers(), length } : null;
}

/** Where a place on a shape is, and which way it runs. */
export function at(shape, along) {
  const { n, count } = shape;
  let lo = 0, hi = count - 1;
  along = Math.max(0, Math.min(shape.length, along));
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (n[mid * 10] <= along) lo = mid; else hi = mid;
  }
  const a = n[lo * 10], b = n[hi * 10];
  const t = b > a ? (along - a) / (b - a) : 0;
  const v = (k) => [0, 1, 2].map((i) => n[lo * 10 + k + i] * (1 - t) + n[hi * 10 + k + i] * t);
  const unit = (p) => { const l = Math.hypot(...p) || 1; return p.map((q) => q / l); };
  return { position: v(1), tangent: unit(v(4)), up: unit(v(7)) };
}
