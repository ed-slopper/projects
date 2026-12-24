// The phone as a handle: how far it has been tilted and turned since the screen was touched.
//
// The axes, from the DeviceOrientation spec. The phone's own: x to the right of the screen, y to its top, z out
// of the glass at you. The earth's: x east, y north, z up. The readings turn the phone from lying flat, top to
// the north: alpha about z, then beta about its new x, then gamma about its new y. So beta grows as the top edge
// comes up toward you. Near upright (beta 90) alpha and gamma run wild against each other; only the three put
// together mean anything, so nothing here ever looks at one of them alone. web/test/motion.mjs checks all this.
import { Euler, Quaternion, Vector3 } from '../vendor/three.js';
import { phone } from './device.js';

const RAD = Math.PI / 180;
/** How the phone itself is held, whichever way up its picture is. */
const now = new Quaternion();
const raw = new Quaternion();
const zero = new Quaternion();
const spin = new Quaternion();
const flip = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2);
const Z = new Vector3(0, 0, 1);
const euler = new Euler();
let seen = 0, last = 0, zeroSide = 0, listening = false, refused = false;

/** True where the phone will put a question to the person first (iPhones). */
export const asks = () => phone && typeof globalThis.DeviceOrientationEvent?.requestPermission === 'function' && /iPhone|iPad|Macintosh/.test(navigator.userAgent);
/** Only a phone is a handle: some laptops have the sensors too, and nobody tips a laptop. */
export const possible = () => phone && 'DeviceOrientationEvent' in window && window.isSecureContext;
/** True once the phone has really sent readings (a laptop has the event but never sends one). */
export const live = () => seen > 3;
/** True if the person (or the browser for them) said no to the sensors. */
export const blocked = () => refused;

/**
 * Turns the sensors on. iPhones ask the person, and only right after a tap: nothing may be waited for between
 * the tap and this call.
 */
export async function start() {
  if (!possible()) return false;
  try {
    if (DeviceOrientationEvent.requestPermission) {
      refused = (await DeviceOrientationEvent.requestPermission()) !== 'granted';
      if (refused) return false;
    }
  } catch { refused = true; return false; }
  if (!listening) {
    listening = true;
    window.addEventListener('deviceorientation', hear);
  }
  for (let i = 0; i < 12 && !live(); i++) await new Promise((r) => setTimeout(r, 50));
  return live();
}

export function hear(e) {
  if (e.beta === null || e.gamma === null) return;
  raw.setFromEuler(euler.set(e.beta * RAD, e.gamma * RAD, (e.alpha || 0) * RAD, 'ZXY'));
  // Hands shake: follow, but not every tremble. After a gap (another app, a locked screen) start fresh.
  const t = performance.now();
  if (seen === 0 || t - last > 500) now.copy(raw); else now.slerp(raw, 0.45);
  last = t;
  seen++;
}

/** How far the picture is turned on the glass, degrees: 90 with the phone's top to the left. */
const side = () => globalThis.screen?.orientation?.angle ?? globalThis.orientation ?? 0;
const upright = (angle) => spin.setFromAxisAngle(Z, -angle * RAD);

/** Remembers how the phone is held now. */
export function grab() { zero.copy(now); zeroSide = side(); }

/**
 * Degrees since `grab`: pull (top edge toward you), turn (like a steering wheel, counterclockwise). Which edge
 * is the top is settled at the grab, so the picture flipping over halfway changes nothing.
 */
export function since() {
  const d = zero.clone().invert().multiply(now);
  const s = upright(zeroSide);
  const v = new Vector3(d.x, d.y, d.z).applyQuaternion(s.clone().invert());
  const twist = (part) => {
    const a = 2 * Math.atan2(part, d.w) / RAD;
    return a > 180 ? a - 360 : a < -180 ? a + 360 : a;
  };
  return { pull: twist(v.x), turn: twist(v.z) };
}

/** Which way the phone's back camera looks, for a world with y up. */
export const looking = (out) => out.copy(flip).multiply(now).multiply(upright(side()));

/** How far the top of the picture is up from lying flat: 0 like a tray, 90 upright. */
export function lean() {
  const up = new Vector3(0, 1, 0).applyQuaternion(upright(side())).applyQuaternion(now);
  return Math.asin(Math.max(-1, Math.min(1, up.z))) / RAD;
}

/** The way the phone's long edge points, in earth axes. It is the same edge however the picture is turned. */
export function edge() {
  const w = globalThis.innerWidth ?? 1, h = globalThis.innerHeight ?? 2;
  // A phone stands tall at 0 degrees; some tablets lie wide.
  const tall = (Math.abs(side()) % 180 === 0) === (h >= w);
  return new Vector3(tall ? 0 : 1, tall ? 1 : 0, 0).applyQuaternion(now);
}

/** iPhones cannot buzz from a web page: never let a buzz be the only sign of something. */
export const buzz = (pattern) => navigator.vibrate?.(pattern);
export const buzzes = () => 'vibrate' in navigator;
