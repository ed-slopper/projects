// A real tape measure to read: feet in red, sixteenths, a stud diamond every 16". Drag it to slide.
export class Tape {
  constructor(canvas, length, moved) {
    Object.assign(this, { canvas, length, moved, v: 0 });
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    this.ratio = ratio;
    this.w = width;
    this.h = height;
    /** Pixels an inch: wide enough to read a sixteenth. */
    this.scale = 112;
    let last = null, stuck = 0;
    canvas.addEventListener('pointerdown', (e) => { try { canvas.setPointerCapture(e.pointerId); } catch { /* a made-up touch */ } last = e.clientX; });
    canvas.addEventListener('pointermove', (e) => {
      if (last === null) return;
      const dx = e.clientX - last;
      last = e.clientX;
      // A quick flick covers feet, a slow drag moves the thickness of a line.
      stuck -= (dx / this.scale) * (Math.abs(dx) > 12 ? 4 : 1);
      // Held at its goal until the finger means it.
      if (this.v === this.goal && Math.abs(stuck) < 0.2) return;
      const to = this.v + stuck;
      stuck = 0;
      this.moved(to);
    });
    for (const k of ['pointerup', 'pointercancel']) canvas.addEventListener(k, () => { last = null; });
  }

  show(v, goal) {
    this.v = v;
    this.goal = goal;
    const g = this.canvas.getContext('2d');
    const { w, h, scale } = this;
    g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    const shade = g.createLinearGradient(0, 0, 0, h);
    shade.addColorStop(0, '#e9b90c');
    shade.addColorStop(0.45, '#ffdd3c');
    shade.addColorStop(1, '#d9a406');
    g.fillStyle = shade;
    g.fillRect(0, 0, w, h);
    const x = (i) => w / 2 + (i - v) * scale;
    const from = Math.max(0, Math.floor(v - w / 2 / scale)), to = Math.min(this.length, v + w / 2 / scale + 1);
    if (goal !== null) {
      g.fillStyle = 'rgba(20,160,80,0.45)';
      g.fillRect(x(goal) - 5, 0, 10, h);
    }
    g.textAlign = 'center';
    for (let i = from * 16; i <= to * 16; i++) {
      const inch = i / 16;
      const tall = i % 16 === 0 ? 0.62 : i % 8 === 0 ? 0.45 : i % 4 === 0 ? 0.34 : i % 2 === 0 ? 0.25 : 0.17;
      g.fillStyle = '#17130a';
      g.fillRect(x(inch) - (i % 16 ? 0.6 : 1), 0, i % 16 ? 1.3 : 2, h * tall);
      if (i % 16 === 0 && inch > 0) {
        const foot = inch % 12 === 0;
        g.fillStyle = foot ? '#c1121f' : '#17130a';
        g.font = `800 ${h * 0.34}px system-ui, sans-serif`;
        g.fillText(inch, x(inch) - (inch > 9 ? 20 : 14), h * 0.93);
        if (foot) { g.font = `700 ${h * 0.17}px system-ui, sans-serif`; g.fillText(`${inch / 12}F`, x(inch) + 18, h * 0.93); }
        if (inch % 16 === 0) { g.save(); g.translate(x(inch) + 7, h * 0.72); g.rotate(Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore(); }
      }
    }
    // Which way to go while the place is out of sight.
    if (goal !== null && Math.abs(goal - v) * scale > w / 2) {
      const way = Math.sign(goal - v), a = way > 0 ? w - 16 : 16;
      g.fillStyle = '#0b7a3e';
      g.beginPath(); g.moveTo(a + way * 10, h / 2); g.lineTo(a - way * 10, h / 2 - 16); g.lineTo(a - way * 10, h / 2 + 16); g.fill();
    }
    // Where the sharpie goes.
    g.fillStyle = '#000';
    g.beginPath(); g.moveTo(w / 2 - 9, h); g.lineTo(w / 2 + 9, h); g.lineTo(w / 2, h - 15); g.fill();
    g.fillRect(w / 2 - 0.75, 0, 1.5, h);
  }
}
