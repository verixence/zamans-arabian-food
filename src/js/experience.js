/* Flagship 3D atmosphere for Zaman’s Arabian Food.
   Lazy-bundled and started only when the device can afford it. */
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const GOLD = 0xe0c46a;
const BRASS = 0xc9a44a;
const EMERALD = 0x0b221a;
const CREAM = 0xf3e6c9;

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isCoarse = () => window.matchMedia("(pointer: coarse)").matches;
const isNarrow = () => window.innerWidth < 900;

function capDpr() {
  const raw = Math.min(window.devicePixelRatio || 1, isNarrow() ? 1.25 : 1.6);
  return Math.max(1, raw);
}

function starShape(r = 1) {
  const s = new THREE.Shape();
  for (let i = 0; i < 16; i++) {
    const rr = i % 2 === 0 ? r : r * 0.55;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

function brassMat(opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: opts.color ?? BRASS,
    metalness: opts.metalness ?? 0.88,
    roughness: opts.roughness ?? 0.32,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
  });
}

/* ---------- Procedural still-life: lantern, dallah, mandi platter ---------- */
function makeLantern() {
  const g = new THREE.Group();
  const brass = brassMat();
  const dark = brassMat({ color: 0x3a2a12, roughness: 0.5, metalness: 0.7 });

  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 8), dark);
  chain.position.y = 1.55;
  g.add(chain);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 16), dark);
  hook.position.y = 1.92;
  hook.rotation.x = Math.PI / 2;
  g.add(hook);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.22, 8), brass);
  cap.position.y = 1.18;
  g.add(cap);
  const capRim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 8), brass);
  capRim.position.y = 1.07;
  g.add(capRim);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.7, 8, 1, true), dark);
  body.position.y = 0.7;
  g.add(body);

  const winMat = new THREE.MeshStandardMaterial({
    color: 0xffe7a3,
    emissive: 0xffc14d,
    emissiveIntensity: 2.4,
    roughness: 0.4,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const star = new THREE.Mesh(new THREE.ShapeGeometry(starShape(0.09)), winMat);
    star.position.set(Math.sin(a) * 0.255, 0.72, Math.cos(a) * 0.255);
    star.lookAt(0, 0.72, 0);
    star.rotateY(Math.PI);
    g.add(star);
  }

  const base = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.2, 8), brass);
  base.position.y = 0.28;
  base.rotation.x = Math.PI;
  g.add(base);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), brass);
  finial.position.y = 0.16;
  g.add(finial);

  const glow = new THREE.PointLight(0xffc14d, 2.6, 6, 2);
  glow.position.y = 0.7;
  g.add(glow);
  return g;
}

function makeDallah() {
  const g = new THREE.Group();
  const pts = [
    [0.02, 0], [0.16, 0.02], [0.22, 0.08], [0.24, 0.2], [0.2, 0.38],
    [0.12, 0.52], [0.1, 0.62], [0.14, 0.66], [0.13, 0.7], [0.02, 0.72],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), brassMat({ roughness: 0.28 }));
  g.add(body);
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), brassMat());
  lid.position.y = 0.72;
  g.add(lid);
  const spike = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.12, 10), brassMat({ color: GOLD }));
  spike.position.y = 0.86;
  g.add(spike);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 10, 24, Math.PI * 1.15), brassMat());
  handle.rotation.z = Math.PI / 2.2;
  handle.position.set(-0.16, 0.4, 0);
  g.add(handle);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, 0.36, 10), brassMat());
  spout.position.set(0.22, 0.42, 0);
  spout.rotation.z = -Math.PI / 3.1;
  g.add(spout);
  g.scale.setScalar(0.85);
  return g;
}

function makePlatter() {
  const g = new THREE.Group();
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.74, 0.045, 48), brassMat({ color: 0xb8944a, roughness: 0.4 }));
  g.add(tray);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.03, 10, 48), brassMat({ color: GOLD }));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.03;
  g.add(rim);

  const riceMat = new THREE.MeshStandardMaterial({ color: 0xf0e2c0, roughness: 0.9, metalness: 0.02 });
  const rice = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), riceMat);
  rice.position.y = 0.02;
  rice.scale.set(1, 0.62, 1);
  g.add(rice);

  const meatMat = new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.55, metalness: 0.1 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.09 + (i % 2) * 0.02, 10, 8), meatMat);
    m.scale.set(1.3, 0.55, 0.9);
    m.position.set(Math.cos(a) * 0.22, 0.28, Math.sin(a) * 0.18);
    m.rotation.y = a;
    g.add(m);
  }
  const herb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), new THREE.MeshStandardMaterial({ color: 0x1f6b3a, roughness: 0.8 }));
  herb.position.set(0.08, 0.34, 0.05);
  g.add(herb);
  return g;
}

function steamShader() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec2 vUv;
      void main(){
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p){
        vec2 i = floor(p); vec2 f = fract(p);
        float a = hash(i); float b = hash(i+vec2(1.,0.));
        float c = hash(i+vec2(0.,1.)); float d = hash(i+vec2(1.,1.));
        vec2 u = f*f*(3.-2.*f);
        return mix(a,b,u.x) + (c-a)*u.y*(1.-u.x) + (d-b)*u.x*u.y;
      }
      void main(){
        float t = uTime * 0.25;
        float n = noise(vec2(vUv.x*3.0, vUv.y*2.0 - t*2.0));
        float n2 = noise(vec2(vUv.x*6.0 + 4.0, vUv.y*3.0 - t*3.2));
        float col = smoothstep(0.35, 0.9, n * 0.7 + n2 * 0.45);
        float fade = smoothstep(0.0, 0.2, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
        float side = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float a = col * fade * side * 0.35;
        gl_FragColor = vec4(vec3(0.95, 0.88, 0.7) * col, a);
      }
    `,
  });
}

function makeParticles(count) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const spd = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 6;
    pos[i * 3 + 1] = Math.random() * 4;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    spd[i] = 0.08 + Math.random() * 0.18;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("speed", new THREE.BufferAttribute(spd, 1));
  const mat = new THREE.PointsMaterial({
    color: 0xffd27a,
    size: 0.028,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

function initHero(canvas) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06140f, 0.12);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isNarrow(), powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(capDpr());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene.add(new THREE.AmbientLight(0x1a2e26, 0.55));
  const key = new THREE.DirectionalLight(0xffe4b0, 1.35);
  key.position.set(2.4, 4.2, 2.2);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x4a7a66, 0.4);
  rim.position.set(-3, 1, -2);
  scene.add(rim);
  const warm = new THREE.PointLight(0xffb347, 1.2, 8);
  warm.position.set(0.6, 1.2, 1.4);
  scene.add(warm);

  const lantern = makeLantern();
  lantern.position.set(-0.15, 0.85, -0.15);
  if (isNarrow()) {
    lantern.scale.setScalar(0.62);
    lantern.position.set(-0.55, 1.15, -0.35);
  }
  scene.add(lantern);

  const dallah = makeDallah();
  dallah.position.set(-0.95, 0.02, 0.55);
  dallah.rotation.y = 0.5;
  if (isNarrow()) dallah.position.set(-0.7, 0.02, 0.35);
  scene.add(dallah);

  const platter = makePlatter();
  platter.position.set(0.55, 0.0, 0.7);
  platter.rotation.y = -0.35;
  if (isNarrow()) platter.position.set(0.35, 0.0, 0.55);
  scene.add(platter);

  const steamMat = steamShader();
  const steam = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.1), steamMat);
  steam.position.copy(platter.position);
  steam.position.y = 0.85;
  scene.add(steam);

  const count = isNarrow() ? 180 : 420;
  const sparks = makeParticles(count);
  scene.add(sparks);

  const camFrom = isNarrow() ? new THREE.Vector3(0.1, 1.45, 3.4) : new THREE.Vector3(0.15, 1.55, 2.35);
  const camMid = isNarrow() ? new THREE.Vector3(0.15, 1.25, 4.1) : new THREE.Vector3(0.4, 1.15, 3.6);
  const camTo = isNarrow() ? new THREE.Vector3(0.1, 1.05, 1.6) : new THREE.Vector3(0.1, 0.85, 0.4);
  const lookFrom = new THREE.Vector3(0, 1.0, 0);
  const lookTo = new THREE.Vector3(0.3, 0.35, 0.6);
  camera.position.copy(camFrom);

  let progress = 0;
  const pointer = { x: 0, y: 0 };
  const targetPtr = { x: 0, y: 0 };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    targetPtr.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    targetPtr.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const onOrient = (e) => {
    if (e.gamma == null || e.beta == null) return;
    targetPtr.x = THREE.MathUtils.clamp(e.gamma / 30, -1, 1);
    targetPtr.y = THREE.MathUtils.clamp((e.beta - 45) / 40, -1, 1);
  };
  window.addEventListener("deviceorientation", onOrient, { passive: true });

  function resize() {
    const parent = canvas.parentElement || canvas;
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(capDpr());
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement || canvas);
  resize();

  const clock = new THREE.Clock();
  let running = true;
  let visible = true;
  const io = new IntersectionObserver((ents) => {
    visible = ents[0]?.isIntersecting !== false;
  }, { threshold: 0.05 });
  io.observe(canvas);

  const onVis = () => { running = document.visibilityState !== "hidden"; };
  document.addEventListener("visibilitychange", onVis);

  function frame() {
    const st = getState();
    if (!st.alive) return;
    requestAnimationFrame(frame);
    if (!running || !visible) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;
    steamMat.uniforms.uTime.value = t;
    lantern.rotation.y = Math.sin(t * 0.15) * 0.08;
    dallah.rotation.y = 0.5 + Math.sin(t * 0.2) * 0.05;
    platter.rotation.y = -0.35 + t * 0.03;

    const pos = sparks.geometry.attributes.position;
    const spd = sparks.geometry.attributes.speed;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) + spd.getX(i) * dt;
      if (y > 4.2) y = 0;
      pos.setY(i, y);
      pos.setX(i, pos.getX(i) + Math.sin(t * 0.3 + i) * 0.0008);
    }
    pos.needsUpdate = true;

    pointer.x += (targetPtr.x - pointer.x) * 0.06;
    pointer.y += (targetPtr.y - pointer.y) * 0.06;
    const p = progress;
    const mid = p < 0.55;
    const cam = new THREE.Vector3();
    if (mid) cam.lerpVectors(camFrom, camMid, p / 0.55);
    else cam.lerpVectors(camMid, camTo, (p - 0.55) / 0.45);
    cam.x += pointer.x * 0.35;
    cam.y += -pointer.y * 0.2;
    camera.position.copy(cam);
    const look = new THREE.Vector3().lerpVectors(lookFrom, lookTo, p);
    look.x += pointer.x * 0.15;
    camera.lookAt(look);
    renderer.domElement.style.opacity = String(1 - Math.max(0, p - 0.75) / 0.25);
    renderer.render(scene, camera);
  }

  const state = { alive: true, setProgress(v) { progress = v; }, dispose };
  function getState() { return state; }

  function dispose() {
    state.alive = false;
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("deviceorientation", onOrient);
    document.removeEventListener("visibilitychange", onVis);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach((m) => m.dispose());
      }
    });
    renderer.dispose();
  }

  requestAnimationFrame(frame);
  return state;
}

/* ---------- 3D assembling geometric pattern ---------- */
function initPattern(canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
  camera.position.set(0, 0, 8);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isNarrow(), powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(capDpr());
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const light = new THREE.DirectionalLight(0xffe4b0, 1.2);
  light.position.set(2, 3, 4);
  scene.add(light);

  const geo = new THREE.ExtrudeGeometry(starShape(0.32), { depth: 0.06, bevelEnabled: false });
  geo.center();
  const mat = brassMat({ color: GOLD, metalness: 0.8, roughness: 0.25, emissive: 0x3a2a08, emissiveIntensity: 0.35 });
  const count = isNarrow() ? 24 : 36;
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  const bases = [];
  const ring = Math.ceil(Math.sqrt(count));
  let n = 0;
  for (let y = 0; y < ring && n < count; y++) {
    for (let x = 0; x < ring && n < count; x++) {
      const px = (x - (ring - 1) / 2) * 0.95;
      const py = ((ring - 1) / 2 - y) * 0.95;
      const rot = ((x + y) % 2) * Math.PI / 8;
      bases.push({ px, py, pz: 0, rot, delay: (x + y) * 0.06 });
      dummy.position.set(px, py + 2.8, -4);
      dummy.rotation.set(Math.PI * 0.7, rot, 0);
      dummy.scale.setScalar(0.001);
      dummy.updateMatrix();
      mesh.setMatrixAt(n, dummy.matrix);
      n++;
    }
  }
  scene.add(mesh);

  function resize() {
    const parent = canvas.parentElement || canvas;
    const w = parent.clientWidth || window.innerWidth;
    const h = Math.max(280, parent.clientHeight || 420);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(capDpr());
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement || canvas);
  resize();

  let progress = 0;
  let visible = false;
  let alive = true;
  const io = new IntersectionObserver((ents) => { visible = !!ents[0]?.isIntersecting; }, { threshold: 0.1 });
  io.observe(canvas);

  function frame() {
    if (!alive) return;
    requestAnimationFrame(frame);
    if (!visible && progress <= 0) return;
    bases.forEach((b, i) => {
      const local = THREE.MathUtils.clamp((progress - b.delay * 0.25) / 0.55, 0, 1);
      const e = 1 - Math.pow(1 - local, 3);
      dummy.position.set(b.px, b.py, b.pz + (1 - e) * -2.5);
      dummy.rotation.set((1 - e) * 1.2, b.rot + (1 - e) * 0.8, 0);
      dummy.scale.setScalar(0.001 + 0.999 * e);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.rotation.z = progress * 0.08;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  return {
    setProgress(v) { progress = v; },
    dispose() {
      alive = false;
      io.disconnect();
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
  };
}

/* ---------- CSS 3D signature cylinder + GSAP ---------- */
function initCarousel() {
  const stage = document.querySelector("[data-sig-stage]");
  const ring = document.querySelector("[data-sig-ring]");
  if (!stage || !ring || isNarrow()) return () => {};
  const cards = [...ring.children];
  const n = cards.length;
  if (!n) return () => {};
  const radius = Math.max(220, Math.min(420, window.innerWidth * 0.32));
  cards.forEach((c, i) => {
    const a = (i / n) * Math.PI * 2;
    c.style.transform = `rotateY(${a}rad) translateZ(${radius}px)`;
  });
  stage.classList.add("is-ready");
  stage.removeAttribute("aria-hidden");
  document.querySelector(".sig-grid--static")?.setAttribute("aria-hidden", "true");
  let rot = 0;
  const setRot = (v) => {
    rot = v;
    ring.style.transform = `rotateY(${rot}rad)`;
  };
  const st = ScrollTrigger.create({
    trigger: stage,
    start: "top 80%",
    end: "bottom 20%",
    scrub: 0.5,
    onUpdate: (self) => setRot(self.progress * Math.PI * 2),
  });
  stage.querySelectorAll("[data-sig-prev],[data-sig-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.hasAttribute("data-sig-next") ? 1 : -1;
      gsap.to({ v: rot }, {
        v: rot + dir * ((Math.PI * 2) / n),
        duration: 0.8,
        ease: "power3.out",
        onUpdate() { setRot(this.targets()[0].v); },
      });
    });
  });
  return () => st.kill();
}

/* ---------- Parallax depth gallery ---------- */
function initGalleryParallax() {
  const figs = document.querySelectorAll(".gallery-grid .photo-frame, [data-gallery] .photo-frame");
  if (!figs.length) return () => {};
  const triggers = [];
  figs.forEach((el, i) => {
    const d = (i % 3) - 1;
    triggers.push(gsap.to(el, {
      y: d * 36,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
    }));
  });
  return () => triggers.forEach((t) => t.kill());
}

/* ---------- Magnetic buttons, custom cursor ---------- */
function initCursorAndMagnet() {
  if (isCoarse() || isNarrow()) return () => {};
  const root = document.createElement("div");
  root.className = "cursor-root";
  root.setAttribute("aria-hidden", "true");
  const cursor = document.createElement("div");
  cursor.className = "cursor-star";
  root.appendChild(cursor);
  document.body.appendChild(root);
  document.documentElement.classList.add("has-cursor");
  const pos = { x: 24, y: 24 };
  const cur = { x: 24, y: 24 };
  const onMove = (e) => { pos.x = e.clientX; pos.y = e.clientY; cursor.classList.add("is-on"); };
  window.addEventListener("pointermove", onMove, { passive: true });
  const tick = () => {
    if (!document.documentElement.classList.contains("has-cursor")) return;
    requestAnimationFrame(tick);
    cur.x += (pos.x - cur.x) * 0.22;
    cur.y += (pos.y - cur.y) * 0.22;
    cursor.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
  };
  requestAnimationFrame(tick);

  const mags = [];
  document.querySelectorAll(".btn--gold, .btn--ghost").forEach((btn) => {
    const enter = () => cursor.classList.add("is-hot");
    const leave = () => {
      cursor.classList.remove("is-hot");
      btn.style.transform = "";
    };
    const move = (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
    };
    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    btn.addEventListener("pointermove", move);
    mags.push([btn, enter, leave, move]);
  });

  return () => {
    document.documentElement.classList.remove("has-cursor");
    root.remove();
    window.removeEventListener("pointermove", onMove);
    mags.forEach(([btn, enter, leave, move]) => {
      btn.removeEventListener("pointerenter", enter);
      btn.removeEventListener("pointerleave", leave);
      btn.removeEventListener("pointermove", move);
      btn.style.transform = "";
    });
  };
}

/* ---------- Lenis (desktop only) ---------- */
function initLenis() {
  if (isCoarse() || isNarrow() || reduceMotion()) return () => {};
  const lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 0.9,
    anchors: true,
    autoRaf: false,
  });
  lenis.on("scroll", ScrollTrigger.update);
  const ticker = (time) => {
    lenis.raf(time);
    requestAnimationFrame(ticker);
  };
  requestAnimationFrame(ticker);
  const onNav = () => {
    if (document.documentElement.classList.contains("nav-open")) lenis.stop();
    else lenis.start();
  };
  const obs = new MutationObserver(onNav);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => {
    obs.disconnect();
    lenis.destroy();
  };
}

/* ---------- Scroll-tied hero + pattern ---------- */
function bindScroll(hero, pattern) {
  const kills = [];
  const heroEl = document.querySelector("[data-hero]");
  if (hero && heroEl) {
    kills.push(ScrollTrigger.create({
      trigger: heroEl,
      start: "top top",
      end: "bottom top",
      scrub: 0.7,
      onUpdate: (self) => hero.setProgress(self.progress),
    }));
  }
  const patEl = document.querySelector("[data-pattern-section]");
  if (pattern && patEl) {
    kills.push(ScrollTrigger.create({
      trigger: patEl,
      start: "top 85%",
      end: "bottom 20%",
      scrub: 0.8,
      onUpdate: (self) => pattern.setProgress(self.progress),
    }));
  }
  return () => kills.forEach((k) => k.kill());
}

export function start() {
  if (reduceMotion()) return { dispose() {} };
  const disposers = [];
  const canvas = document.querySelector("[data-hero-canvas]");
  let hero;
  if (canvas) {
    document.documentElement.classList.add("has-3d");
    const host = canvas.closest("[data-hero]");
    if (host) host.classList.add("is-3d");
    hero = initHero(canvas);
    disposers.push(() => hero.dispose());
  }
  const pCanvas = document.querySelector("[data-pattern-canvas]");
  let pattern;
  if (pCanvas) {
    pattern = initPattern(pCanvas);
    disposers.push(() => pattern.dispose());
  }
  disposers.push(bindScroll(hero, pattern));
  disposers.push(initCarousel());
  disposers.push(initGalleryParallax());
  disposers.push(initCursorAndMagnet());
  disposers.push(initLenis());
  const onResize = () => ScrollTrigger.refresh();
  window.addEventListener("resize", onResize, { passive: true });
  disposers.push(() => window.removeEventListener("resize", onResize));
  return {
    dispose() {
      document.documentElement.classList.remove("has-3d");
      document.querySelector("[data-hero]")?.classList.remove("is-3d");
      disposers.forEach((fn) => { try { fn(); } catch (_) { /* already gone */ } });
    },
  };
}

export default { start };
