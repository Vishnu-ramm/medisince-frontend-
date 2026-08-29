import { useEffect, useRef } from "react";
import * as THREE from "three";
import { palette } from "./palette";

type Item = {
  group: THREE.Group;
  phase: number;
  spin: number;
  baseY: number;
};

function std(color: number, emissive: number, intensity: number) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.28,
    metalness: 0.18,
    emissive: new THREE.Color(emissive),
    emissiveIntensity: intensity,
  });
}

/** Heartbeat / ECG trace as an extruded tube + a travelling pulse bead. */
function buildPulse(p: ReturnType<typeof palette>) {
  const g = new THREE.Group();
  const raw: [number, number][] = [
    [-1.25, 0], [-0.8, 0], [-0.62, 0.14], [-0.46, -0.12], [-0.28, 0],
    [-0.06, 0], [0.04, 0.78], [0.18, -0.62], [0.3, 0.2], [0.44, 0],
    [0.8, 0], [1.25, 0],
  ];
  const curve = new THREE.CatmullRomCurve3(
    raw.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    false,
    "catmullrom",
    0.24
  );
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 190, 0.055, 12, false),
    std(p.crimson, p.crimson, p.emissive * 1.1)
  );
  g.add(tube);

  const bead = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 20, 20),
    std(0xffffff, p.crimson, 1.4)
  );
  g.add(bead);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.5, 0.018, 8, 80),
    std(p.shell, p.crimson, p.emissive * 0.5)
  );
  ring.material.transparent = true;
  ring.material.opacity = 0.45;
  g.add(ring);

  g.userData.curve = curve;
  g.userData.bead = bead;
  g.userData.ring = ring;
  return g;
}

/** Double helix with alternating base-pair rungs. */
function buildDNA(p: ReturnType<typeof palette>) {
  const g = new THREE.Group();
  const H = 2.3;
  const R = 0.42;
  const turns = 2.1;
  const strandPts = (offset: number) =>
    new THREE.CatmullRomCurve3(
      Array.from({ length: 80 }, (_, i) => {
        const t = i / 79;
        const a = t * turns * Math.PI * 2 + offset;
        return new THREE.Vector3(Math.cos(a) * R, t * H - H / 2, Math.sin(a) * R);
      })
    );

  const mA = std(p.blue, p.blue, p.emissive);
  const mB = std(p.teal, p.teal, p.emissive);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(strandPts(0), 120, 0.05, 10, false), mA));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(strandPts(Math.PI), 120, 0.05, 10, false), mB));

  const rungGeo = new THREE.CylinderGeometry(0.022, 0.022, R * 2, 8);
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const a = t * turns * Math.PI * 2;
    const rung = new THREE.Mesh(rungGeo, i % 2 ? mB.clone() : mA.clone());
    rung.position.y = t * H - H / 2;
    rung.rotation.z = Math.PI / 2;
    rung.rotation.y = -a;
    g.add(rung);
  }
  return g;
}

/** Teardrop of blood built from a lathe profile. */
function buildDrop(p: ReturnType<typeof palette>) {
  const g = new THREE.Group();
  const pts: THREE.Vector2[] = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const y = 1.0 - 1.95 * t;
    const r = 1.62 * Math.pow(t, 0.62) * Math.sqrt(Math.max(0, 1 - t * t));
    pts.push(new THREE.Vector2(Math.max(0.0005, r * 0.62), y));
  }
  const mat = new THREE.MeshPhysicalMaterial({
    color: p.crimson,
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    emissive: new THREE.Color(p.crimson),
    emissiveIntensity: p.emissive * 0.55,
  });
  const drop = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), mat);
  drop.scale.setScalar(0.82);
  g.add(drop);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.014, 8, 64),
    std(p.crimson, p.crimson, p.emissive)
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.y = -0.42;
  halo.material.transparent = true;
  halo.material.opacity = 0.6;
  g.add(halo);
  return g;
}

/** Two-tone medicine capsule. */
function buildCapsule(p: ReturnType<typeof palette>) {
  const g = new THREE.Group();
  const r = 0.36;
  const L = 1.5;
  const top = std(0xf3f8ff, p.blue, p.emissive * 0.45);
  const bottom = std(p.teal, p.teal, p.emissive * 0.9);

  const cyl = new THREE.CylinderGeometry(r, r, L / 2, 28, 1, true);
  const capA = new THREE.Mesh(cyl, top);
  capA.position.y = L / 4;
  const capB = new THREE.Mesh(cyl, bottom);
  capB.position.y = -L / 4;

  const domeGeo = new THREE.SphereGeometry(r, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeTop = new THREE.Mesh(domeGeo, top);
  domeTop.position.y = L / 2;
  const domeBot = new THREE.Mesh(domeGeo, bottom);
  domeBot.position.y = -L / 2;
  domeBot.rotation.x = Math.PI;

  const seam = new THREE.Mesh(
    new THREE.TorusGeometry(r + 0.012, 0.018, 8, 40),
    std(p.shell, p.teal, p.emissive * 0.6)
  );
  seam.rotation.x = Math.PI / 2;

  g.add(capA, capB, domeTop, domeBot, seam);
  g.rotation.z = Math.PI / 5;
  return g;
}

/** AI spark: glowing core, crossed rings, faceted shell. */
function buildSpark(p: ReturnType<typeof palette>) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.46, 0),
    std(p.violet, p.violet, p.emissive * 2.2)
  );
  g.add(core);

  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.86, 1),
    new THREE.MeshBasicMaterial({
      color: p.violet,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    })
  );
  g.add(shell);

  const ringGeo = new THREE.TorusGeometry(1.02, 0.016, 8, 72);
  const r1 = new THREE.Mesh(ringGeo, std(p.blue, p.blue, p.emissive));
  const r2 = new THREE.Mesh(ringGeo, std(p.teal, p.teal, p.emissive));
  r1.rotation.x = Math.PI / 2.4;
  r2.rotation.y = Math.PI / 2.6;
  r2.rotation.z = Math.PI / 5;
  g.add(r1, r2);

  g.userData.core = core;
  g.userData.shell = shell;
  return g;
}

export default function IconCluster({ dark }: { dark: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;

    const p = palette(dark);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    scene.add(new THREE.AmbientLight(0xffffff, p.ambient));
    const key = new THREE.DirectionalLight(0xffffff, dark ? 1.1 : 1.8);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.PointLight(p.teal, dark ? 26 : 16, 40);
    rim.position.set(-5, -2, 4);
    scene.add(rim);
    const fill = new THREE.PointLight(p.blue, dark ? 22 : 14, 40);
    fill.position.set(5, 3, -4);
    scene.add(fill);

    const pivot = new THREE.Group();
    const orbit = new THREE.Group();
    pivot.add(orbit);
    scene.add(pivot);

    const builders = [buildPulse, buildDNA, buildDrop, buildCapsule, buildSpark];
    const items: Item[] = [];
    const R = 3.05;
    builders.forEach((b, i) => {
      const g = b(p);
      const a = (i / builders.length) * Math.PI * 2;
      const y = [0.35, -0.5, 0.55, -0.35, 0.15][i];
      g.position.set(Math.cos(a) * R, y, Math.sin(a) * R * 0.55);
      g.scale.setScalar(0.92);
      orbit.add(g);
      items.push({ group: g, phase: i * 1.27, spin: 0.22 + i * 0.09, baseY: y });
    });

    // Containment shell
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.5, 1),
      new THREE.MeshBasicMaterial({
        color: p.shell,
        wireframe: true,
        transparent: true,
        opacity: dark ? 0.1 : 0.13,
      })
    );
    pivot.add(shell);

    // Drifting particles
    const COUNT = 190;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const rr = 3 + Math.random() * 3.6;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = rr * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = rr * Math.cos(ph) * 0.6;
      pos[i * 3 + 2] = rr * Math.sin(ph) * Math.sin(th);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: p.glow,
        size: 0.035,
        transparent: true,
        opacity: dark ? 0.75 : 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    pivot.add(dust);

    const pointer = new THREE.Vector2(0, 0);
    const target = new THREE.Vector2(0, 0);
    const onPointer = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      target.set(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        ((e.clientY - r.top) / r.height) * 2 - 1
      );
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let scrollY = 0;
    const onScroll = () => {
      scrollY = Math.min(1, window.scrollY / (window.innerHeight || 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.position.z = w / h < 1.15 ? 11.6 : 9.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(
      ([e]) => (visible = e.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      pointer.lerp(target, 0.055);
      pivot.rotation.x = THREE.MathUtils.lerp(
        pivot.rotation.x,
        pointer.y * 0.3 + scrollY * 0.35,
        0.08
      );
      pivot.rotation.y = THREE.MathUtils.lerp(
        pivot.rotation.y,
        pointer.x * 0.45,
        0.08
      );
      pivot.position.y = -scrollY * 0.9;

      orbit.rotation.y += dt * 0.16;
      shell.rotation.y -= dt * 0.05;
      shell.rotation.x += dt * 0.02;
      dust.rotation.y += dt * 0.035;

      items.forEach((it, i) => {
        it.group.position.y = it.baseY + Math.sin(t * 0.85 + it.phase) * 0.17;
        it.group.rotation.y -= dt * it.spin;
        it.group.rotation.x = Math.sin(t * 0.4 + it.phase) * 0.12;
        // counter-rotate so icons keep facing the camera-ish
        it.group.rotation.y -= 0;
        if (i === 0) {
          const ud = it.group.userData;
          const curve = ud.curve as THREE.CatmullRomCurve3;
          const bead = ud.bead as THREE.Mesh;
          const u = (t * 0.32) % 1;
          bead.position.copy(curve.getPointAt(u));
          const punch = 1 + Math.max(0, Math.sin(u * Math.PI * 2) * 0.4);
          bead.scale.setScalar(punch);
          const ring = ud.ring as THREE.Mesh;
          ring.rotation.z += dt * 0.4;
        }
        if (i === 4) {
          const core = it.group.userData.core as THREE.Mesh;
          core.rotation.x += dt * 0.9;
          core.rotation.z += dt * 0.6;
          const s = 1 + Math.sin(t * 2.2) * 0.09;
          core.scale.setScalar(s);
          (it.group.userData.shell as THREE.Mesh).rotation.y += dt * 0.35;
        }
      });

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount)
        mount.removeChild(renderer.domElement);
    };
  }, [dark]);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
