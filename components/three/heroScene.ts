import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/*
 * Floating 3D symbols behind the hero name, one per craft: padlock (secure code), >_ (shell),
 * lambda (Haskell), ++ (C++) and braces (web). They drift, dodge the cursor and fly apart on scroll.
 */

const COLORS = { laterite: 0xe2552b, cream: 0xf2e9dc, sand: 0x8c7462, dark: 0x3a2a22 };

type Pt = [number, number];
type Placement = { x: number; y: number; s: number };

interface Item {
  node: THREE.Object3D;
  /** Position as a fraction of the half-viewport (-1..1), scale in world units. */
  wide: Placement;
  tall: Placement;
  z: number;
  tilt: [number, number, number];
  phase: number;
  offset: THREE.Vector3;
  velocity: THREE.Vector3;
  spin: THREE.Vector2;
  spinVelocity: THREE.Vector2;
}

const clay = (color: number) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.3 });

const extrude = (points: Pt[], material: THREE.Material) => {
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))), {
    depth: 0.38,
    bevelEnabled: true,
    bevelSize: 0.07,
    bevelThickness: 0.07,
    bevelSegments: 5,
  });
  geometry.translate(0, 0, -0.19);
  return new THREE.Mesh(geometry, material);
};

const group = (...children: THREE.Object3D[]) => {
  const g = new THREE.Group();
  g.add(...children);
  return g;
};

const at = <T extends THREE.Object3D>(node: T, x: number, y: number, z = 0): T => {
  node.position.set(x, y, z);
  return node;
};

const padlock = () => {
  const body = clay(COLORS.cream);
  const metal = new THREE.MeshPhysicalMaterial({ color: COLORS.sand, metalness: 0.85, roughness: 0.25 });
  const hole = clay(COLORS.dark);
  const leg = () => new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.5, 24), metal);
  return group(
    at(new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.35, 0.7, 6, 0.2), body), 0, -0.4),
    at(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.14, 20, 40, Math.PI), metal), 0, 0.65),
    at(leg(), -0.5, 0.42),
    at(leg(), 0.5, 0.42),
    at(new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 24), hole), 0, -0.3, 0.32),
    at(new THREE.Mesh(new RoundedBoxGeometry(0.13, 0.42, 0.2, 4, 0.05), hole), 0, -0.52, 0.32),
  );
};

const prompt = () => {
  const m = clay(COLORS.laterite);
  return group(
    at(extrude([[-0.6, 0.9], [-0.12, 0.9], [0.6, 0], [-0.12, -0.9], [-0.6, -0.9], [0.1, 0]], m), -0.6, 0),
    at(new THREE.Mesh(new RoundedBoxGeometry(1.1, 0.3, 0.5, 5, 0.1), m), 0.85, -0.82),
  );
};

const lambda = () => {
  const m = clay(COLORS.laterite);
  return group(
    extrude([[-0.6, 1.15], [-0.15, 1.15], [0.85, -1.15], [0.4, -1.15]], m),
    extrude([[-0.16, 0.12], [0.12, -0.38], [-0.4, -1.15], [-0.86, -1.15]], m),
  );
};

const plusPlus = () => {
  const m = clay(COLORS.cream);
  const a = 0.17;
  const b = 0.6;
  const plus = (): THREE.Mesh =>
    extrude([[-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]], m);
  return group(at(plus(), -0.78, 0), at(plus(), 0.78, 0));
};

const braces = () => {
  const m = clay(COLORS.sand);
  const path = new THREE.CatmullRomCurve3(
    ([[0.4, 1], [0.08, 0.88], [0.02, 0.45], [-0.06, 0.14], [-0.32, 0], [-0.06, -0.14], [0.02, -0.45], [0.08, -0.88], [0.4, -1]] as Pt[])
      .map(([x, y]) => new THREE.Vector3(x, y, 0)),
  );
  const brace = () => {
    const cap = (y: number) => at(new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), m), 0.4, y);
    return group(new THREE.Mesh(new THREE.TubeGeometry(path, 80, 0.13, 16), m), cap(1), cap(-1));
  };
  const right = at(brace(), 0.62, 0);
  right.rotation.z = Math.PI;
  return group(at(brace(), -0.62, 0), right);
};

const ball = (color: number) => new THREE.Mesh(new THREE.SphereGeometry(0.5, 40, 40), clay(color));

/** Starts the scene inside `host` and returns a cleanup function. Throws if WebGL is unavailable. */
export const startHeroScene = (host: HTMLElement): (() => void) => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.45;

  const key = new THREE.DirectionalLight(0xfff1e0, 2.4);
  key.position.set(-4, 6, 7);
  const rim = new THREE.PointLight(COLORS.laterite, 40, 0, 1.8);
  rim.position.set(5, -4, 3);
  scene.add(key, rim);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.z = 14;

  const item = (node: THREE.Object3D, wide: Placement, tall: Placement, z: number, tilt: [number, number, number]): Item => {
    scene.add(node);
    return {
      node, wide, tall, z, tilt,
      phase: Math.random() * Math.PI * 2,
      offset: new THREE.Vector3(),
      velocity: new THREE.Vector3(),
      spin: new THREE.Vector2(),
      spinVelocity: new THREE.Vector2(),
    };
  };

  const items: Item[] = [
    item(padlock(), { x: -0.74, y: 0.46, s: 1.05 }, { x: -0.55, y: 0.62, s: 0.55 }, 0, [0.2, 0.5, 0.15]),
    item(prompt(), { x: 0.7, y: 0.46, s: 0.95 }, { x: 0.5, y: 0.66, s: 0.6 }, 0.5, [-0.15, -0.5, 0.08]),
    item(lambda(), { x: -0.76, y: -0.4, s: 1 }, { x: -0.6, y: -0.6, s: 0.55 }, 0.8, [0.1, 0.45, -0.12]),
    item(plusPlus(), { x: 0.74, y: -0.42, s: 0.95 }, { x: 0.55, y: -0.58, s: 0.5 }, -0.4, [0.25, -0.45, -0.18]),
    item(braces(), { x: -0.3, y: 0.7, s: 0.6 }, { x: -0.04, y: 0.64, s: 0.28 }, -2, [0.1, 0.35, 0.2]),
    item(ball(COLORS.laterite), { x: 0.38, y: 0.68, s: 0.7 }, { x: -0.08, y: 0.78, s: 0.4 }, -1, [0, 0, 0]),
    item(ball(COLORS.dark), { x: 0.46, y: -0.7, s: 1.1 }, { x: 0.82, y: -0.3, s: 0.5 }, -2.5, [0, 0, 0]),
    item(ball(COLORS.cream), { x: -0.5, y: -0.72, s: 0.36 }, { x: -0.82, y: -0.28, s: 0.25 }, 0, [0, 0, 0]),
  ];

  let halfW = 1;
  let halfH = 1;
  let tall = false;

  // Cursor in world units on the z = 0 plane; parked far away until the first move.
  const cursor = new THREE.Vector2(999, 999);
  const look = new THREE.Vector2();
  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const r = host.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
    cursor.set(nx * halfW, ny * halfH);
    // The pointer can be far outside the hero once the page is scrolled.
    look.set(THREE.MathUtils.clamp(nx, -1, 1), THREE.MathUtils.clamp(ny, -1, 1));
  };

  let elapsed = 0;
  const push = new THREE.Vector2();
  const drift = new THREE.Vector2();

  const update = (dt: number) => {
    elapsed += dt;
    drift.lerp(look, 1 - Math.exp(-4 * dt));
    const scroll = Math.min(Math.max(window.scrollY / Math.max(window.innerHeight, 1), 0), 1.2);

    items.forEach((it, i) => {
      const place = tall ? it.tall : it.wide;
      const depth = 1 + (it.z + 2.5) * 0.14;
      const spread = 1 + scroll * 0.9;
      const homeX = place.x * halfW * spread + drift.x * 0.28 * depth;
      const homeY = place.y * halfH * spread + scroll * halfH * 0.7 * depth + drift.y * 0.2 * depth
        + Math.sin(elapsed * 0.7 + it.phase) * 0.16;

      // Dodge the cursor, then spring back home.
      push.set(homeX + it.offset.x - cursor.x, homeY + it.offset.y - cursor.y);
      const distance = push.length();
      const reach = 2.7;
      if (distance < reach && distance > 0.001) {
        const force = (1 - distance / reach) ** 2 * 42;
        push.multiplyScalar(1 / distance);
        it.velocity.x += push.x * force * dt;
        it.velocity.y += push.y * force * dt;
        it.spinVelocity.x += -push.y * force * dt * 0.5;
        it.spinVelocity.y += push.x * force * dt * 0.5;
      }
      it.velocity.addScaledVector(it.offset, -16 * dt).multiplyScalar(Math.exp(-3.4 * dt));
      it.offset.addScaledVector(it.velocity, dt);
      it.spinVelocity.addScaledVector(it.spin, -7 * dt).multiplyScalar(Math.exp(-2 * dt));
      it.spin.addScaledVector(it.spinVelocity, dt);

      // Entrance: each piece pops out from the centre with a slight overshoot.
      const t = still ? 1 : Math.min(Math.max((elapsed - 0.55 - i * 0.09) / 1.1, 0), 1);
      const enter = t === 1 ? 1 : 1 - Math.pow(2, -9 * t) * Math.cos(t * 7);

      it.node.position.set((homeX + it.offset.x) * enter, (homeY + it.offset.y) * enter, it.z);
      it.node.scale.setScalar(Math.max(place.s * enter, 0.0001));
      it.node.rotation.set(
        it.tilt[0] + Math.sin(elapsed * 0.5 + it.phase) * 0.16 + it.spin.x + scroll * 2.2,
        it.tilt[1] + Math.sin(elapsed * 0.4 + it.phase * 2) * 0.35 + it.spin.y + scroll * (i % 2 ? 3 : -3) + (1 - t) * 3,
        it.tilt[2] + Math.cos(elapsed * 0.45 + it.phase) * 0.06,
      );
    });
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
    tall = camera.aspect < 0.95;
    update(0);
    renderer.render(scene, camera);
  };

  let frame = 0;
  let last = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 0;
    last = now;
    update(dt);
    renderer.render(scene, camera);
  };
  const play = () => {
    if (still || frame) return;
    last = 0;
    frame = requestAnimationFrame(loop);
  };
  const pause = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const resizer = new ResizeObserver(resize);
  resizer.observe(host);
  // Only burn GPU time while the hero is on screen.
  const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()));
  visibility.observe(host);
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  return () => {
    pause();
    resizer.disconnect();
    visibility.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    scene.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.geometry.dispose();
        (node.material as THREE.Material).dispose();
      }
    });
    environment.dispose();
    room.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
};
