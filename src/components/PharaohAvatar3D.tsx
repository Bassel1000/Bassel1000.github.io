import { useEffect, useRef } from "react";
import * as THREE from "three";

export function PharaohAvatar3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // === STUDIO + DYNAMIC CURSOR-TRACKED 3D LIGHTING ===
    const ambient = new THREE.AmbientLight(0xfff5e4, 1.45);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xffd27d, 5.5, 16, 1.2);
    keyLight.position.set(2.2, 2.0, 3.8);
    scene.add(keyLight);

    const rimGold = new THREE.PointLight(0xf59e0b, 4.2, 14, 1.3);
    rimGold.position.set(-2.8, 1.4, -1.6);
    scene.add(rimGold);

    const rimCyan = new THREE.PointLight(0x22d3ee, 2.2, 14, 1.4);
    rimCyan.position.set(2.8, -0.8, -1.2);
    scene.add(rimCyan);

    // Root interactive 3D stage group
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // === 1. HIGH-DENSITY 3D DEPTH-DISPLACED SCULPTED AVATAR MESH ===
    const loader = new THREE.TextureLoader();
    const colorTex = loader.load("/bassel-nemes-cutout.webp");
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.anisotropy = 4;

    const depthTex = loader.load("/bassel-nemes-depth.webp");

    // 768x1144 aspect ratio -> 2.48 x 3.70 units
    const avatarGeo = new THREE.PlaneGeometry(2.52, 3.75, 144, 210);
    const avatarMat = new THREE.MeshStandardMaterial({
      map: colorTex,
      displacementMap: depthTex,
      displacementScale: 0.44,
      displacementBias: -0.08,
      bumpMap: depthTex,
      bumpScale: 0.04,
      transparent: true,
      alphaTest: 0.12,
      roughness: 0.56,
      metalness: 0.16,
      side: THREE.DoubleSide,
    });
    const avatarMesh = new THREE.Mesh(avatarGeo, avatarMat);
    avatarMesh.position.y = 0.08;
    stageGroup.add(avatarMesh);

    // Subtle dark golden silhouette backplate so rotating to steep angles looks solid
    const backGeo = new THREE.PlaneGeometry(2.52, 3.75, 48, 72);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x1a140d,
      alphaMap: colorTex,
      transparent: true,
      alphaTest: 0.15,
      metalness: 0.75,
      roughness: 0.35,
      side: THREE.BackSide,
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.position.set(0, 0.08, -0.02);
    stageGroup.add(backMesh);

    // === 2. ROTATING 3D GOLDEN ASTROLABE SUN-DISK HALO BEHIND SHOULDERS ===
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 0.72, -0.58);
    stageGroup.add(haloGroup);

    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xe5b84b,
      emissive: 0xb45309,
      emissiveIntensity: 0.35,
      metalness: 0.88,
      roughness: 0.22,
    });
    const cyanRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
    });

    const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.018, 12, 96), goldRingMat);
    haloGroup.add(outerHalo);

    const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.01, 10, 84), cyanRingMat);
    haloGroup.add(innerHalo);

    // Degree tick notches around the golden sun-disk halo
    const tickMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
    const tickGeo = new THREE.BoxGeometry(0.015, 0.08, 0.015);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, tickMat);
      tick.position.set(Math.cos(a) * 1.06, Math.sin(a) * 1.06, 0);
      tick.rotation.z = a + Math.PI / 2;
      haloGroup.add(tick);
    }

    // === 3. FLOATING 3D OBSIDIAN & GOLD PEDESTAL BENEATH SANDALS ===
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, -1.78, 0.05);
    stageGroup.add(pedestalGroup);

    const pedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.12, 0.14, 32),
      new THREE.MeshStandardMaterial({
        color: 0x101219,
        metalness: 0.75,
        roughness: 0.28,
      })
    );
    pedestalGroup.add(pedBase);

    const pedGoldTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.98, 0.022, 10, 64),
      goldRingMat
    );
    pedGoldTrim.rotation.x = Math.PI / 2;
    pedGoldTrim.position.y = 0.07;
    pedestalGroup.add(pedGoldTrim);

    const pedOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.01, 8, 72),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.45,
      })
    );
    pedOuterRing.rotation.x = Math.PI / 2;
    pedOuterRing.position.y = -0.04;
    pedestalGroup.add(pedOuterRing);

    // === 4. ORBITING 3D GOLDEN EMBER PARTICLES (FRONT + BACK Z-DEPTH) ===
    const particleCount = 70;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.95 + Math.random() * 1.15;
      pPos[i * 3] = Math.cos(angle) * radius;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 3.6;
      pPos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
    });
    const embers = new THREE.Points(pGeo, pMat);
    stageGroup.add(embers);

    // === INTERACTION: CURSOR PARALLAX + DRAG TO ROTATE IN 3D ===
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragYaw = Math.max(-0.68, Math.min(0.68, dragYaw + dx * 0.008));
        dragPitch = Math.max(-0.28, Math.min(0.28, dragPitch + dy * 0.005));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let isVisible = true;
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    obs.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      // Gently spring drag offset back toward neutral when released
      if (!isDragging) {
        dragYaw *= 0.94;
        dragPitch *= 0.94;
      }

      const targetYaw = Math.max(-0.72, Math.min(0.72, pointerX * 0.28 + dragYaw));
      const targetPitch = Math.max(-0.3, Math.min(0.3, -pointerY * 0.12 + dragPitch));

      stageGroup.rotation.y += (targetYaw - stageGroup.rotation.y) * 0.09;
      stageGroup.rotation.x += (targetPitch - stageGroup.rotation.x) * 0.09;

      // Subtle levitation breathing
      stageGroup.position.y = Math.sin(t * 1.4) * 0.06;

      // Rotate golden halo & pedestal rings
      outerHalo.rotation.z = t * 0.22;
      innerHalo.rotation.z = -t * 0.35;
      pedOuterRing.rotation.z = t * 0.4;
      embers.rotation.y = t * 0.18;

      // Cursor-tracked golden specular key light gliding across the 3D relief
      keyLight.position.x = 2.0 * pointerX + Math.sin(t * 0.8) * 0.6;
      keyLight.position.y = 1.6 + pointerY * 1.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      colorTex.dispose();
      depthTex.dispose();
      avatarGeo.dispose();
      avatarMat.dispose();
      backGeo.dispose();
      backMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative group w-[300px] sm:w-[360px] md:w-[410px] h-[420px] sm:h-[490px] md:h-[530px] flex items-center justify-center">
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
      />
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/55 border border-amber-400/30 font-mono2 text-[9px] uppercase tracking-[0.22em] text-amber-200/75 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Drag to orbit 3D
      </span>
    </div>
  );
}
