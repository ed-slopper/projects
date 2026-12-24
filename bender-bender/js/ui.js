// What every screen shares: finding things on the page, and what is remembered between visits.
export const el = (q) => document.querySelector(q);

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private browsing */ } };

export const settings = {
  size: 0, brand: 0, skill: 'apprentice', motion: true, gain: 1.3, quality: 'auto', ...read('bender.settings', {}),
};
export const save = () => write('bender.settings', settings);

const stars = read('bender.stars', {});
const key = (id) => `${id}:${settings.skill}`;
export const starsFor = (id) => stars[key(id)] ?? 0;
export function saveStars(id, n) {
  if (n > starsFor(id)) { stars[key(id)] = n; write('bender.stars', stars); }
}

let lock = null, awake = false;
async function light() {
  if (!awake || lock || document.hidden) return;
  try {
    lock = await navigator.wakeLock?.request('screen');
    lock?.addEventListener('release', () => { lock = null; });
    if (!awake) lock?.release();
  } catch { /* battery saver says no */ }
}
/** Keeps the screen lit while your hands are on the pipe and not on the glass. */
export function keepAwake(on) {
  awake = on;
  if (on) light(); else lock?.release();
}
document.addEventListener('visibilitychange', light);


/**
 * A question in plain words, before the phone puts its own. `then` runs inside the tap on yes, which is the only
 * moment a phone will show its question.
 */
export function ask(title, text, yes, no, then) {
  const box = el('#ask');
  box.innerHTML = `<form method="dialog"><h3 tabindex="-1" autofocus>${title}</h3><p>${text}</p><button type="button" id="askyes" class="go">${yes}</button><button type="button" id="askno">${no}</button></form>`;
  box.showModal();
  return new Promise((done) => {
    let said = false;
    el('#askyes').onclick = async () => { said = true; const wait = then?.(); await wait; box.close(); done(true); };
    el('#askno').onclick = () => box.close();
    box.onclose = () => { if (!said) done(false); };
  });
}
