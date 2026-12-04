"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050506");
    scene.fog = new THREE.FogExp2("#050506", 0.08);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 11);

    const warmKey = new THREE.PointLight("#ff7b29", 38, 22, 1.4);
    warmKey.position.set(3.5, 2.5, 4.5);
    scene.add(warmKey);

    const deepAmber = new THREE.PointLight("#b8430d", 24, 18, 1.4);
    deepAmber.position.set(-4.5, -2.5, 2.5);
    scene.add(deepAmber);

    const coolRim = new THREE.DirectionalLight("#00f0ff", 0.35);
    coolRim.position.set(-5, 4, -3);
    scene.add(coolRim);

    // Sculptural cluster of obsidian organic spheres echoing Frame 12's backdrop
    const cluster = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: "#110a07",
      roughness: 0.24,
      metalness: 0.72,
    });
    const sphereGeo = new THREE.SphereGeometry(1, 36, 36);

    const nodes = [
      { pos: [-2.2, 1.4, -1.2], scale: 1.55 },
      { pos: [-0.4, 2.3, -0.5], scale: 1.1 },
      { pos: [1.4, 0.9, 0.3], scale: 1.75 },
      { pos: [2.8, -0.8, -0.8], scale: 1.3 },
      { pos: [-1.1, -1.3, 0.4], scale: 1.45 },
      { pos: [0.4, -2.1, -1.5], scale: 1.25 },
      { pos: [3.6, 2.2, -2.4], scale: 0.95 },
      { pos: [-3.4, -0.4, -2.0], scale: 1.15 },
    ];

    const meshes = nodes.map((n) => {
      const m = new THREE.Mesh(sphereGeo, mat);
      m.position.set(n.pos[0], n.pos[1], n.pos[2]);
      m.scale.setScalar(n.scale);
      cluster.add(m);
      return { mesh: m, base: [...n.pos] as [number, number, number] };
    });

    scene.add(cluster);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    onResize();
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = () => {
      const t = prefersReducedMotion ? 0 : (performance.now() - startTime) * 0.001;
      cluster.rotation.y += ((pointerX * 0.18 + Math.sin(t * 0.16) * 0.12) - cluster.rotation.y) * 0.04;
      cluster.rotation.x += ((-pointerY * 0.12 + Math.cos(t * 0.14) * 0.08) - cluster.rotation.x) * 0.04;

      if (!prefersReducedMotion) {
        meshes.forEach((item, idx) => {
          item.mesh.position.y = item.base[1] + Math.sin(t * 0.45 + idx * 0.9) * 0.14;
        });
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      sphereGeo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-backdrop-canvas" aria-hidden="true" />;
}
