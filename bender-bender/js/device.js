// What the page is running on. A phone is a bender handle, a camera and an angle gauge; a computer is a mouse and keys.
// Nothing here touches the page, so tests can load it without one.
const nav = globalThis.navigator ?? {}, agent = nav.userAgent ?? '';
const says = (q) => globalThis.matchMedia?.(q).matches ?? false;

/**
 * True on a phone or a tablet. iPads, and phones asked for the "desktop site", call themselves computers: a screen for
 * fingers and no mouse gives them away. A laptop with a touch screen has a mouse as well, so it stays a computer.
 */
export const phone = nav.userAgentData?.mobile === true || /Android|iPhone|iPad|iPod/.test(agent)
  || (/Macintosh/.test(agent) && nav.maxTouchPoints > 1) || (says('(pointer: coarse)') && !says('(any-pointer: fine)'));
