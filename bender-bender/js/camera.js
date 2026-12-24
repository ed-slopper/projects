// The camera on the real pipe: tap the pipe's end and another place on it, and the marks and the bender's place
// are drawn where they go. And the phone laid on the pipe as an angle gauge.
//
// Phones that can track the floor (Android Chrome with ARCore) use that. The rest know which way the phone
// looks but not where it is, so you stand still and tell it how high you hold it.
import * as THREE from '../vendor/three.js';
import * as core from './core.js';
import * as motion from './motion.js';
import * as sound from './sound.js';
import { giveOrTake, markDoubt } from './sight.js';
import { IN, dispose, label, markRing, pipeGeometry, v3 } from './models.js';
import { el, save, settings } from './ui.js';

/** Half of what a phone's main camera sees down the long side of its picture. About 26 mm on most; not all. */
const HALF_LONG = Math.tan(33 * Math.PI / 180);

/** The up-and-down angle of the view, degrees, for a camera picture `vw` by `vh` made to fill a screen `w` by `h`. */
export function fieldOfView(w, h, vw, vh) {
  if (!(vw > 0 && vh > 0)) [vw, vh] = w < h ? [9, 16] : [16, 9];
  // Filling the screen cuts off the top and bottom, or the sides, but not both.
  const shown = Math.min(1, (h / w) / (vh / vw));
  return 2 * Math.atan(HALF_LONG * (vh / Math.max(vw, vh)) * shown) * 180 / Math.PI;
}

export class JobCamera {
  constructor(shop, tool, job) {
    Object.assign(this, { shop, tool, job });
    this.group = new THREE.Group();
    shop.scene.add(this.group);
    this.spots = [];
    this.height = Number(settings.height ?? 58);
    this.ray = new THREE.Raycaster();
    this.floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.dots = new THREE.Group();
    shop.scene.add(this.dots);
    this.panel = el('#camerapanel');
    this.finished = false;
    shop.seeThrough(true);
  }

  /** `camera`: false if the person would rather not: then the marks are listed. */
  async open(camera = this.wanted ?? true) {
    this.wanted = camera;
    const video = el('#video');
    // Buttons over the floor view are not taps on the floor.
    this.guard ??= (e) => e.preventDefault();
    for (const q of ['#camerapanel', '#camera header']) el(q).addEventListener('beforexrselect', this.guard);
    const error = async () => {
      if (!navigator.mediaDevices?.getUserMedia) return 'This browser gives no camera here. It needs an https address.';
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 } }, audio: false });
        // Left, or the floor tracking took over, while the person was answering.
        if (this.closed || this.xr || this.stream) { stream.getTracks().forEach((t) => t.stop()); return null; }
        this.stream = stream;
        video.srcObject = stream;
        await video.play();
      } catch (e) { return e.name === 'NotAllowedError' ? 'The camera is blocked for this page. Allow it in the browser\'s settings for this site, then come back here.' : e.name === 'NotReadableError' ? 'Another app is using the camera. Close it and come back here.' : e.name === 'AbortError' ? null : 'No camera answered.'; }
      return null;
    };
    this.trouble = camera ? await error() : 'Measure these from the end, with the arrow on each.';
    this.canTrack ??= camera && !!(await navigator.xr?.isSessionSupported?.('immersive-ar').catch(() => false));
    if (!this.closed) this.show();
  }

  show() {
    const marks = this.marks(), n = this.spots.length, { sized } = this;
    const [say, tone] = this.trouble ? [this.trouble, this.wanted ? 'bad' : '']
      : n === 0 ? ['Tap the end of the pipe you measure from.', '']
        : n === 1 ? [this.xr || this.cannotSee ? 'Tap the pipe as far along as you can see.' : 'Now tap the other end of the pipe.', '']
          : ['Mark at the red rings. Check with a tape.', ''];
    el('#stage').textContent = say;
    el('#stage').className = tone;
    const off = n === 2 && !this.xr ? this.sure() : null;
    const still = !this.xr && !this.trouble && !motion.live() ? '<p class="hint">The marks cannot follow the phone without its motion sensor: hold it still.</p>' : '';
    const list = n === 2 || this.trouble ? `<ul class="list">${marks.map((m, i) => `<li><b>${core.inches(m.at)}</b>${off ? ` <small>± ${core.inches(giveOrTake(off[i]))}</small>` : ''}</li>`).join('')}</ul>` : '';
    this.panel.innerHTML = `${n === 0 && !this.trouble ? `<p class="hint">Lay the ${core.inches(this.job.length).replace('-', '\u2011')} pipe on the floor and stand back until you can see both ends.</p>` : ''}${list}
      ${n === 1 && !this.xr && !this.cannotSee ? '<button id="cannot">I cannot see the other end</button>' : ''}
      ${n === 2 && !this.xr && !sized ? `<label class="slide">How high you hold the phone: <output>${this.height}"</output><input id="height" type="range" min="24" max="78" value="${this.height}"></label>` : ''}${still}
      <div class="row">${n ? '<button id="redo">Start over</button>' : ''}${n === 2 ? `<button id="bent">${this.finished ? 'Show marks' : 'Show it bent'}</button>` : ''}
      ${this.canTrack && !this.xr && n === 0 ? '<button id="track">Walk along it instead</button>' : ''}</div>`;
    this.panel.hidden = !this.panel.textContent.trim();
    el('#redo')?.addEventListener('click', () => { this.spots = []; this.taps = []; this.height = Number(settings.height ?? 58); this.sized = this.cannotSee = this.finished = false; this.lay(); this.show(); });
    el('#cannot')?.addEventListener('click', () => { this.cannotSee = true; this.show(); });
    el('#bent')?.addEventListener('click', () => { this.finished = !this.finished; this.lay(); this.show(); });
    el('#track')?.addEventListener('click', () => this.track());
    el('#height')?.addEventListener('input', (e) => {
      e.target.previousElementSibling.textContent = `${e.target.value}"`;
      this.stand(Number(e.target.value));
    });
    el('#height')?.addEventListener('change', () => { save(); this.show(); });
  }

  /** The way the phone looks now, as plain numbers for sight.js. */
  look() {
    const c = this.shop.camera, m = c.matrixWorld.elements;
    return { turn: [0, 1, 2].map((r) => [m[r], m[4 + r], m[8 + r]]), tan: Math.tan((c.fov * Math.PI) / 360), aspect: c.aspect, height: this.height };
  }

  marks() { return this.job.lines.filter((l) => l.kind === 'mark').sort((a, b) => a.at - b.at); }

  /** How far off each mark may be, inches. */
  sure() {
    this.aim();
    const marks = this.marks().map((l) => l.at);
    const seen = this.spots.map((s) => { const p = s.clone().project(this.shop.camera); return [p.x, p.y]; });
    return markDoubt(this.look(), seen, marks, { sized: this.sized ? this.job.length : 0 });
  }

  /** The phone is this high, inches: everything tapped moves to suit. */
  stand(height, keep = true) {
    this.height = height;
    if (keep) settings.height = height;
    this.spots = this.taps?.map((d) => this.meet(d)).filter(Boolean) ?? [];
    this.lay();
  }

  /** The two taps are the two ends of a pipe of known length: that gives how high the phone is. */
  scale() {
    const [a, b] = this.taps.map((d) => { const u = d.clone().multiplyScalar(-1 / d.y); return u; });
    const height = this.job.length / a.distanceTo(b);
    if (!(height > 20 && height < 100)) return false;
    this.sized = true;
    this.stand(height, false);
    return true;
  }

  /** Where a direction from the phone meets the floor. */
  meet(direction) {
    this.ray.ray.origin.set(0, this.height * IN, 0);
    this.ray.ray.direction.copy(direction);
    return this.ray.ray.intersectPlane(this.floor, new THREE.Vector3());
  }

  tap(e) {
    if (this.xr) return;
    if (this.spots.length >= 2) return;
    const { innerWidth: w, innerHeight: h } = window;
    this.aim();
    this.ray.setFromCamera(new THREE.Vector2((e.clientX / w) * 2 - 1, 1 - (e.clientY / h) * 2), this.shop.camera);
    const d = this.ray.ray.direction.clone();
    const spot = this.meet(d);
    if (!spot || spot.length() > 12) return;
    if (!this.spots.length) this.taps = [];
    this.taps.push(d);
    if (this.taps.length === 2 && !this.cannotSee && !this.scale()) {
      this.taps = [];
      this.spots = [];
      this.lay();
      this.show();
      el('#stage').textContent = `Those are not ${core.inches(this.job.length)} apart. Tap one end of the pipe again, then the other.`;
      el('#stage').className = 'bad';
      return;
    }
    if (this.sized) this.spots.length = 1;
    this.put(this.meet(d));
  }

  put(spot) {
    if (this.spots.length < 2) this.spots.push(spot);
    motion.buzz(15);
    this.lay();
    this.show();
  }

  lay() {
    for (const g of [this.group, this.dots]) {
      g.traverse((m) => { m.geometry?.dispose(); m.material?.map?.dispose(); });
      g.clear();
    }
    for (const s of this.spots) {
      const m = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.028, 24), new THREE.MeshBasicMaterial({ color: 0x35d07f, side: THREE.DoubleSide, depthTest: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.copy(s);
      this.dots.add(m);
    }
    if (this.spots.length < 2) return;
    const [a, b] = this.spots;
    const along = b.clone().sub(a).setY(0).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    this.group.matrixAutoUpdate = false;
    const od = this.tool.od;
    const shape = core.shape(this.job.size, this.job.length, this.finished ? this.job.target : []);
    if (!shape) return;
    const f = core.at(shape, 0);
    const local = new THREE.Matrix4().makeBasis(v3(f.tangent), v3(f.up), v3(f.tangent).cross(v3(f.up)));
    const world = new THREE.Matrix4().makeBasis(along, up, along.clone().cross(up));
    // Taps on the pipe are at the pipe's height already. Floor tracking gives the floor under it.
    world.setPosition(a.x, a.y + (this.xr ? (od / 2) * IN : 0), a.z);
    this.group.matrix.copy(world).multiply(local.transpose());
    const skin = new THREE.Mesh(pipeGeometry(shape, od, this.shop.level), this.finished ? this.shop.steel : this.shop.ghost);
    this.group.add(skin);
    const red = new THREE.MeshBasicMaterial({ color: 0xff2d20, toneMapped: false, depthTest: false });
    const lines = this.job.lines;
    let bend = 0;
    lines.forEach((l, i) => {
      if (l.kind !== 'mark') return;
      const p = core.at(shape, l.at);
      const ring = markRing(this.shop, od * 1.5, red);
      ring.scale.set(1.4 * IN, 0.5 * IN, 1.4 * IN);
      ring.position.copy(v3(p.position)).multiplyScalar(IN);
      ring.quaternion.setFromUnitVectors(up, v3(p.tangent));
      this.group.add(ring);
      const set = lines.find((s) => s.kind === 'set' && Math.abs(s.at - l.at) < 0.01);
      const to = set ? lines[lines.indexOf(set) + 1] : null;
      const sign = label(`${core.inches(l.at)}${set ? `  ${set.mark}` : ''}${to?.angle ? `  ${Math.round(to.angle * 10) / 10}°` : ''}`, '#111', '#ffd84a', 0.075);
      sign.position.copy(ring.position).add(v3(p.up).multiplyScalar(0.12 + 0.27 * (bend++ % 3)));
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.006, 1, 0.006), red);
      post.position.copy(ring.position).lerp(sign.position, 0.5);
      post.quaternion.setFromUnitVectors(up, v3(p.up));
      post.scale.y = sign.position.distanceTo(ring.position);
      this.group.add(post);
      sign.renderOrder = 2;
      sign.userData.sign = true;
      sign.material.depthTest = false;
      this.group.add(sign);
    });
    this.group.matrixWorldNeedsUpdate = true;
  }

  aim() {
    const c = this.shop.camera;
    c.position.set(0, this.height * IN, 0);
    if (motion.live()) motion.looking(c.quaternion);
    else c.rotation.set(-0.75, 0, 0);
    const video = el('#video');
    const long = fieldOfView(c.aspect, 1, video.videoWidth, video.videoHeight);
    if (Math.abs(c.fov - long) > 0.01) { c.fov = long; c.updateProjectionMatrix(); }
    c.updateMatrixWorld();
  }

  frame() {
    if (!this.xr) this.aim();
    const q = this.shop.camera.getWorldQuaternion(new THREE.Quaternion());
    const turn = new THREE.Quaternion().setFromRotationMatrix(this.group.matrix).invert();
    this.group.children.forEach((m) => { if (m.userData.sign) m.quaternion.copy(turn).multiply(q); });
  }

  /** The phone follows the floor itself: walk along the pipe and the marks stay put. */
  async track() {
    const { renderer, scene, camera } = this.shop;
    if (this.asking || this.xr) return;
    this.asking = true;
    let started = null;
    // Only one thing at a time can have the camera.
    this.stop();
    try {
      const session = await navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['hit-test'], optionalFeatures: ['dom-overlay'], domOverlay: { root: el('#camera') } });
      started = session;
      if (this.closed) throw new Error('left');
      this.xr = session;
      this.spots = [];
      this.lay();
      renderer.xr.enabled = true;
      renderer.xr.setReferenceSpaceType('local');
      await renderer.xr.setSession(session);
      const view = await session.requestReferenceSpace('viewer');
      const hits = await session.requestHitTestSource({ space: view });
      const aim = new THREE.Mesh(new THREE.RingGeometry(0.025, 0.032, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffb300 }));
      aim.visible = false;
      scene.add(aim);
      session.addEventListener('select', () => { if (aim.visible && this.spots.length < 2) this.put(aim.position.clone()); });
      session.addEventListener('end', () => {
        hits.cancel?.();
        dispose(aim);
        aim.material.dispose();
        renderer.xr.enabled = false;
        this.xr = null;
        this.spots = [];
        renderer.setAnimationLoop(null);
        this.ended?.();
        if (!this.closed) { this.lay(); this.open(); }
      });
      renderer.setAnimationLoop((_, frame) => {
        const pose = frame?.getHitTestResults(hits)[0]?.getPose(renderer.xr.getReferenceSpace());
        aim.visible = !!pose && this.spots.length < 2;
        if (pose) aim.position.copy(pose.transform.position);
        this.frame();
        renderer.render(scene, camera);
      });
      this.show();
    } catch {
      renderer.setAnimationLoop(null);
      await started?.end().catch(() => {});
      renderer.xr.enabled = false;
      this.xr = null;
      this.canTrack = false;
      if (!this.closed) { this.ended?.(); this.open(); }
    } finally { this.asking = false; }
  }

  stop() {
    this.stream?.getTracks().forEach((t) => t.stop());
    const video = el('#video');
    if (video.srcObject === this.stream) video.srcObject = null;
    this.stream = null;
  }

  /** Off while the page is out of sight, and on again after: phones take the camera away in the background. */
  letAllGo() { if (document.hidden && !this.xr) this.stop(); }
  back() { if (!this.closed && !this.xr && !this.asking && !this.stream) this.open(); }

  close() {
    this.closed = true;
    this.xr?.end().catch(() => {});
    this.stop();
    if (this.guard) for (const q of ['#camerapanel', '#camera header']) el(q).removeEventListener('beforexrselect', this.guard);
    dispose(this.group);
    dispose(this.dots);
    this.shop.seeThrough(false);
    this.shop.leave(0, 0);
  }
}

/** The phone as an angle gauge: lay its long edge along the pipe or the handle, zero it, bend. */
export class AngleGauge {
  constructor(tool) {
    this.tool = tool;
    this.want = 30;
    this.zero = null;
    this.close = () => { document.body.classList.remove('letgo'); };
    const p = el('#gaugepanel');
    p.innerHTML = `<p class="lead">Lay the long edge of the phone on the pipe and press Zero. Then bend.</p>
      <div class="big"><b id="deg">–</b><span id="degnote">Not zeroed yet</span></div>
      <div class="row wants">${[10, 22.5, 30, 45, 60, 90].map((a) => `<button data-a="${a}">${a}°</button>`).join('')}</div>
      <p id="pullnote"></p><button id="zero" class="go">Zero</button>
      <p class="hint">Good to about a degree. ${motion.buzzes() ? 'It buzzes and beeps' : 'It beeps (turn the ringer on) and turns yellow'} when it is time to let go.</p>`;
    el('#zero').onclick = () => { this.zero = motion.edge(); this.hit = false; this.most = 0; };
    p.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => this.pick(Number(b.dataset.a)); });
    this.pick(30);
  }

  pick(a) {
    this.want = a;
    this.hit = false;
    this.most = 0;
    const ratio = core.relaxed(settings.size, settings.brand, 90) / 90;
    this.pull = a / ratio;
    document.querySelectorAll('.wants [data-a]').forEach((b) => b.classList.toggle('on', Number(b.dataset.a) === a));
    el('#pullnote').innerHTML = `For ${a}° pull to <b>${this.pull.toFixed(1)}°</b>. It springs back ${(this.pull - a).toFixed(1)}°.`;
  }

  frame() {
    if (!motion.live()) { el('#degnote').textContent = motion.blocked()
      ? 'The motion sensor is blocked. Close this tab, open the page again, and choose Allow when it asks.' : 'No motion sensor is answering here.'; return; }
    if (!this.zero) return;
    const deg = motion.edge().angleTo(this.zero) * 180 / Math.PI;
    el('#deg').textContent = `${deg.toFixed(1)}°`;
    const left = this.pull - deg;
    this.most = Math.max(this.most ?? 0, deg);
    // Pulled far enough and now coming back: this is the steel springing, not a pull still to finish.
    const sprung = this.hit && this.most - deg > 0.7;
    const off = deg - this.want;
    el('#degnote').textContent = sprung
      ? (Math.abs(off) <= 1 ? `It sits at ${deg.toFixed(1)}°. That is your bend.` : off < 0 ? `It sits ${(-off).toFixed(1)}° short. Pull a little more.` : `It sits ${off.toFixed(1)}° over.`)
      : left > 0.5 ? `${left.toFixed(0)}° to go` : left > -1.5 ? 'Let go!' : `${(-left).toFixed(0)}° too far`;
    el('#deg').className = sprung ? (Math.abs(off) <= 1 ? 'ok' : 'bad') : Math.abs(left) <= 1 ? 'ok' : left < -1.5 ? 'bad' : '';
    document.body.classList.toggle('letgo', !sprung && left <= 0.5 && left > -1.5);
    if (left <= 0.5 && !this.hit) { this.hit = true; motion.buzz([80, 40, 80]); sound.now(); }
  }
}
