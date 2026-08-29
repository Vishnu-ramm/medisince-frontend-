import { useEffect, useRef } from "react";
import * as THREE from "three";
import { palette } from "./palette";
import { zones, type Zone } from "./mapData";

type Props = {
  dark: boolean;
  focusId: string | null;
  onHover: (id: string | null, x: number, y: number) => void;
};

function roundedBoxGeo(w: number, h: number, d: number, r: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  const rr = Math.min(r, w / 2 - 0.01, d / 2 - 0.01);
  shape.moveTo(x + rr, y);
  shape.lineTo(x + w - rr, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + rr);
  shape.lineTo(x + w, y + d - rr);
  shape.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
  shape.lineTo(x + rr, y + d);
  shape.quadraticCurveTo(x, y + d, x, y + d - rr);
  shape.lineTo(x, y + rr);
  shape.quadraticCurveTo(x, y, x + rr, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 2,
    curveSegments: 6,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export default function HospitalMap({ dark, focusId, onHover }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const focusRef = useRef<string | null>(focusId);
  const hoverCb = useRef(onHover);
  focusRef.current = focusId;
  hoverCb.current = onHover;

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;

    const p = palette(dark);
    const colorOf: Record<Zone["color"], number> = {
      blue: p.blue,
      teal: p.teal,
      crimson: p.crimson,
      amber: p.amber,
      violet: p.violet,
    };

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 200);
    camera.position.set(18, 16, 18);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.55 : 1.0));
    const key = new THREE.DirectionalLight(0xffffff, dark ? 1.0 : 1.7);
    key.position.set(9, 15, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    const cam = key.shadow.camera as THREE.OrthographicCamera;
    cam.left = -16; cam.right = 16; cam.top = 14; cam.bottom = -14;
    cam.near = 1; cam.far = 60;
    scene.add(key);
    const rim = new THREE.DirectionalLight(p.teal, dark ? 1.5 : 0.5);
    rim.position.set(-10, 6, -8);
    scene.add(rim);

    const world = new THREE.Group();
    world.position.x = -0.9;
    scene.add(world);

    // Campus slab
    const slab = new THREE.Mesh(
      roundedBoxGeo(16.4, 0.34, 11.4, 0.5),
      new THREE.MeshStandardMaterial({
        color: p.slab,
        roughness: 0.85,
        metalness: 0.02,
      })
    );
    slab.position.y = -0.34;
    slab.receiveShadow = true;
    world.add(slab);

    const grid = new THREE.GridHelper(
      16,
      32,
      dark ? 0x1d3a5c : 0xc6d9ee,
      dark ? 0x122539 : 0xd9e6f4
    );
    grid.position.y = 0.005;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = dark ? 0.5 : 0.75;
    world.add(grid);

    type Block = {
      zone: Zone;
      mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
      glow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
      props: THREE.Group;
      t: number;
    };
    const blocks: Block[] = [];
    const pickables: THREE.Object3D[] = [];

    zones.forEach((z) => {
      const c = colorOf[z.color];
      const g = new THREE.Group();
      g.position.set(z.x, 0, z.z);

      const mat = new THREE.MeshStandardMaterial({
        color: dark ? c : new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.55),
        roughness: 0.42,
        metalness: 0.12,
        emissive: new THREE.Color(c),
        emissiveIntensity: dark ? 0.12 : 0.03,
        transparent: true,
        opacity: dark ? 0.92 : 0.97,
      });
      const mesh = new THREE.Mesh(roundedBoxGeo(z.w, z.h, z.d, 0.22), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.zoneId = z.id;
      g.add(mesh);

      // footprint glow ring
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(z.w + 0.5, z.d + 0.5),
        new THREE.MeshBasicMaterial({
          color: c,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.y = 0.012;
      g.add(glow);

      // rooftop detail
      const cap = new THREE.Mesh(
        roundedBoxGeo(z.w * 0.42, 0.06, z.d * 0.32, 0.08),
        new THREE.MeshStandardMaterial({
          color: c,
          emissive: new THREE.Color(c),
          emissiveIntensity: dark ? 0.9 : 0.25,
          roughness: 0.3,
        })
      );
      cap.position.set(z.w * 0.16, z.h + 0.01, -z.d * 0.22);
      g.add(cap);

      // beds / props
      const props = new THREE.Group();
      if (z.beds) {
        const bedGeo = roundedBoxGeo(0.3, 0.1, 0.46, 0.05);
        const bedMat = new THREE.MeshStandardMaterial({
          color: dark ? 0xdff2ff : 0xffffff,
          emissive: new THREE.Color(p.glow),
          emissiveIntensity: dark ? 0.35 : 0.05,
          roughness: 0.35,
        });
        const { rows, cols } = z.beds;
        for (let r = 0; r < rows; r++) {
          for (let cIdx = 0; cIdx < cols; cIdx++) {
            const b = new THREE.Mesh(bedGeo, bedMat);
            b.position.set(
              -z.w / 2 + 0.45 + (cIdx * (z.w - 0.9)) / Math.max(1, cols - 1),
              z.h + 0.05,
              -z.d / 2 + 0.5 + (r * (z.d - 1.0)) / Math.max(1, rows - 1)
            );
            b.castShadow = true;
            props.add(b);
          }
        }
      }
      g.add(props);

      world.add(g);
      blocks.push({ zone: z, mesh, glow, props, t: 0 });
      pickables.push(mesh);
    });

    // ambulance-style light beam on emergency
    const beacon = new THREE.PointLight(p.crimson, dark ? 14 : 8, 8);
    beacon.position.set(0.5, 2.2, -3.2);
    world.add(beacon);

    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let hovered: string | null = null;

    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      ndc.set(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1
      );
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(pickables, false)[0];
      const id = hit ? (hit.object.userData.zoneId as string) : null;
      if (id !== hovered) {
        hovered = id;
        renderer.domElement.style.cursor = id ? "pointer" : "default";
      }
      const lx = e.clientX - r.left;
      const flip = lx > r.width - 240;
      hoverCb.current(id, flip ? lx - 224 : lx + 16, e.clientY - r.top);
    };
    const onLeave = () => {
      hovered = null;
      hoverCb.current(null, 0, 0);
      renderer.domElement.style.cursor = "default";
    };
    mount.addEventListener("pointermove", onMove);
    mount.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      const aspect = w / h;
      const frustum = aspect < 1.5 ? 8.6 : 7.4;
      camera.left = -frustum * aspect;
      camera.right = frustum * aspect;
      camera.top = frustum;
      camera.bottom = -frustum;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0;
    let intro = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;
      intro = Math.min(1, intro + dt * 0.55);
      const ease = 1 - Math.pow(1 - intro, 3);

      world.rotation.y = (1 - ease) * 0.35;

      blocks.forEach((b, i) => {
        const active = hovered === b.zone.id || focusRef.current === b.zone.id;
        b.t = THREE.MathUtils.lerp(b.t, active ? 1 : 0, 0.12);
        const stagger = Math.min(1, Math.max(0, ease * blocks.length - i * 0.55));
        const rise = 1 - Math.pow(1 - stagger, 3);
        const y = (rise - 1) * 1.6 + b.t * 0.42;
        b.mesh.position.y = y;
        b.props.position.y = y;
        b.mesh.material.emissiveIntensity =
          (dark ? 0.12 : 0.03) + b.t * (dark ? 1.05 : 0.5);
        b.mesh.material.opacity = (dark ? 0.92 : 0.97) * rise;
        b.glow.material.opacity = b.t * (dark ? 0.3 : 0.22);
        b.glow.scale.setScalar(1 + b.t * 0.06);
      });

      beacon.intensity =
        (dark ? 10 : 6) + Math.abs(Math.sin(time * 1.6)) * (dark ? 12 : 6);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mount.removeEventListener("pointermove", onMove);
      mount.removeEventListener("pointerleave", onLeave);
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

  return <div ref={host} className="absolute inset-0" />;
}
