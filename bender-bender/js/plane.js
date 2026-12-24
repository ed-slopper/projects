// A flat surface seen in a picture: from the picture to inches on the wall and back.
const RAD = Math.PI / 180;

/** The map that takes four points to four others (3 × 3, row by row). */
export function homography(from, to) {
  const rows = [];
  from.forEach(([x, y], i) => {
    const [u, v] = to[i];
    rows.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  });
  for (let c = 0; c < 8; c++) {
    let p = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(rows[r][c]) > Math.abs(rows[p][c])) p = r;
    if (Math.abs(rows[p][c]) < 1e-9) return null;
    [rows[c], rows[p]] = [rows[p], rows[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = rows[r][c] / rows[c][c];
      for (let k = c; k < 9; k++) rows[r][k] -= f * rows[c][k];
    }
  }
  return [...rows.map((r, i) => r[8] / r[i]), 1];
}

export const through = (h, [x, y]) => {
  const w = h[6] * x + h[7] * y + h[8];
  return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w];
};

/**
 * Four taps in the order top left, top right, bottom right, bottom left, whatever order they came in. Taps already
 * going round clockwise are left alone: the person may have a reason to start at another corner.
 */
export function inOrder(corners) {
  const turns = corners.map((b, i) => {
    const a = corners.at(i - 1), c = corners[(i + 1) % 4];
    return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
  });
  if (turns.every((t) => t > 0)) return corners;
  const [mx, my] = [0, 1].map((k) => corners.reduce((s, p) => s + p[k] / 4, 0));
  const round = [...corners].sort((a, b) => Math.atan2(a[1] - my, a[0] - mx) - Math.atan2(b[1] - my, b[0] - mx));
  const first = round.reduce((best, p, i) => (p[0] + p[1] < round[best][0] + round[best][1] ? i : best), 0);
  return [...round.slice(first), ...round.slice(0, first)];
}

/** Lines that are nearly plumb, level or at a usual bend angle to the last one are made so. */
export function squareUp(points, within = 5) {
  const out = [points[0]];
  let last = null;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1], [bx, by] = points[i];
    const length = Math.hypot(bx - ax, by - ay);
    let a = Math.atan2(by - ay, bx - ax) / RAD;
    const straight = Math.round(a / 90) * 90;
    if (Math.abs(a - straight) <= within) a = straight;
    else if (last !== null) {
      const turn = ((a - last + 540) % 360) - 180;
      const usual = [10, 22.5, 30, 45, 60, 90].find((u) => Math.abs(Math.abs(turn) - u) <= within);
      if (usual) a = last + Math.sign(turn) * usual;
    }
    last = a;
    const p = out.at(-1);
    out.push([p[0] + Math.cos(a * RAD) * length, p[1] + Math.sin(a * RAD) * length]);
  }
  return out;
}

/** Where a planned pipe lies on the surface: a list of [x, y, along], starting at the first point. */
export function lieOnPlane(shape, points) {
  const n = shape.n;
  const o = [n[1], n[2], n[3]], t = [n[4], n[5], n[6]], u = [n[7], n[8], n[9]];
  const dot = (a, i) => a[0] * (n[i] - o[0]) + a[1] * (n[i + 1] - o[1]) + a[2] * (n[i + 2] - o[2]);
  const d = [points[1][0] - points[0][0], points[1][1] - points[0][1]];
  const l = Math.hypot(...d);
  d[0] /= l; d[1] /= l;
  // The bends may lie in the up plane or square to it: use whichever way the pipe goes.
  const s = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]];
  const reach = (a) => { let m = 0; for (let i = 0; i < shape.count; i++) m = Math.max(m, Math.abs(dot(a, i * 10 + 1))); return m; };
  const side = reach(u) >= reach(s) ? u : s;
  const lay = (way) => {
    const out = [];
    for (let i = 0; i < shape.count; i++) {
      const a = dot(t, i * 10 + 1), b = dot(side, i * 10 + 1) * way;
      out.push([points[0][0] + d[0] * a - d[1] * b, points[0][1] + d[1] * a + d[0] * b, n[i * 10]]);
    }
    return out;
  };
  const end = points.at(-1);
  const miss = (path) => Math.hypot(path.at(-1)[0] - end[0], path.at(-1)[1] - end[1]);
  const [a, b] = [lay(1), lay(-1)];
  return miss(a) <= miss(b) ? a : b;
}
