// The first screen and the way between screens. It is small so that it is up at once on a weak signal; the 3D
// comes in behind it (stage.js).
import * as core from './core.js';
import * as sound from './sound.js';
import { bookJob, levelJob, levels, runJob } from './jobs.js';
import { phone } from './device.js';
import { ask, el, keepAwake, save, settings, starsFor } from './ui.js';

const view = el('#view');
// What only a phone, or only a computer, can do or be told (style.css).
document.documentElement.dataset.on = phone ? 'phone' : 'computer';
let stage, shop, running, lists, photo, all = [], job = null;

/** The bends in the book, easiest first. */
const ORDER = ['stub_up', 'kick', 'offset', 'box_offset', 'back_to_back', 'three_point_saddle', 'four_point_saddle', 'kick_ninety', 'rolling_offset'];

function size() {
  if (shop && !shop.renderer.xr.isPresenting) shop.resize(window.innerWidth, window.innerHeight);
}

/** How deep each screen is, so the phone's own Back goes up one screen and not off the page. */
const DEPTH = { home: 0, levels: 1, mypipe: 1, photoscreen: 1, gauge: 1, shop: 2, camera: 2 };
const above = (screen) => (DEPTH[screen] < 2 ? 'home' : job?.id === 'free' && screen === 'shop' ? 'home' : job?.id === 'photo' ? 'photoscreen' : screen === 'camera' ? 'mypipe' : 'levels');
/** Going back through the history takes the browser a moment; nothing may be added until it is there. */
let going = false;
function remember() {
  if (going) return;
  const want = DEPTH[document.body.dataset.screen];
  let at = history.state?.depth ?? 0;
  while (at < want) history.pushState({ depth: ++at }, '');
  if (at > want) { going = true; history.go(want - at); }
}
window.addEventListener('popstate', () => {
  const screen = document.body.dataset.screen;
  const back = !going && (history.state?.depth ?? 0) < DEPTH[screen];
  going = false;
  if (!back) { remember(); return; }
  el('#inputs').close();
  el('#ask').close();
  go(above(screen));
});

async function go(screen) {
  if (['gauge', 'photoscreen'].includes(screen) && !stage) return;
  if (screen === 'gauge') await useMotion('Your phone can read angles', 'Laid on the pipe, it feels how far the pipe has turned. For that it needs to know how it is being held.', false);
  keepAwake(['shop', 'camera', 'gauge'].includes(screen));
  running?.close();
  running = null;
  document.body.dataset.screen = screen;
  remember();
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== screen; });
  view.hidden = !['shop', 'camera'].includes(screen);
  if (screen === 'levels') showLevels();
  if (screen === 'levels' || screen === 'mypipe') showBends(screen);
  if (screen === 'home') showHome();
  if (screen === 'photoscreen') {
    photo ??= new stage.PhotoPlanner((run, where) => startJob(runJob(run, settings.size, settings.brand), where));
    photo.show();
  }
  window.scrollTo(0, 0);
  if (screen === 'gauge') running = new stage.AngleGauge(core.tool(settings.size, settings.brand));
  loop();
}

/** The next level with no stars yet, or the first. */
const nextLevel = () => all.find((l) => !starsFor(l.id)) ?? all[0];

function showHome() {
  const done = all.filter((l) => starsFor(l.id)).length, l = nextLevel(), b = el('#play');
  b.disabled = !stage;
  b.innerHTML = stage ? `<b>${done ? 'Next job' : 'Start bending'}</b><span>${l.number}. ${l.kind}</span>` : '<b>Loading the shop…</b><span>Only the first time</span>';
  el('#count').textContent = done ? `${done} of ${all.length} done` : `${all.length} jobs, easiest first`;
  document.querySelectorAll('#ways button').forEach((w) => { w.disabled = !stage; });
}

function showLevels() {
  const next = nextLevel();
  el('#cards').innerHTML = all.map((l) => {
    const s = starsFor(l.id);
    return `<button class="card${l === next ? ' next' : ''}" data-level="${l.index}"><i class="num">${l.number}</i><b>${l.kind}</b><span>${l.name}</span><em aria-label="${s} of 3 stars">${'★'.repeat(s)}<i>${'★'.repeat(3 - s)}</i></em></button>`;
  }).join('');
  el('#cards').querySelectorAll('[data-level]').forEach((c) => { c.onclick = () => startLevel(all.find((l) => l.index === Number(c.dataset.level))); });
}

function showBends(screen) {
  const box = el(`#${screen} [data-bends]`), where = box.dataset.bends;
  box.innerHTML = ORDER.map((id) => lists.bends.findIndex((b) => b.id === id)).filter((i) => i >= 0).map((i) => {
    const b = lists.bends[i];
    return `<button class="card plain" data-bend="${i}"><b>${b.name}</b><span>${b.summary}</span></button>`;
  }).join('');
  box.querySelectorAll('[data-bend]').forEach((c) => { c.onclick = () => showInputs(Number(c.dataset.bend), where); });
}

const options = (list) => list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');

function showSettings() {
  const box = el('#inputs');
  box.innerHTML = `<form method="dialog"><h3 tabindex="-1" autofocus>Settings</h3>
    <label>Help<select data-set="skill">${options([['apprentice', 'Apprentice: show me'], ['journeyman', 'Journeyman: no numbers, my own foot']])}</select></label>
    ${phone ? `<label>Bend with<select data-set="grip">${options([['auto', 'Phone in Free bend, thumb in jobs'], ['hands', 'The phone is the bender'], ['thumb', 'Thumb held, tip the phone'], ['finger', 'My finger only']])}</select></label>
    <label>Tipping feels<select data-set="gain">${options([['0.8', 'Heavy: tip a lot'], ['1.3', 'Normal'], ['2', 'Light: tip a little']])}</select></label>` : ''}
    <label>Bender<select data-set="brand">${options(lists.brands.map((s, i) => [i, s]))}</select></label>
    <label>Pipe, for your own sizes<select data-set="size">${options(lists.sizes.map((s, i) => [i, `${s} EMT`]))}</select></label>
    <p id="toolnote" class="hint"></p>
    <label>Picture<select data-set="quality">${options([['auto', 'Automatic: what this ' + (phone ? 'phone' : 'computer') + ' can do'], ['bare', 'Lightest: very weak or old'], ['low', 'Light: saves battery'], ['medium', 'Medium'], ['high', 'Best']])}</select></label>
    <button class="go">Done</button></form>`;
  const note = () => {
    const t = core.tool(settings.size, settings.brand);
    el('#toolnote').textContent = `Take-up ${core.inches(t.takeUp)}, ${t.radius}" radius. ${t.machine ? 'Too big for a hand bender: this one bends in a machine, and its numbers are placeholders until checked.' : `About ${t.pull.toFixed(0)} lb on the handle; a 90 springs back ${t.springback90.toFixed(0)}°.`}`;
  };
  box.querySelectorAll('[data-set]').forEach((s) => {
    const k = s.dataset.set;
    s.value = k === 'grip' ? (!settings.motion ? 'finger' : settings.hands === undefined ? 'auto' : settings.hands ? 'hands' : 'thumb') : String(settings[k]);
    s.onchange = () => {
      const v = s.value;
      if (k === 'grip') {
        settings.motion = v !== 'finger';
        if (v === 'auto') delete settings.hands; else if (v !== 'finger') settings.hands = v === 'hands';
      } else settings[k] = ['size', 'brand', 'gain'].includes(k) ? Number(v) : v;
      save();
      if (k === 'quality') location.reload();
      if (k === 'size' || k === 'brand') { photo = null; note(); }
      showHome();
    };
  });
  note();
  box.showModal();
}

function showInputs(i, where) {
  const b = lists.bends[i], box = el('#inputs');
  box.innerHTML = `<form method="dialog"><h3 tabindex="-1" autofocus>${b.name}</h3>
    ${b.inputs.map((n, k) => (n.choices
      ? `<label>${n.label}<select data-in="${k}">${n.choices.map((c) => `<option ${c === n.default ? 'selected' : ''} value="${c}">${c}°</option>`).join('')}</select></label>`
      : `<label>${n.label}, inches<input data-in="${k}" type="number" inputmode="decimal" step="any" min="${n.min}" max="${n.max}" value="${n.default}"></label>`)).join('')}
    <p class="hint">In ${lists.sizes[settings.size]} EMT. 3.5 is 3-1/2".</p>
    <p id="inputerror" class="bad" role="alert"></p>
    <div class="row"><button type="button" id="noinputs">Back</button><button type="button" id="start" class="go">${where === 'camera' ? 'Show me the marks' : 'Bend it'}</button></div></form>`;
  const start = () => {
    if (!box.querySelector('form').reportValidity()) return;
    const made = bookJob(b, i, settings.size, settings.brand, [...box.querySelectorAll('[data-in]')].map((x) => Number(x.value)));
    if (made.error) { el('#inputerror').textContent = made.error; return; }
    box.close();
    startJob(made, where);
  };
  el('#noinputs').onclick = () => box.close();
  // The keyboard's own Go key.
  box.querySelector('form').onsubmit = (e) => { e.preventDefault(); start(); };
  el('#start').onclick = start;
  box.showModal();
}

/** Free bend: which pipe, and how long. */
function showFree() {
  const box = el('#inputs'), was = { size: settings.size, length: 120, ...settings.free };
  box.innerHTML = `<form method="dialog"><h3 tabindex="-1" autofocus>Free bend</h3>
    <label>Pipe<select id="freesize">${options(lists.sizes.map((s, i) => [i, `${s} EMT`]))}</select></label>
    <label>Length, inches<input id="freelength" type="number" inputmode="decimal" step="any" min="24" max="120" value="${was.length}"></label>
    <p class="hint">A full stick is 120". Bend it any way you like, as often as you like.</p>
    <div class="row"><button type="button" id="nofree">Back</button><button class="go">Start bending</button></div></form>`;
  el('#freesize').value = String(was.size);
  el('#nofree').onclick = () => box.close();
  box.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    settings.free = { size: Number(el('#freesize').value), length: Number(el('#freelength').value) };
    save();
    box.close();
    startJob(stage.freeJob(settings.free.size, settings.brand, settings.free.length), 'shop');
  };
  box.showModal();
}

function startLevel(level) {
  const made = levelJob(level, settings.brand);
  if (made) startJob(made, 'shop');
}

/**
 * Turns the tilt sensors on. Where the phone will ask the person first, the page says why before it does. The
 * phone only takes the question right after a tap: here that is the tap on the page's own answer.
 */
async function useMotion(title, why, refusable = true) {
  const { motion } = stage;
  if (!phone || motion.live() || motion.blocked()) return;
  if (motion.asks() && !settings.agreed) {
    const yes = await ask(title, `${why} Your phone will ask next: choose <b>Allow</b>. Nothing leaves the phone.`, 'Use motion', refusable ? 'Just use my finger' : 'Not now', () => motion.start());
    if (!yes) { if (refusable) { settings.motion = false; save(); } return; }
    if (!motion.blocked()) { settings.agreed = true; save(); }
    return;
  }
  await motion.start();
}

/** Works a job in the 3D shop, or lays it on the floor with the camera. */
async function startJob(next, where) {
  if (!stage) return;
  sound.wake();
  let camera = false;
  if (where === 'camera') {
    camera = true;
    const known = await navigator.permissions?.query({ name: 'camera' }).then((p) => p.state).catch(() => 'prompt');
    const still = stage.motion.asks() && !settings.agreed;
    if (known !== 'granted' || still) {
      camera = await ask('See the marks on your pipe', `The page needs the camera to show your pipe${still ? ', and motion so the marks stay on it as you move' : ''}. Your phone will ask next: choose <b>Allow</b>. The picture stays on the phone.`, 'Open the camera', 'Just list the marks', () => stage.motion.start());
      if (camera && still && !stage.motion.blocked()) { settings.agreed = true; save(); }
    } else await stage.motion.start();
  } else if (settings.motion) await useMotion('Your phone is the bender handle', (settings.hands ?? next.free) ? 'Hold the phone like the handle and tip it toward you: the pipe bends with it.' : 'Hold your thumb on the pipe and tip the phone toward you: the pipe bends with it.');
  job = next;
  const wait = setTimeout(() => { el('#wait').hidden = false; }, 150);
  try {
    shop ??= new stage.Shop(view, settings.quality, settings.found, (found) => { settings.found = found; save(); });
  } catch {
    clearTimeout(wait);
    el('#wait').hidden = true;
    await ask('No 3D in this browser', `The shop needs WebGL, and this browser does not give it. Update the browser, or turn on <b>graphics acceleration</b> in its settings, and open the page again.`, 'OK', 'Back');
    return;
  }
  size();
  if (where !== 'camera') await shop.ready.catch(() => {});
  clearTimeout(wait);
  el('#wait').hidden = true;
  const tool = core.tool(job.size, job.brand);
  if (where === 'camera') {
    await go('camera');
    running = new stage.JobCamera(shop, tool, job);
    running.ended = () => { size(); loop(); };
    running.open(camera);
  } else {
    await go('shop');
    running = new (job.free ? stage.FreeBend : stage.Lesson)(shop, tool, job, (what) => {
      if (what === 'again' && job.free) showFree();
      else if (what === 'again') startJob(job, 'shop');
      else if (what === 'next') { const i = all.findIndex((l) => l.id === job.id); startLevel(all[(i + 1) % all.length]); } else go(above('shop'));
    });
    window.lesson = running;
  }
  size();
  loop();
}

let last = 0, looping = false;
/** When a hand was last on anything. */
let touched = 0;
for (const k of ['pointerdown', 'pointermove', 'pointerup', 'keydown', 'keyup', 'wheel', 'click']) window.addEventListener(k, () => { touched = performance.now(); }, { capture: true, passive: true });
function loop() {
  if (looping) return;
  looping = true;
  requestAnimationFrame(function step(t) {
    const dt = Math.min(0.12, Math.max(0, t - last) / 1000 || 0.016);
    last = t;
    if (!running || running.xr) { looping = false; return; }
    running.frame(dt);
    running.faceSigns?.();
    // While floor tracking winds down the picture still belongs to it.
    if (!view.hidden && !shop.renderer.xr.isPresenting) shop.show(t - touched < 300 || (running.busy?.() ?? true));
    requestAnimationFrame(step);
  });
}

view.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  try { view.setPointerCapture(e.pointerId); } catch { /* a made-up touch */ }
  running?.down?.(e);
  running?.tap?.(e);
});
view.addEventListener('pointermove', (e) => running?.move?.(e));
for (const k of ['pointerup', 'pointercancel']) view.addEventListener(k, (e) => running?.up?.(e));
view.addEventListener('wheel', (e) => { e.preventDefault(); running?.wheel?.(e); }, { passive: false });
for (const k of ['keydown', 'keyup']) window.addEventListener(k, (e) => {
  const screen = document.body.dataset.screen, on = document.activeElement;
  // A key let go is always heard: nothing may be left pulling.
  if (k === 'keydown' && (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || on?.matches('input, select, textarea'))) return;
  if (k === 'keydown' && e.key === 'Escape' && DEPTH[screen]) { e.preventDefault(); go(above(screen)); return; }
  // Enter on a button picked with Tab presses that one.
  if (screen !== 'shop' || (e.key === 'Enter' && on?.matches('button, summary'))) return;
  if (running?.key?.(e.key, k === 'keydown', e.repeat)) e.preventDefault();
});
// A long press is a hold here, not a menu, a magnifying glass or a pinch.
view.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
for (const s of ['#view', '#shop', '#camera']) el(s).addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());
window.addEventListener('resize', size);
// iPhones say how big the page is a moment after it has turned.
window.addEventListener('orientationchange', () => { for (const t of [100, 400]) setTimeout(size, t); });
// A call, a notification or another app takes the fingers off the glass without saying so.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) running?.letAllGo?.(); else running?.back?.();
});
window.addEventListener('blur', () => running?.letAllGo?.());
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
  sound.wake();
  go(b.dataset.go === 'back' ? above(document.body.dataset.screen) : b.dataset.go);
}));
el('#free').onclick = showFree;
el('#gear').onclick = showSettings;
el('#play').onclick = () => startLevel(nextLevel());
el('#whybutton').onclick = () => {
  const why = el('#why');
  why.hidden = !why.hidden;
  el('#whybutton').setAttribute('aria-expanded', String(!why.hidden));
};

const failed = (e) => {
  el('#play').innerHTML = '<b>Try again</b><span>It did not all come in: check your signal</span>';
  el('#play').disabled = false;
  el('#play').onclick = () => location.reload();
  throw e;
};

(async () => {
  const three = import('./stage.js');
  three.catch(() => {});
  await core.load().catch(failed);
  history.replaceState(null, '');
  lists = core.catalog();
  all = levels();
  if (settings.brand >= lists.brands.length) settings.brand = 0;
  go('home');
  stage = await three.catch(failed);
  showHome();
  document.body.classList.add('ready');
  // The rest is kept for no signal once the page itself is up.
  if ('serviceWorker' in navigator && window.isSecureContext && !window.noKeeping) {
    // A new version that came in last time is used from the next opening on.
    navigator.serviceWorker.register('sw.js').then((r) => r.waiting?.postMessage('now')).catch(() => {});
  }
})();
