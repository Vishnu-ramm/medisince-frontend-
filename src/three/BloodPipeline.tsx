import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { palette } from "./palette";

const STAGES = ["Available", "Reserved", "Issued", "Transfused"] as const;

type Props = { dark: boolean };

export default function BloodPipeline({ dark }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [labels, setLabels] = useState<
    { label: string; x: number; y: number; idx: number }[]
  >([]);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;

    const p = palette(dark);
    const stageColors = [p.teal, p.amber, p.blue, p.crimson];

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 2, 0.1, 100);
    camera.position.set(0, 3.1, 9.4);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.6 : 1.05));
    const key = new THREE.DirectionalLight(0xffffff, dark ? 1.0 : 1.5);
    key.position.set(3, 7, 6);
    scene.add(key);
    const l1 = new THREE.PointLight(p.crimson, dark ? 20 : 10, 22);
    l1.position.set(4, 2, 3);
    scene.add(l1);
    const l2 = new THREE.PointLight(p.teal, dark ? 18 : 9, 22);
    l2.position.set(-4.5, 2, 3);
    scene.add(l2);

    const world = new THREE.Group();
    world.rotation.y = -0.12;
    scene.add(world);

    // Conveyor path
    const SPAN = 7.4;
    const curve = new THREE.CatmullRomCurve3(
      Array.from({ length: 30 }, (_, i) => {
        const t = i / 29;
        const x = -SPAN + t * SPAN * 2;
        return new THREE.Vector3(
          x,
          Math.sin(t * Math.PI * 2) * 0.16,
          Math.sin(t * Math.PI) * 0.5
        );
      })
    );

    const railMat = new THREE.MeshStandardMaterial({
      color: dark ? 0x14273f : 0xdbe8f7,
      roughness: 0.5,
      metalness: 0.2,
    });
    const track = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 200, 0.4, 10, false),
      new THREE.MeshStandardMaterial({
        color: dark ? 0x0d1a2c : 0xe7f0fa,
        roughness: 0.75,
        metalness: 0.05,
        transparent: true,
        opacity: dark ? 0.85 : 0.95,
      })
    );
    track.position.y = -0.52;
    world.add(track);

    [0.42, -0.42].forEach((off) => {
      const railCurve = new THREE.CatmullRomCurve3(
        curve.getPoints(60).map((v) => new THREE.Vector3(v.x, v.y - 0.16, v.z + off))
      );
      const rail = new THREE.Mesh(
        new THREE.TubeGeometry(railCurve, 140, 0.035, 8, false),
        railMat
      );
      world.add(rail);
    });

    // Stage gates
    const gates: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[] = [];
    const gatePositions = [0.06, 0.36, 0.64, 0.94];
    gatePositions.forEach((u, i) => {
      const pt = curve.getPointAt(u);
      const g = new THREE.Group();
      g.position.copy(pt);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.66, 0.045, 10, 48),
        new THREE.MeshStandardMaterial({
          color: stageColors[i],
          emissive: new THREE.Color(stageColors[i]),
          emissiveIntensity: dark ? 0.9 : 0.35,
          roughness: 0.3,
          metalness: 0.25,
        })
      );
      ring.rotation.y = Math.PI / 2;
      g.add(ring);
      gates.push(ring);

      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.075, 1.5, 12),
        new THREE.MeshStandardMaterial({
          color: dark ? 0x25415f : 0xc3d6ea,
          roughness: 0.5,
          metalness: 0.3,
        })
      );
      post.position.y = -0.9;
      g.add(post);
      world.add(g);
    });

    // Blood units
    const COUNT = 26;
    const vialGeo = new THREE.CapsuleGeometry(0.13, 0.3, 6, 14);
    const capGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.07, 14);
    type Unit = { grp: THREE.Group; body: THREE.MeshStandardMaterial; u: number; speed: number };
    const units: Unit[] = [];
    for (let i = 0; i < COUNT; i++) {
      const grp = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: stageColors[0],
        emissive: new THREE.Color(stageColors[0]),
        emissiveIntensity: dark ? 0.6 : 0.2,
        roughness: 0.25,
        metalness: 0.1,
      });
      const body = new THREE.Mesh(vialGeo, bodyMat);
      const cap = new THREE.Mesh(
        capGeo,
        new THREE.MeshStandardMaterial({
          color: dark ? 0xd7ecff : 0xffffff,
          roughness: 0.3,
          metalness: 0.2,
        })
      );
      cap.position.y = 0.24;
      grp.add(body, cap);
      grp.rotation.z = Math.PI / 2;
      world.add(grp);
      units.push({
        grp,
        body: bodyMat,
        u: i / COUNT,
        speed: 0.036 + (i % 4) * 0.0022,
      });
    }

    const projectLabels = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      const out = gatePositions.map((u, i) => {
        const v = curve.getPointAt(u).clone();
        v.applyMatrix4(world.matrixWorld);
        v.y += 1.0;
        v.project(camera);
        return {
          label: STAGES[i],
          idx: i,
          x: ((v.x + 1) / 2) * w,
          y: ((1 - v.y) / 2) * h,
        };
      });
      setLabels(out);
    };

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.position.z = w / h < 1.6 ? 11.5 : 9.4;
      camera.updateProjectionMatrix();
      camera.lookAt(0, 0.1, 0);
      renderer.setSize(w, h, false);
      world.updateMatrixWorld(true);
      projectLabels();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(mount);

    const tmpC = new THREE.Color();
    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      units.forEach((un, i) => {
        un.u = (un.u + un.speed * dt * 1.6) % 1;
        const pt = curve.getPointAt(un.u);
        un.grp.position.set(pt.x, pt.y + 0.22 + Math.sin(t * 3 + i) * 0.012, pt.z);
        un.grp.rotation.x += dt * 1.4;

        // colour blends between the two nearest stage gates
        const seg = Math.min(3, Math.floor(un.u * 4));
        const next = Math.min(3, seg + 1);
        const local = un.u * 4 - seg;
        const blend = THREE.MathUtils.smoothstep(local, 0.55, 0.95);
        tmpC.set(stageColors[seg]).lerp(new THREE.Color(stageColors[next]), blend);
        un.body.color.copy(tmpC);
        un.body.emissive.copy(tmpC);

        const fade = Math.min(1, Math.min(un.u, 1 - un.u) * 14);
        un.grp.scale.setScalar(0.55 + fade * 0.45);
      });

      gates.forEach((g, i) => {
        g.rotation.z += dt * (0.45 + i * 0.12);
        g.material.emissiveIntensity =
          (dark ? 0.7 : 0.28) + Math.abs(Math.sin(t * 1.3 + i * 0.8)) * 0.5;
      });

      world.rotation.y = -0.12 + Math.sin(t * 0.22) * 0.05;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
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

  const tone = ["var(--c-teal)", "var(--c-amber)", "var(--c-blue)", "var(--c-crimson)"];

  return (
    <div ref={host} className="absolute inset-0">
      {labels.map((l) => (
        <div
          key={l.label}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase backdrop-blur-md"
          style={{
            left: l.x,
            top: l.y,
            color: tone[l.idx],
            borderColor: "var(--c-brd)",
            background: "var(--c-glass)",
          }}
        >
          {l.label}
        </div>
      ))}
    </div>
  );
}
