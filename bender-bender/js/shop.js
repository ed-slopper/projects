// The shop: the desktop game's own test room, with its baked light, cut down for a phone (web/tools/pack.py).
// Room places are inches from the middle of the floor: +x east, +y up, +z south. The world is metres.
import * as THREE from '../vendor/three.js';
import { phone } from './device.js';

export const IN = 0.0254;

/**
 * How much each kind of phone draws. The room's light is baked, so even `low` has it; what differs is how sharp
 * the picture is, and how much is mirrored.
 */
export const LEVELS = {
  bare: { sides: 10, every: 2, ratio: 0.75, smooth: false, shine: false, shadow: 128, fine: false, dots: 256, rest: 200 },
  low: { sides: 12, every: 2, ratio: 1, smooth: true, shine: false, shadow: 256, fine: false, dots: 512 },
  medium: { sides: 18, every: 1, ratio: 1.5, smooth: true, shine: false, shadow: 384, fine: true, dots: 1024 },
  high: { sides: 28, every: 1, ratio: 2, smooth: true, shine: true, shadow: 512, fine: true, dots: 1024 },
};

const ORDER = ['bare', 'low', 'medium', 'high'];
/** Slower than this from one picture to the next, milliseconds, is too slow. Phones saving battery draw one every 33. */
const SLOW = 40;
/** As coarse as the picture gets, dots to a pixel of the page. The words are not part of it and stay sharp. */
const COARSEST = 0.4;

/**
 * What to start with where nobody has chosen: by the name of the graphics chip, and where it has none to tell, by
 * memory and cores. It is only a guess: `pace` puts it right once the real speed is known.
 */
function guess() {
  let chip = '';
  try {
    const gl = document.createElement('canvas').getContext('webgl2'), more = gl.getExtension('WEBGL_debug_renderer_info');
    chip = String(gl.getParameter(more ? more.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { /* it does not say */ }
  // No graphics chip at all: the processor draws.
  if (/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(chip)) return 'bare';
  const memory = navigator.deviceMemory ?? 4, cores = navigator.hardwareConcurrency ?? 4;
  if (phone) {
    // iPhones never tell: they say 4 cores, whatever they have.
    if (/iPhone|iPad|Mac/.test(navigator.userAgent)) return cores < 4 ? 'low' : 'high';
    return memory <= 3 || cores <= 4 ? 'low' : memory >= 8 ? 'high' : 'medium';
  }
  if (/GMA|HD Graphics|Mali|Adreno|PowerVR|VideoCore/i.test(chip) || memory <= 4 || cores <= 2) return 'low';
  return /NVIDIA|GeForce|Radeon (RX|Pro)|Apple M|Arc/i.test(chip) ? 'high' : 'medium';
}

/** Each surface's own colour (its picture is saved lighter), and how many inches its picture covers. */
const LOOKS = {
  concrete: [[0.666, 0.653, 0.623], [96, 96]], block_wall: [[0.723, 0.713, 0.682], [64, 64]], osb: [[0.83, 0.691, 0.481], [48, 48]],
  lumber: [[0.889, 0.758, 0.57], [16, 64]], drywall: [[0.906, 0.9, 0.875], [96, 96]], galvanized: [[0.74, 0.755, 0.77], [16, 16]],
  primer: [[0.537, 0.253, 0.19], [32, 32]], deck: [[0.6, 0.61, 0.63], [24, 24]], asphalt: [[0.476, 0.467, 0.451], [96, 96]],
  panel: [[0.5, 0.51, 0.53]], white: [[0.88, 0.88, 0.87]], dark: [[0.08, 0.08, 0.08]], lamp: [[1, 1, 0.97]],
};
const PICTURES = ['concrete', 'block_wall', 'osb', 'lumber', 'drywall', 'galvanized', 'primer', 'deck', 'asphalt'];
const srgb = (c) => new THREE.Color().setRGB(...c, THREE.SRGBColorSpace);
export const asset = (name) => new URL(`../assets/${name}`, import.meta.url).href;

async function picture(name) {
  const image = new Image();
  image.src = asset(`${name}.webp`);
  await image.decode();
  return image;
}

/** A picture whose dots are the logarithm of light, as light. `flip`: bottom row first. */
async function light(name, [low, high], flip) {
  const image = await picture(name);
  const c = document.createElement('canvas');
  const [w, h] = [c.width, c.height] = [image.naturalWidth, image.naturalHeight];
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(image, 0, 0);
  const from = g.getImageData(0, 0, w, h).data;
  const step = Array.from({ length: 256 }, (_, i) => THREE.DataUtils.toHalfFloat(i ? 2 ** (low + ((high - low) * i) / 255) : 0));
  const one = THREE.DataUtils.toHalfFloat(1), to = new Uint16Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, o = ((flip ? h - 1 - y : y) * w + x) * 4;
    to[o] = step[from[i]]; to[o + 1] = step[from[i + 1]]; to[o + 2] = step[from[i + 2]]; to[o + 3] = one;
  }
  const t = new THREE.DataTexture(to, w, h, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

/** Takes the all-round light off a surface that has its own baked light, and leaves the mirror. */
function onlyMirror(material) {
  material.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', THREE.ShaderChunk.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance[^;]*;/g, ''));
  };
  return material;
}

/** Which way each face of a box looks, and the two directions across it. */
const FACES = [[0, 1, 2, 1], [0, -1, 2, 1], [1, 1, 0, 2], [1, -1, 0, 2], [2, 1, 0, 1], [2, -1, 0, 1]];

/** One mesh for each surface out of the boxes. */
function shapes(room) {
  const by = new Map(), [W, H] = room.light;
  room.boxes.forEach(([look, [ax, ay, az, sx, sy, sz], faces], n) => {
    const name = room.looks[look], tile = LOOKS[name][1] ?? [32, 32];
    if (!by.has(name)) by.set(name, { pos: [], nor: [], uv: [], lit: [], ind: [] });
    const m = by.get(name), at = [ax, ay, az], half = [sx / 2, sy / 2, sz / 2];
    for (const [f, x, y, w, h] of faces) {
      const [k, sign, a, b] = FACES[f], start = m.pos.length / 3;
      // Wood grain runs the long way, and no two boards show the same piece of the picture.
      const along = name === 'lumber' && half[a] > half[b], slip = name === 'lumber' || name === 'osb' ? n * 7.3 : 0;
      for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const p = [...at];
        p[k] += sign * half[k]; p[a] += s * half[a]; p[b] += t * half[b];
        m.pos.push(...p.map((v) => v * IN));
        m.nor.push(...[0, 1, 2].map((i) => (i === k ? sign : 0)));
        m.uv.push(...(along ? [(p[b] + slip) / tile[0], (p[a] + slip) / tile[1]] : [(p[a] + slip) / tile[0], (p[b] + slip) / tile[1]]));
        m.lit.push((x + ((s + 1) / 2) * w) / W, (y + ((t + 1) / 2) * h) / H);
      }
      // Wound so that it looks out of the box.
      const out = (k === 0 ? -1 : k === 1 ? -1 : 1) * sign > 0;
      m.ind.push(...(out ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).map((i) => start + i));
    }
  });
  return by;
}

/** The dark a thing makes where it nearly touches a surface: the thing seen from the surface, blurred. */
class Shadow {
  constructor(shop, dots) {
    this.shop = shop;
    // How much of the surface it covers, metres: across and along.
    this.size = [1.7, 3.4];
    this.deep = 0.5;
    const target = () => new THREE.WebGLRenderTarget(dots, dots * 2, { depthBuffer: true });
    this.a = target();
    this.b = target();
    this.camera = new THREE.OrthographicCamera(-this.size[0] / 2, this.size[0] / 2, this.size[1] / 2, -this.size[1] / 2, 0, this.deep);
    this.group = new THREE.Group();
    // Red: close enough to touch. Green: anywhere near.
    this.near = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, blending: THREE.NoBlending,
      vertexShader: 'varying float d; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); d = gl_Position.z * 0.5 + 0.5; }',
      fragmentShader: `varying float d; void main() { float h = d * ${this.deep.toFixed(2)}; gl_FragColor = vec4(1.0 - smoothstep(0.0, 0.05, h), pow(1.0 - d, 2.0), 0.0, 1.0); }`,
    });
    this.blur = new THREE.ShaderMaterial({
      uniforms: { from: { value: null }, step: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
      vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D from; uniform vec2 step; varying vec2 at;
        void main() { vec2 sum = vec2(0.0); float all = 0.0;
          for (int i = -12; i <= 12; i++) { float f = float(i), w = exp(-f * f / 60.0); all += w;
            sum += w * vec2(texture2D(from, at + step * f * 0.0012).r, texture2D(from, at + step * f * 0.0055).g); }
          gl_FragColor = vec4(sum / all, 0.0, 1.0); }`,
    });
    this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.blur);
    this.sheet.frustumCulled = false;
    this.plane = new THREE.Mesh(new THREE.PlaneGeometry(...this.size), new THREE.ShaderMaterial({
      uniforms: { dark: { value: this.a.texture } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
      vertexShader: 'varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D dark; varying vec2 at; void main() { vec2 d = texture2D(dark, vec2(1.0 - at.x, at.y)).rg;
        vec2 e = smoothstep(vec2(0.0), vec2(0.06), at) * smoothstep(vec2(0.0), vec2(0.06), 1.0 - at);
        gl_FragColor = vec4(0.05, 0.045, 0.04, (1.0 - (1.0 - 0.7 * min(1.0, d.r * 1.8)) * (1.0 - 0.55 * min(1.0, d.g * 1.6))) * e.x * e.y); }`,
    }));
    this.plane.renderOrder = 1;
    this.group.add(this.plane, this.camera);
    // The camera lies in the surface and looks out of it.
    this.camera.rotation.y = Math.PI;
    this.on([0, 1, 0], [0, 0, 0], [0, 0, 1]);
    this.stale = true;
  }

  /** Lies on a surface facing `out` at `at` (metres), its long way along `along`. */
  on(out, at, along) {
    const z = new THREE.Vector3(...out), y = new THREE.Vector3(...along);
    this.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z));
    this.group.position.set(...at).addScaledVector(z, 0.0015);
    this.stale = true;
  }

  /** Draws it again if anything that makes it has moved. */
  draw(things) {
    if (!this.stale) return;
    this.stale = false;
    const { renderer, scene } = this.shop, was = renderer.getRenderTarget(), back = scene.background, env = scene.environment;
    const hidden = scene.children.filter((c) => c.visible && !things.includes(c) && c !== this.group);
    for (const c of hidden) c.visible = false;
    this.plane.visible = false;
    const flat = [];
    for (const t of things) t.traverse((m) => { if (m.isMesh && m.visible && m.userData.noShadow) { m.visible = false; flat.push(m); } });
    scene.background = null;
    scene.environment = null;
    scene.overrideMaterial = this.near;
    renderer.setRenderTarget(this.a);
    renderer.setClearColor(0, 1);
    renderer.clear();
    renderer.render(scene, this.camera);
    scene.overrideMaterial = null;
    for (const m of [...hidden, ...flat, this.plane]) m.visible = true;
    scene.background = back;
    scene.environment = env;
    for (const [from, to, x, y] of [[this.a, this.b, 1, 0], [this.b, this.a, 0, 0.5]]) {
      this.blur.uniforms.from.value = from.texture;
      this.blur.uniforms.step.value.set(x, y);
      renderer.setRenderTarget(to);
      renderer.render(this.sheet, this.camera);
    }
    renderer.setRenderTarget(was);
    renderer.setClearColor(0, 0);
  }
}

export class Shop {
  /**
   * `level`: one of LEVELS, or 'auto' to find what this machine can do. `found` is what an earlier visit found, and
   * `tell` is called with it when it changes.
   */
  constructor(canvas, level, found, tell) {
    this.auto = !LEVELS[level];
    this.name = this.auto ? (LEVELS[found?.level] ? found.level : guess()) : level;
    this.level = LEVELS[this.name];
    this.tell = tell;
    // A little better than last time: the machine may only have been busy.
    this.scale = this.auto && LEVELS[found?.level] ? Math.min(1, (found.scale || 1) * 1.25) : 1;
    this.gaps = [];
    this.wasAt = new THREE.Matrix4();
    this.wasLens = new THREE.Matrix4();
    this.drawn = -1e9;
    this.stale = true;
    const q = this.level;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: q.smooth, alpha: true, powerPreference: q.shine ? 'high-performance' : 'default' });
    this.sharpness();
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    this.sky = srgb([0.8, 0.87, 0.95]);
    this.scene.background = this.sky;
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.03, 60);
    this.scene.add(this.camera);
    const metal = (o) => new THREE.MeshStandardMaterial(o);
    this.steel = metal({ color: srgb([0.829, 0.84, 0.85]), metalness: 0.95, roughness: 0.33 });
    this.zinc = metal({ color: srgb([0.72, 0.735, 0.75]), metalness: 0.9, roughness: 0.42, vertexColors: true });
    this.bore = metal({ color: 0x2a2c2e, metalness: 0.4, roughness: 0.8, side: THREE.BackSide });
    this.iron = metal({ metalness: 0.35, roughness: 0.55, vertexColors: true });
    this.figure = metal({ roughness: 0.5, vertexColors: true, emissive: new THREE.Color(0.12, 0.12, 0.11) });
    this.handleSteel = metal({ metalness: 0.85, roughness: 0.4, vertexColors: true });
    this.rubber = metal({ roughness: 0.75, vertexColors: true });
    this.cloth = metal({ roughness: 0.85, vertexColors: true });
    this.lit = metal({ color: srgb([1, 0.42, 0.08]), emissive: new THREE.Color(0.9, 0.25, 0.0), roughness: 0.5 });
    this.duct = metal({ color: srgb([0.68, 0.7, 0.72]), metalness: 0.4, roughness: 0.5 });
    this.wood = metal({ color: srgb([0.72, 0.56, 0.37]), roughness: 0.8 });
    this.ink = metal({ color: 0x08080a, roughness: 0.55 });
    this.copper = metal({ color: srgb([0.72, 0.5, 0.38]), metalness: 0.75, roughness: 0.45 });
    this.hot = new THREE.MeshBasicMaterial({ color: 0xffb300, toneMapped: false });
    this.ghost = new THREE.MeshBasicMaterial({ color: 0x2fd673, transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false });
    this.room = new THREE.Group();
    this.scene.add(this.room);
    this.shadow = new Shadow(this, q.shadow);
    this.scene.add(this.shadow.group);
    // On a second surface: a run up a wall also lies on the floor, or on the wall round the corner.
    this.other = new Shadow(this, q.shadow);
    this.other.group.visible = false;
    this.scene.add(this.other.group);
    /** What casts them. */
    this.casts = [];
    this.pictures = [];
    canvas.addEventListener('webglcontextrestored', () => { this.mirror(); this.shadow.stale = this.stale = true; });
    this.ready = this.load();
  }

  /** The light first: with it the room already looks like a room. The pictures follow as they come in. */
  async load() {
    const room = await (await fetch(asset('room.json'))).json();
    const [baked, sky] = await Promise.all([light('light', room.range, false), light('sky', room.range, true)]);
    sky.mapping = THREE.EquirectangularReflectionMapping;
    this.skyLight = sky;
    this.mirror();
    baked.channel = 1;
    this.surfaces = {};
    for (const [name, m] of shapes(room)) {
      const g = new THREE.BufferGeometry();
      for (const [k, list, n] of [['position', m.pos, 3], ['normal', m.nor, 3], ['uv', m.uv, 2], ['uv1', m.lit, 2]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(list), n));
      g.setIndex(m.ind);
      const look = { color: srgb(LOOKS[name][0]), lightMap: baked, lightMapIntensity: Math.PI };
      const shiny = this.level.shine && (name === 'concrete' || name === 'galvanized');
      const material = name === 'lamp' ? new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 4, 3.8) })
        : shiny ? onlyMirror(new THREE.MeshStandardMaterial({ ...look, roughness: name === 'concrete' ? 0.52 : 0.45, metalness: name === 'concrete' ? 0 : 0.35 }))
          : new THREE.MeshBasicMaterial(look);
      this.surfaces[name] = material;
      const mesh = new THREE.Mesh(g, material);
      mesh.matrixAutoUpdate = false;
      this.room.add(mesh);
    }
    this.dress();
  }

  mirror() {
    if (!this.skyLight) return;
    const maker = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = maker.fromEquirectangular(this.skyLight).texture;
    maker.dispose();
  }

  /** Puts the pictures on the surfaces, the floor and the pipe first. */
  async dress() {
    const { shine, dots } = this.level;
    const put = async (name, material, slot, color = true) => {
      try {
        let image = await picture(name);
        if (image.naturalWidth > dots) {
          const c = document.createElement('canvas');
          c.width = c.height = dots;
          c.getContext('2d').drawImage(image, 0, 0, dots, dots);
          image = c;
        }
        const t = new THREE.Texture(image);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.anisotropy = shine ? 8 : 4;
        if (color) t.colorSpace = THREE.SRGBColorSpace;
        t.needsUpdate = true;
        material[slot] = t;
        material.needsUpdate = true;
      } catch { /* it stays plain */ }
    };
    this.steel.normalScale?.set(0.5, 0.5);
    await Promise.all([put('emt', this.steel, 'map'), put('concrete', this.surfaces.concrete, 'map')]);
    if (shine) await Promise.all([put('concrete_n', this.surfaces.concrete, 'normalMap', false), put('emt_n', this.steel, 'normalMap', false)]);
    await Promise.all(PICTURES.slice(1).map((n) => put(n, this.surfaces[n], 'map')));
  }

  /** Only what the camera on the back of the phone sees, and no shop. */
  seeThrough(on) {
    this.room.visible = this.shadow.group.visible = !on;
    this.other.group.visible = false;
    this.scene.background = on ? null : this.sky;
  }

  /** Centers the picture in what the words leave free: pixels covered at each edge. */
  leave(top, bottom, left = 0, right = 0) {
    const { width: w, height: h } = this;
    if (!w) return;
    const x = Math.round((right - left) / 2), y = Math.round((bottom - top) / 2);
    if (x === this.shift?.[0] && y === this.shift?.[1]) return;
    this.shift = [x, y];
    if (x || y) this.camera.setViewOffset(w, h, x, y, w, h); else this.camera.clearViewOffset();
  }

  resize(w, h) {
    this.width = w;
    this.height = h;
    this.shift = null;
    this.stale = true;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Tall screens would otherwise see a thin slice.
    this.camera.fov = w < h ? 58 : 42;
    this.camera.updateProjectionMatrix();
  }

  /** Dots to a pixel of the page. */
  sharpness() {
    const full = Math.min(window.devicePixelRatio || 1, this.level.ratio);
    this.ratio = Math.max(Math.min(COARSEST, full), full * this.scale);
    this.renderer.setPixelRatio(this.ratio);
  }

  /**
   * Draws the picture, if it would come out different: a page that only waits for you should not run the fan. `busy`:
   * things move that this cannot see. What it misses (a surface that has just come in) is up within half a second.
   */
  show(busy) {
    const c = this.camera, now = performance.now();
    c.updateMatrixWorld();
    const same = (a, b) => a.elements.every((v, i) => Math.abs(v - b.elements[i]) < 2e-5);
    if (!busy && !this.stale && !this.shadow.stale && now - this.drawn < 450 && same(c.matrixWorld, this.wasAt) && same(c.projectionMatrix, this.wasLens)) { this.last = null; return; }
    this.wasAt.copy(c.matrixWorld);
    this.wasLens.copy(c.projectionMatrix);
    this.stale = false;
    this.drawn = now;
    this.render();
    if (this.auto && this.last) this.pace(now - this.last);
    this.last = now;
  }

  /** `gap`: milliseconds between two pictures drawn one after the other. Too slow for a while: draw fewer dots. */
  pace(gap) {
    // Longer than any drawing takes: the page was out of sight.
    if (gap > 1500) return;
    this.gaps.push(gap);
    if (this.gaps.length < 10) return;
    const usual = this.gaps.sort((a, b) => a - b)[5];
    this.gaps = [];
    // The first few also bring the surfaces in.
    if (!this.warm) { this.warm = true; return; }
    if (usual < SLOW) return;
    if (this.ratio > COARSEST + 0.01) {
      this.scale *= usual > SLOW * 2 ? 0.6 : 0.8;
      this.sharpness();
      this.resize(this.width, this.height);
      this.tell?.({ level: this.name, scale: this.scale });
    } else {
      // As few dots as it goes: a plainer shop next time, and the shadow need not keep up now.
      this.rest = 300;
      this.tell?.({ level: ORDER[Math.max(0, ORDER.indexOf(this.name) - 1)], scale: this.name === 'bare' ? this.scale : 0.8 });
    }
  }

  render() {
    const now = performance.now(), rest = this.rest ?? this.level.rest ?? 0;
    // On the weakest the shadow comes a moment behind.
    if (this.shadow.group.visible && now - (this.shaded ?? -1e9) >= rest) {
      if (this.shadow.stale) this.shaded = now;
      if (this.other.group.visible) { this.other.stale ||= this.shadow.stale; this.other.draw(this.casts); }
      this.shadow.draw(this.casts);
    }
    this.renderer.render(this.scene, this.camera);
  }
}
