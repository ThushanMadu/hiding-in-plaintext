"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function dotTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  rg.addColorStop(0, "rgba(255,255,255,1)");
  rg.addColorStop(0.3, "rgba(255,206,165,.95)");
  rg.addColorStop(1, "rgba(255,206,165,0)");
  g.fillStyle = rg;
  g.beginPath();
  g.arc(32, 32, 32, 0, Math.PI * 2);
  g.fill();
  return new THREE.CanvasTexture(c);
}

function sph(lat: number, lon: number, r: number) {
  const p = (lat * Math.PI) / 180;
  const l = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(p) * Math.cos(l),
    r * Math.sin(p),
    r * Math.cos(p) * Math.sin(l),
  );
}

function GlobeScene() {
  const groupRef = useRef<THREE.Group>(null);
  const hotMatRef = useRef<THREE.PointsMaterial | null>(null);

  const group = useMemo(() => {
    const R = 3.0;
    const N = 2500;
    const tex = dotTexture();
    const g = new THREE.Group();
    g.rotation.z = 0.2;
    g.rotation.x = 0.12;

    // dotted sphere
    const pos: number[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = i * 2.399963;
      pos.push(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R);
    }
    const gm = new THREE.BufferGeometry();
    gm.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.add(
      new THREE.Points(
        gm,
        new THREE.PointsMaterial({
          size: 0.06,
          map: tex,
          transparent: true,
          depthWrite: false,
          color: 0xffb183,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        }),
      ),
    );

    // faint core
    g.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.92, 36, 36),
        new THREE.MeshBasicMaterial({ color: 0x160d08, transparent: true, opacity: 0.5 }),
      ),
    );

    // hot markers
    const hots: [number, number][] = [
      [20, 30], [-12, 118], [46, -80], [-28, -58], [52, 104], [6, -18],
    ];
    const hpos: number[] = [];
    hots.forEach((h) => {
      const v = sph(h[0], h[1], R * 1.015);
      hpos.push(v.x, v.y, v.z);
    });
    const hg = new THREE.BufferGeometry();
    hg.setAttribute("position", new THREE.Float32BufferAttribute(hpos, 3));
    const hotMat = new THREE.PointsMaterial({
      size: 0.34,
      map: tex,
      transparent: true,
      depthWrite: false,
      color: 0xff5a4d,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    hotMatRef.current = hotMat;
    g.add(new THREE.Points(hg, hotMat));

    // arcs
    const arc = (a: [number, number], b: [number, number]) => {
      const va = sph(a[0], a[1], R * 1.015);
      const vb = sph(b[0], b[1], R * 1.015);
      const mid = va.clone().add(vb).multiplyScalar(0.5).setLength(R * 1.55);
      const pts = new THREE.QuadraticBezierCurve3(va, mid, vb).getPoints(44);
      return new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({
          color: 0xff7a3c,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
        }),
      );
    };
    g.add(arc(hots[0], hots[2]));
    g.add(arc(hots[1], hots[4]));
    g.add(arc(hots[3], hots[0]));
    g.add(arc(hots[5], hots[1]));

    return g;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.1;
    if (hotMatRef.current)
      hotMatRef.current.opacity = 0.55 + Math.sin(state.clock.elapsedTime * 6) * 0.45;
  });

  return <primitive object={group} ref={groupRef} />;
}

export default function Globe() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9.4], fov: 32 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1} />
      <GlobeScene />
    </Canvas>
  );
}
