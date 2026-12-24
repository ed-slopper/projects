// Small made-up sounds: steel creaking in the shoe, a tick, a crunch. No files to download.
let ctx;
let creak;

export function wake() {
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    // Suspended until a tap, or "interrupted" on an iPhone after a call.
    if (ctx.state !== 'running') ctx.resume()?.catch(() => {});
  } catch { ctx = undefined; }
}

function noise(seconds) {
  const b = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

/** The steel working: `rate` is how fast it is being bent, degrees a second. */
export function working(rate) {
  if (!ctx) return;
  if (!creak) {
    const src = ctx.createBufferSource();
    src.buffer = noise(1.5);
    src.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 420;
    band.Q.value = 9;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(band).connect(gain).connect(ctx.destination);
    src.start();
    creak = { gain, band };
  }
  const loud = Math.min(1, Math.abs(rate) / 45);
  creak.gain.gain.setTargetAtTime(loud * 0.35, ctx.currentTime, 0.04);
  creak.band.frequency.setTargetAtTime(320 + 260 * loud, ctx.currentTime, 0.05);
}

function hit(freq, seconds, loud, type = 'triangle') {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + seconds);
  g.gain.setValueAtTime(loud, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + seconds);
}

/** A sharpie squeaking round the pipe. */
export function scratch() { hit(2100, 0.16, 0.05, 'sawtooth'); setTimeout(() => hit(1700, 0.12, 0.04, 'sawtooth'), 90); }
/** A boot on steel, or a pipe going home in its connector. */
export function step() { hit(190, 0.14, 0.4, 'sine'); hit(900, 0.05, 0.1); }
export const tick = () => hit(1500, 0.05, 0.12);
/** Time to let go: for phones that cannot buzz. */
export const now = () => { hit(880, 0.12, 0.3, 'square'); setTimeout(() => hit(880, 0.2, 0.3, 'square'), 170); };
export const good = () => { hit(660, 0.18, 0.15); setTimeout(() => hit(990, 0.3, 0.15), 120); };
export function crunch() {
  if (!ctx) return;
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = noise(0.35);
  g.gain.setValueAtTime(0.6, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
  s.connect(g).connect(ctx.destination);
  s.start();
  hit(170, 0.4, 0.5, 'sawtooth');
}
