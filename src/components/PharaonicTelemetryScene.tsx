import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";

export function PharaonicTelemetryScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.9, 8.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xf59e0b, 3.2, 22);
    goldLight.position.set(4, 4, 5);
    scene.add(goldLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 2.0, 22);
    cyanLight.position.set(-5, -2, 4);
    scene.add(cyanLight);

    // Root telemetry monument group
    const monolithGroup = new THREE.Group();
    // Shift slightly right on wide screens to sit behind/between hero copy and portrait
    const updateGroupOffset = (w: number) => {
      monolithGroup.position.x = w >= 1024 ? 1.15 : 0;
      monolithGroup.position.y = w >= 1024 ? 0.15 : 0.45;
      monolithGroup.scale.setScalar(w >= 1024 ? 1 : 0.78);
    };
    updateGroupOffset(width);
    scene.add(monolithGroup);

    // 1. Main Great Pyramid (Obsidian core + Gold wireframe)
    const pyramidGeo = new THREE.ConeGeometry(1.75, 2.25, 4, 1);
    const pyramidCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0e17,
      metalness: 0.75,
      roughness: 0.28,
      transparent: true,
      opacity: 0.86,
      flatShading: true,
    });
    const pyramidCore = new THREE.Mesh(pyramidGeo, pyramidCoreMat);
    pyramidCore.position.y = -0.35;
    monolithGroup.add(pyramidCore);

    const pyramidEdges = new THREE.EdgesGeometry(pyramidGeo);
    const pyramidLineMat = new THREE.LineBasicMaterial({
      color: 0xd4a843,
      transparent: true,
      opacity: 0.88,
    });
    const pyramidWire = new THREE.LineSegments(pyramidEdges, pyramidLineMat);
    pyramidCore.add(pyramidWire);

    // 2. Levitating Golden Pyramidion (Capstone)
    const capstoneGeo = new THREE.ConeGeometry(0.46, 0.62, 4, 1);
    const capstoneMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.18,
      flatShading: true,
    });
    const capstone = new THREE.Mesh(capstoneGeo, capstoneMat);
    capstone.position.y = 1.25;
    monolithGroup.add(capstone);

    const capstoneWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(capstoneGeo),
      new THREE.LineBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 })
    );
    capstone.add(capstoneWire);

    // Inverted subtle lower reflection octahedron ghost
    const lowerGeo = new THREE.ConeGeometry(1.35, 1.4, 4, 1);
    const lowerWireMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.28,
    });
    const lowerGhost = new THREE.LineSegments(new THREE.EdgesGeometry(lowerGeo), lowerWireMat);
    lowerGhost.rotation.z = Math.PI;
    lowerGhost.position.y = -2.25;
    monolithGroup.add(lowerGhost);

    // 3. Orbital Astrolabe / LiDAR Gimbal Rings
    const ringMatGold = new THREE.MeshBasicMaterial({
      color: 0xd4a843,
      transparent: true,
      opacity: 0.42,
      wireframe: false,
    });
    const ringMatCyan = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.35,
    });
    const ringMatEmber = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.32,
    });

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.012, 8, 96), ringMatGold);
    outerRing.rotation.x = Math.PI * 0.42;
    monolithGroup.add(outerRing);

    const midRing = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.01, 8, 84), ringMatCyan);
    midRing.rotation.x = Math.PI * 0.62;
    midRing.rotation.y = Math.PI * 0.22;
    monolithGroup.add(midRing);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.008, 8, 72), ringMatEmber);
    innerRing.rotation.x = Math.PI * 0.25;
    innerRing.rotation.y = -Math.PI * 0.35;
    monolithGroup.add(innerRing);

    // Precision tick marks on outer ring
    const tickGroup = new THREE.Group();
    const tickMat = new THREE.LineBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.55,
    });
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const rInner = i % 3 === 0 ? 2.6 : 2.68;
      const rOuter = 2.86;
      const pts = [
        new THREE.Vector3(Math.cos(angle) * rInner, Math.sin(angle) * rInner, 0),
        new THREE.Vector3(Math.cos(angle) * rOuter, Math.sin(angle) * rOuter, 0),
      ];
      tickGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), tickMat));
    }
    outerRing.add(tickGroup);

    // Orbiting telemetry beacons on rings
    const beaconGeo = new THREE.OctahedronGeometry(0.08, 0);
    const beacon1 = new THREE.Mesh(
      beaconGeo,
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    beacon1.position.set(2.25, 0, 0);
    midRing.add(beacon1);

    const beacon2 = new THREE.Mesh(
      beaconGeo,
      new THREE.MeshBasicMaterial({ color: 0xf97316 })
    );
    beacon2.position.set(-1.85, 0, 0);
    innerRing.add(beacon2);

    // 4. Horizon Telemetry Grid Plane
    const gridHelper = new THREE.GridHelper(22, 28, 0xd4a843, 0x334155);
    gridHelper.position.y = -3.1;
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.14;
    });
    scene.add(gridHelper);

    // 5. Floating Gold Ember & Starlight Particles
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cGold = new THREE.Color(0xfbbf24);
    const cCyan = new THREE.Color(0x22d3ee);
    const cEmber = new THREE.Color(0xf97316);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      const pick = Math.random();
      const col = pick < 0.65 ? cGold : pick < 0.85 ? cEmber : cCyan;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Sync colors with Light / Dark mode
    const applyPalette = (isDark: boolean) => {
      if (isDark) {
        pyramidCoreMat.color.setHex(0x0b0e17);
        pyramidCoreMat.opacity = 0.88;
        pyramidLineMat.color.setHex(0xd4a843);
        pyramidLineMat.opacity = 0.9;
        capstoneMat.color.setHex(0xfbbf24);
        capstoneMat.emissive.setHex(0xd97706);
        ringMatGold.color.setHex(0xd4a843);
        ringMatGold.opacity = 0.42;
        ringMatCyan.color.setHex(0x22d3ee);
        ringMatCyan.opacity = 0.35;
        lowerWireMat.color.setHex(0x22d3ee);
        lowerWireMat.opacity = 0.28;
        particleMat.opacity = 0.72;
        gridMats.forEach((m) => (m.opacity = 0.14));
      } else {
        pyramidCoreMat.color.setHex(0xeae0cc);
        pyramidCoreMat.opacity = 0.72;
        pyramidLineMat.color.setHex(0x9a6412);
        pyramidLineMat.opacity = 0.75;
        capstoneMat.color.setHex(0xd97706);
        capstoneMat.emissive.setHex(0x92400e);
        ringMatGold.color.setHex(0xb47b1b);
        ringMatGold.opacity = 0.38;
        ringMatCyan.color.setHex(0x0e7490);
        ringMatCyan.opacity = 0.28;
        lowerWireMat.color.setHex(0x0e7490);
        lowerWireMat.opacity = 0.22;
        particleMat.opacity = 0.55;
        gridMats.forEach((m) => (m.opacity = 0.1));
      }
    };
    applyPalette(themeRef.current === "dark");

    // Pointer & Scroll tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // Resize handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupOffset(w);
    };
    window.addEventListener("resize", onResize);

    // Pause when offscreen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    let lastTheme = themeRef.current;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        applyPalette(lastTheme === "dark");
      }

      const elapsed = clock.getElapsedTime();
      const speed = prefersReducedMotion ? 0.12 : 1;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

      // Pyramid & levitating capstone motion
      pyramidCore.rotation.y = elapsed * 0.22 * speed + currentPointer.x * 0.35;
      capstone.rotation.y = -elapsed * 0.45 * speed;
      capstone.position.y = 1.25 + Math.sin(elapsed * 2.1 * speed) * 0.14;
      lowerGhost.rotation.y = -elapsed * 0.18 * speed;

      // Astrolabe gimbal rings
      outerRing.rotation.z = elapsed * 0.16 * speed;
      midRing.rotation.z = -elapsed * 0.28 * speed;
      midRing.rotation.x = Math.PI * 0.62 + Math.sin(elapsed * 0.5 * speed) * 0.12;
      innerRing.rotation.z = elapsed * 0.38 * speed;

      // Parallax tilt on monolith
      monolithGroup.rotation.x = currentPointer.y * 0.16 + scrollFactor * 0.25;
      monolithGroup.rotation.z = -currentPointer.x * 0.08;

      // Drift particles gently
      particles.rotation.y = elapsed * 0.03 * speed + currentPointer.x * 0.08;
      particles.rotation.x = currentPointer.y * 0.06;

      // Camera subtle breathing
      camera.position.x = currentPointer.x * 0.45;
      camera.position.y = 0.9 + currentPointer.y * 0.3 - scrollFactor * 0.65;
      camera.lookAt(monolithGroup.position.x * 0.35, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pyramidGeo.dispose();
      pyramidCoreMat.dispose();
      pyramidEdges.dispose();
      pyramidLineMat.dispose();
      capstoneGeo.dispose();
      capstoneMat.dispose();
      lowerGeo.dispose();
      lowerWireMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
