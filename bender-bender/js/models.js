// The pipe, the bender in the hands, and what hangs on the wall, built from the real dimensions. Lengths are inches; the world is metres.
import * as THREE from '../vendor/three.js';
import { benderParts } from './bender.js';
import { at } from './core.js';
import { IN, asset } from './shop.js';
import { Solid } from './solid.js';

export { IN };
export const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

/**
 * The skin of a pipe along a shape. `flats` are the places squashed out of round: {at, ovality, roll}, where
 * roll is the way the bend went. A fold pushes the inside of the bend in and leaves a crease.
 */
export function pipeGeometry(shape, od, q, flats = [], every = q.every) {
  const { n, count } = shape;
  const rows = [];
  for (let i = 0; i < count; i++) {
    const s = n[i * 10];
    const near = flats.some((f) => Math.abs(f.at - s) < od * 2.5);
    if (i % every === 0 || i === count - 1 || near) rows.push(i);
  }
  const sides = q.sides, r = od / 2;
  const pos = new Float32Array(rows.length * (sides + 1) * 3), uv = new Float32Array(rows.length * (sides + 1) * 2);
  const round = Math.max(1, Math.round((Math.PI * od) / 2)) / sides;
  let o = 0, w2 = 0;
  for (const i of rows) {
    const k = i * 10, s = n[k];
    const [px, py, pz, tx, ty, tz, ux, uy, uz] = n.subarray(k + 1, k + 10);
    // Side = tangent × up.
    const sx = ty * uz - tz * uy, sy = tz * ux - tx * uz, sz = tx * uy - ty * ux;
    let flat = 0, dent = 0, toward = 0;
    for (const f of flats) {
      const d = (s - f.at) / od;
      const near = f.ovality * Math.exp(-d * d * 0.9);
      if (near > flat) {
        flat = near;
        toward = f.roll * Math.PI / 180;
        dent = Math.max(0, f.ovality - 0.08) * 1.5 * Math.exp(-d * d * 9);
      }
    }
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      // In the plane of the bend, and across it.
      let inward = Math.cos(a) * r * (1 - flat);
      const across = Math.sin(a) * r * (1 + flat);
      if (inward > 0) inward -= Math.cos(a) * r * Math.min(1.2, dent * 2);
      // The bend goes `toward`: up turned by the roll about the tangent.
      const c = Math.cos(toward), w = Math.sin(toward);
      const up = inward * c - across * w, side = inward * w + across * c;
      // The skin's picture is 4" round and 16" along; it has to meet itself at the seam.
      uv[w2++] = j * round * 0.5; uv[w2++] = s / 16;
      pos[o++] = (px + ux * up + sx * side) * IN;
      pos[o++] = (py + uy * up + sy * side) * IN;
      pos[o++] = (pz + uz * up + sz * side) * IN;
    }
  }
  const index = [];
  const ring = sides + 1;
  for (let i = 0; i + 1 < rows.length; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i * ring + j, b = a + ring;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  // The seam: both edges get the same normal, so no line shows down the pipe.
  const nor = g.attributes.normal;
  for (let i = 0; i < rows.length; i++) {
    const a = i * ring, b = a + sides;
    const m = new THREE.Vector3(nor.getX(a) + nor.getX(b), nor.getY(a) + nor.getY(b), nor.getZ(a) + nor.getZ(b)).normalize();
    nor.setXYZ(a, m.x, m.y, m.z);
    nor.setXYZ(b, m.x, m.y, m.z);
  }
  return g;
}

/** The two cut ends: the thickness of the wall, and the dark inside. */
export function pipeEnds(shop, tool) {
  const g = new THREE.Group(), r = tool.od / 2, hole = r - tool.wall;
  for (const [end, way] of [[0, -1], [1, 1]]) {
    const e = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.RingGeometry(hole * IN, r * IN, 28).rotateX(-Math.PI / 2 * way), shop.steel);
    const bore = new THREE.Mesh(new THREE.CylinderGeometry(hole * IN, hole * IN, 3 * IN, 20, 1, true).translate(0, -1.5 * way * IN, 0), shop.bore);
    const plug = new THREE.Mesh(new THREE.CircleGeometry(hole * IN, 20).rotateX(-Math.PI / 2 * way).translate(0, -2.9 * way * IN, 0), shop.ink);
    e.add(rim, bore, plug);
    e.userData.end = end;
    g.add(e);
  }
  return g;
}

/** The maker's print down the side of a stick. `row`: 1/2", 3/4" or 1". */
export function printGeometry(shape, od, row) {
  const { n, count } = shape, r = od / 2 + 0.003, half = 0.1875 / r, pos = [], nor = [], uv = [], ind = [];
  for (let i = 0; i < count; i++) {
    const k = i * 10, [px, py, pz, tx, ty, tz, ux, uy, uz] = n.subarray(k + 1, k + 10);
    const s = [ty * uz - tz * uy, tz * ux - tx * uz, tx * uy - ty * ux];
    for (let j = 0; j <= 4; j++) {
      const a = 0.9 + half * (1 - j / 2), c = Math.cos(a), w = Math.sin(a);
      const out = [ux * c + s[0] * w, uy * c + s[1] * w, uz * c + s[2] * w];
      pos.push((px + out[0] * r) * IN, (py + out[1] * r) * IN, (pz + out[2] * r) * IN);
      nor.push(...out);
      uv.push(n[k] / 24, 1 - (row + 1 - j / 4) / 3);
    }
    if (i) for (let j = 0; j < 4; j++) { const b = i * 5 + j, a = b - 5; ind.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const g = new THREE.BufferGeometry();
  for (const [name, list, size] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2]]) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(list), size));
  g.setIndex(ind);
  return g;
}

let print = null;
/** The ink of the print, once it is in. */
export function printInk() {
  if (!print) {
    print = new THREE.MeshStandardMaterial({ transparent: true, opacity: 0, roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 });
    const image = new Image();
    image.onload = () => {
      const t = new THREE.Texture(image);
      t.wrapS = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      t.needsUpdate = true;
      Object.assign(print, { map: t, opacity: 0.85, needsUpdate: true });
    };
    image.src = asset('print.webp');
  }
  return print;
}

/** A sharpie ring round the pipe. */
export function markRing(shop, od, color = shop.ink) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24, 1, true), color);
  m.scale.set((od / 2 + 0.006) * IN, 0.1 * IN, (od / 2 + 0.006) * IN);
  return m;
}

export function placeOn(mesh, shape, along) {
  const f = at(shape, along);
  mesh.position.copy(v3(f.position)).multiplyScalar(IN);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v3(f.tangent));
}

const models = {};
/** A model made in Blender for the desktop game, packed small. Inches. */
export function model(name) {
  models[name] ??= (async () => {
    const raw = await (await fetch(asset(`${name}.bin`))).arrayBuffer();
    const [n, corners] = new Uint32Array(raw, 0, 2), big = new Float32Array(raw, 8, 1)[0];
    const place = new Int16Array(raw, 12, n * 3), index = new Uint16Array(raw, 12 + n * 6, corners);
    const normal = new Int8Array(raw, 12 + n * 6 + corners * 2, n * 3), colour = new Uint8Array(raw, 12 + n * 9 + corners * 2, n * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(place, (v) => (v / 32767) * big), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(normal, (v) => v / 127), 3));
    g.setAttribute('color', new THREE.BufferAttribute(Float32Array.from(colour, (v) => (v / 255) ** 2), 3));
    g.setIndex(new THREE.BufferAttribute(index.slice(), 1));
    return g;
  })();
  return models[name];
}

/**
 * The bender, with a boot on its step and a glove on its handle when it is worked. Its own axes: see bender.js.
 * Inches, scaled to metres.
 */
export function benderModel(shop, tool) {
  const g = new THREE.Group(), parts = benderParts(tool, shop.level.fine);
  g.scale.setScalar(IN);
  const put = (geometry, material) => { const m = new THREE.Mesh(geometry, material); g.add(m); return m; };
  put(parts.head, shop.iron);
  put(parts.figures, shop.figure);
  put(parts.handle, shop.handleSteel);
  put(parts.grip, shop.rubber);
  const lit = Object.fromEntries(Object.entries(parts.chosen).map(([k, geometry]) => { const m = put(geometry, shop.lit); m.visible = false; m.userData.noShadow = true; return [k, m]; }));
  // The line to put the sharpie mark on: straight down from the mark in use, over the pipe.
  const line = put(new THREE.BoxGeometry(0.06, 0.05, tool.od + 0.72), shop.hot);
  line.userData.noShadow = true;
  const sides = [1, -1].map((s) => { const m = put(new THREE.BoxGeometry(0.06, tool.od * 0.9, 0.05), shop.hot); m.position.z = s * (tool.od / 2 + 0.33); m.userData.noShadow = true; return m; });
  const boot = put(new THREE.BufferGeometry(), shop.cloth), hand = put(new THREE.BufferGeometry(), shop.cloth);
  boot.visible = hand.visible = false;
  model('boot').then((b) => { boot.geometry = tucked(b); }).catch(() => {});
  model('fist').then((f) => { hand.geometry = f; }).catch(() => {});
  // On the far side of the handle, so it never covers the degree marks.
  // It rides the step down, and the ankle gives as the shoe rolls.
  const spin = new THREE.Vector3(0, 0, 1), upright = new THREE.Vector3(0, 1, 0), side = 1;
  boot.userData.ride = (angle) => {
    const give = Math.max(0, angle - 20) * 0.75 * (Math.PI / 180);
    boot.quaternion.setFromAxisAngle(spin, give).multiply(new THREE.Quaternion().setFromAxisAngle(upright, Math.PI / 2 - side * 0.3));
    boot.position.set(parts.step[0], parts.step[1], side * 1.9).add(new THREE.Vector3(0, 0, 2.6).applyQuaternion(boot.quaternion));
  };
  boot.userData.ride(0);
  // Round the bar: the model's own bar lies along x with the arm toward +z.
  hand.position.set(0, parts.hold, 0);
  g.userData = {
    use(kind) {
      for (const k in lit) lit[k].visible = k === kind;
      line.position.set(tool[kind], -tool.od / 2 - 0.02, 0);
      for (const m of sides) m.position.x = tool[kind];
    },
    guide(on) { line.visible = on; for (const m of sides) m.visible = on; if (!on) for (const k in lit) lit[k].visible = false; },
    boot, hand,
    /** Turns the glove so its arm comes from `from` (in the bender's axes). */
    reach(from) {
      const x = new THREE.Vector3(0, -1, 0), z = from.clone().sub(hand.position);
      z.addScaledVector(x, -z.dot(x)).normalize();
      hand.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, z.clone().cross(x), z));
    },
  };
  return g;
}

/** The trouser leg (the only blue on the boot) tucked away, and the boot cut at its collar: a whole leg stands in the way. */
function tucked(boot) {
  const g = boot.clone(), p = g.attributes.position, c = g.attributes.color;
  for (let i = 0; i < p.count; i++) {
    if (c.getZ(i) > c.getX(i) * 1.3 && p.getY(i) > 4) p.setXYZ(i, 0, 2.4, 2);
    else if (p.getY(i) > 7.6) p.setY(i, 7.6);
  }
  return g;
}

/** A strap over a pipe: x along the pipe, y out from the wall, z toward the tab, the pipe's middle at the origin. */
export function strapGeometry(radius) {
  const b = new Solid(), thick = 0.07, r = radius + 0.01 + thick / 2, wall = -radius + thick / 2, tab = radius + 1.15, half = 0.375;
  const zinc = [1, 1, 1], dark = [0.4, 0.4, 0.4];
  const path = [[tab, wall], [r + 0.12, wall], [r + 0.02, wall + 0.09]];
  for (let i = 0; i <= 14; i++) path.push([r * Math.cos((Math.PI * i) / 14), r * Math.sin((Math.PI * i) / 14)]);
  path.push([-r - 0.02, wall + 0.09], [-r, wall - thick / 2]);
  let last = null;
  path.forEach((p, i) => {
    const a = path[Math.max(0, i - 1)], z = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(z[0] - a[0], z[1] - a[1]);
    const n = [(z[1] - a[1]) / l, -(z[0] - a[0]) / l], rib = p[1] > wall + 0.3 ? 0.05 : 0;
    const now = [[-half, 0, -1, 0], [-half + 0.03, thick / 2, -0.4, 1], [-0.06, thick / 2 + rib, 0, 1], [0.06, thick / 2 + rib, 0, 1], [half - 0.03, thick / 2, 0.4, 1], [half, 0, 1, 0]]
      .map(([x, out, nx, ny]) => b.vertex([x, p[1] + n[1] * out, p[0] + n[0] * out], [nx, n[1] * ny, n[0] * ny], [0, 0], zinc));
    if (last) for (let k = 1; k < now.length; k++) b.quad([last[k - 1], last[k], now[k], now[k - 1]]);
    last = now;
  });
  b.turned([0, wall + thick / 2, radius + 0.68], [0, 1, 0], 14, [[0, 0.25, dark], [0.07, 0.2, dark], [0.11, 0.1, dark], [0.115, 0, dark]]);
  return b.geometry();
}

/** A set-screw connector: x out of the box along the pipe, from the box's face at 0. */
export function connectorGeometry(od) {
  const b = new Solid(), r = od / 2, z = [0.8, 0.8, 0.8], d = [0.35, 0.35, 0.35];
  b.turned([0, 0, 0], [1, 0, 0], 24, [[0, r + 0.28, z], [0.12, r + 0.28, z], [0.14, r + 0.13, z], [0.95, r + 0.13, z], [1.02, r + 0.09, d], [1.02, r, d]]);
  b.turned([0.55, r + 0.1, 0], [0, 1, 0], 12, [[0, 0.17, d], [0.16, 0.17, z], [0.18, 0.12, z], [0.18, 0, d]]);
  return b.geometry();
}

/** Words on a small board, `size` tall. */
export function label(text, color = '#111', back = '#ffd84a', size = 1) {
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  const font = '700 64px system-ui, sans-serif';
  g.font = font;
  c.width = Math.ceil(g.measureText(text).width) + 36;
  c.height = 88;
  g.font = font;
  if (back) {
    g.fillStyle = back;
    g.beginPath(); g.roundRect(0, 0, c.width, c.height, 18); g.fill();
  }
  g.fillStyle = color;
  g.textBaseline = 'middle';
  g.fillText(text, 18, 47);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry((c.width / c.height) * size, size),
    new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
  m.userData.own = m.userData.noShadow = true;
  return m;
}

/** Frees what a group made on the graphics card (not the shop's shared materials). */
export function dispose(o) {
  o?.traverse((m) => { m.geometry?.dispose(); if (m.userData.own) { m.material.map?.dispose(); m.material.dispose(); } });
  o?.removeFromParent();
}
