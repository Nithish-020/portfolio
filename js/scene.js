import * as THREE from '../vendor/three.module.min.js';

const PALETTE = [0xc6ff4d, 0xff6b4a, 0x8b7bff, 0x4dd8ff, 0xffc94d, 0xff7ad9];
const INK = 0x16161d;
const CREAM = 0xf3efe6;

/* ── geometry helpers ─────────────────────────────────────── */

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function extrude(shape, depth, bevel = 0.08) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 4, curveSegments: 16,
  });
  g.center();
  return g;
}

const slab = (w, h, r, d) => extrude(roundedRect(w, h, r), d);

function cursorShape() {
  const s = new THREE.Shape();
  [[0, 0], [0, -1.5], [0.4, -1.1], [0.7, -1.75], [0.95, -1.63], [0.65, -1.0], [1.15, -1.0]]
    .forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}

const mat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.05, ...opts });

/* Each builder returns { obj, mat (the recolourable material), radius } */
const BUILDERS = {
  button(color) {
    const m = mat(color);
    const obj = new THREE.Group();
    obj.add(new THREE.Mesh(slab(2.2, 0.85, 0.32, 0.3), m));
    const label = new THREE.Mesh(slab(1.0, 0.14, 0.07, 0.04), mat(INK));
    label.position.z = 0.24;
    obj.add(label);
    return { obj, mat: m, radius: 1.15 };
  },
  toggle(color) {
    const m = mat(color);
    const obj = new THREE.Group();
    obj.add(new THREE.Mesh(slab(1.8, 0.9, 0.45, 0.3), m));
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 24), mat(CREAM));
    knob.position.set(0.42, 0, 0.26);
    obj.add(knob);
    return { obj, mat: m, radius: 1.0 };
  },
  slider(color) {
    const m = mat(color);
    const obj = new THREE.Group();
    obj.add(new THREE.Mesh(slab(2.6, 0.2, 0.1, 0.14), mat(0x3a3a48)));
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 24), m);
    knob.position.set(-0.4, 0, 0.1);
    obj.add(knob);
    return { obj, mat: m, radius: 1.2 };
  },
  cursor(color) {
    const m = mat(color);
    return { obj: new THREE.Mesh(extrude(cursorShape(), 0.25, 0.06), m), mat: m, radius: 0.95 };
  },
  torus(color) {
    const m = mat(color);
    return { obj: new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.26, 24, 64), m), mat: m, radius: 0.9 };
  },
  sphere(color) {
    const m = mat(color, { roughness: 0.2 });
    return { obj: new THREE.Mesh(new THREE.SphereGeometry(0.7, 48, 32), m), mat: m, radius: 0.72 };
  },
  gem(color) {
    const m = mat(color, { flatShading: true, roughness: 0.25 });
    return { obj: new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 0), m), mat: m, radius: 0.8 };
  },
  cone(color) {
    const m = mat(color);
    return { obj: new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.2, 48), m), mat: m, radius: 0.8 };
  },
  coin(color) {
    const m = mat(color, { metalness: 0.35, roughness: 0.3 });
    return { obj: new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.22, 48), m), mat: m, radius: 0.72 };
  },
  tile(color) {
    const m = mat(color);
    return { obj: new THREE.Mesh(slab(1.1, 1.1, 0.26, 0.3), m), mat: m, radius: 0.85 };
  },
};

/* kind, normalised x, normalised y, z. Right-weighted so the hero copy stays readable. */
const LAYOUT = [
  ['button', 0.45, 0.52, 0],
  ['toggle', 0.66, 0.08, 1],
  ['cursor', 0.4, -0.36, -1],
  ['torus', 0.82, 0.62, -1.5],
  ['sphere', 0.9, -0.14, -0.5],
  ['gem', 0.74, -0.58, 0.5],
  ['slider', 0.3, -0.84, -2],
  ['tile', -0.93, 0.25, -3],
  ['cone', 0.12, 0.84, -2],
  ['coin', 0.96, -0.86, -1.5],
  ['gem', -0.94, -0.76, -1.5],
  ['torus', 0.3, 0.2, -3],
  ['sphere', 0.2, -0.55, -3],
  ['tile', 0.56, 0.92, -2.5],
];

/* Phones: keep shapes in bands above and below the hero copy. */
const LAYOUT_NARROW = [
  ['button', 0.45, 0.8, -1],
  ['sphere', -0.6, 0.86, -2],
  ['cone', 0, 0.94, -3],
  ['tile', 0.85, 0.52, -3],
  ['toggle', -0.5, -0.72, -1],
  ['gem', 0.6, -0.68, 0],
  ['torus', 0.75, -0.9, -2],
  ['cursor', -0.85, 0.6, -2],
  ['coin', 0.12, -0.7, -2.5],
];

export function initScene(canvas, { onPop } = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 14;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2440, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(4, 7, 9);
  scene.add(key);
  const rim = new THREE.PointLight(0x8b7bff, 60, 40);
  rim.position.set(-8, -4, 4);
  scene.add(rim);

  const narrow = innerWidth < 720;
  const layout = narrow ? LAYOUT_NARROW : LAYOUT;
  const scaleAll = narrow ? 0.62 : 1;

  const bodies = layout.map(([kind, nx, ny, z], i) => {
    const colorIndex = i % PALETTE.length;
    const built = BUILDERS[kind](PALETTE[colorIndex]);
    built.obj.traverse((o) => (o.userData.bodyIndex = i));
    scene.add(built.obj);
    return {
      ...built,
      radius: built.radius * scaleAll,
      nx, ny, z, colorIndex,
      depth: 0.55 + ((i * 37) % 10) / 14,          // parallax factor
      phase: i * 1.7,
      pos: new THREE.Vector3(nx * 8, ny * 5, z),
      vel: new THREE.Vector3(),
      spin: new THREE.Vector3((i % 3) * 0.12 + 0.1, (i % 4) * 0.1 + 0.12, (i % 2) * 0.1),
      s: 1, sv: 0, homeY: null, popped: false,
    };
  });
  bodies.forEach((b) => b.obj.rotation.set(b.phase, b.phase * 0.6, b.phase * 0.3));

  let halfW = 8, halfH = 5, gravity = false, popped = 0;

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
    if (reduced) renderStatic();
  }

  /* ── pointer ── */
  const ndc = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const mouse = new THREE.Vector3();
  let mouseActive = false;

  function setPointer(e) {
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    ray.ray.intersectPlane(plane, mouse);
  }

  addEventListener('pointermove', (e) => { setPointer(e); mouseActive = e.pointerType !== 'touch'; });
  addEventListener('pointerleave', () => (mouseActive = false));
  document.addEventListener('mouseleave', () => (mouseActive = false));

  addEventListener('click', (e) => {
    if (reduced) return;
    // Clicks on real UI belong to the UI, not the toys behind it.
    if (e.target.closest('a, button, input, textarea, label, .card, .hud, .modal')) return;
    setPointer(e);
    const hit = ray.intersectObjects(bodies.map((b) => b.obj), true)[0];
    if (!hit) return;
    pop(bodies[hit.object.userData.bodyIndex], hit.point);
  });

  function pop(b, point) {
    const away = b.pos.clone().sub(point).setZ(0);
    if (away.lengthSq() < 0.01) away.set(Math.random() - 0.5, Math.random() - 0.5, 0);
    away.normalize().multiplyScalar(7);
    b.vel.add(away).add(new THREE.Vector3(0, gravity ? 9 : 0, -5));
    b.spin.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8);
    b.sv += 9;
    b.colorIndex = (b.colorIndex + 1 + Math.floor(Math.random() * (PALETTE.length - 1))) % PALETTE.length;
    b.mat.color.setHex(PALETTE[b.colorIndex]);
    if (!b.popped) {
      b.popped = true;
      popped += 1;
      onPop?.(popped, bodies.length);
    }
  }

  /* ── simulation ── */
  const tmp = new THREE.Vector3();
  const force = new THREE.Vector3();

  function homeFor(b, t) {
    const span = halfH * 1.3;
    const raw = b.ny * halfH + (scrollY / innerHeight) * halfH * 0.9 * b.depth;
    const y = ((((raw + span) % (span * 2)) + span * 2) % (span * 2)) - span;
    // Wrapped round the back of the viewport: teleport rather than fly across the screen.
    if (b.homeY !== null && Math.abs(y - b.homeY) > span) b.pos.y = y;
    b.homeY = y;
    return tmp.set(
      b.nx * halfW + Math.sin(t * 0.5 + b.phase) * 0.18,
      y + Math.cos(t * 0.6 + b.phase) * 0.22,
      b.z,
    );
  }

  function step(dt, t) {
    for (const b of bodies) {
      if (gravity) {
        force.set(0, -22, (b.z - b.pos.z) * 6).addScaledVector(b.vel, -0.6);
      } else {
        force.copy(homeFor(b, t)).sub(b.pos).multiplyScalar(14).addScaledVector(b.vel, -4);
      }
      if (mouseActive) {
        const dx = b.pos.x - mouse.x, dy = b.pos.y - mouse.y;
        const d = Math.hypot(dx, dy), R = 2.2;
        if (d < R && d > 0.001) {
          const f = ((R - d) / R) * 26; // a nudge, not an escape: shapes must stay clickable
          force.x += (dx / d) * f;
          force.y += (dy / d) * f;
        }
      }
      b.vel.addScaledVector(force, dt);
    }

    // Soft separation so shapes pile up instead of overlapping.
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i], c = bodies[j];
        tmp.subVectors(a.pos, c.pos);
        if (!gravity) tmp.z *= 0.6; else tmp.z = 0;
        const d = tmp.length(), min = a.radius + c.radius;
        if (d < min && d > 0.001) {
          tmp.multiplyScalar(((min - d) / d) * (gravity ? 30 : 12) * dt);
          a.vel.add(tmp);
          c.vel.sub(tmp);
        }
      }
    }

    for (const b of bodies) {
      b.pos.addScaledVector(b.vel, dt);
      if (gravity) {
        const floor = -halfH + b.radius, wall = halfW - b.radius;
        if (b.pos.y < floor) { b.pos.y = floor; b.vel.y = Math.abs(b.vel.y) * 0.45; b.vel.x *= 0.92; }
        if (b.pos.x > wall) { b.pos.x = wall; b.vel.x = -Math.abs(b.vel.x) * 0.5; }
        if (b.pos.x < -wall) { b.pos.x = -wall; b.vel.x = Math.abs(b.vel.x) * 0.5; }
      }
      b.sv += (-140 * (b.s - 1) - 11 * b.sv) * dt;
      b.s += b.sv * dt;
      b.spin.multiplyScalar(1 - Math.min(1, dt * 0.9));
      const idle = 0.18;
      b.obj.rotation.x += (b.spin.x + idle) * dt;
      b.obj.rotation.y += (b.spin.y + idle * 1.3) * dt;
      b.obj.rotation.z += b.spin.z * dt;
      b.obj.position.copy(b.pos);
      b.obj.scale.setScalar(b.s * scaleAll);
    }
  }

  function renderStatic() {
    for (const b of bodies) {
      b.obj.position.copy(homeFor(b, 0));
      b.obj.scale.setScalar(scaleAll);
    }
    renderer.render(scene, camera);
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    step(dt, now / 1000);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  resize();
  if (reduced) addEventListener('scroll', renderStatic, { passive: true });
  else requestAnimationFrame(frame);

  return {
    total: bodies.length,
    interactive: !reduced,
    setGravity(on) {
      gravity = on;
      if (!on) bodies.forEach((b) => { b.homeY = null; b.vel.y += 6; });
    },
  };
}
