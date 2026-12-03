import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function PharaohModel3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.25, 5.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio IBL environment map so metallic gold PBR textures gleam naturally
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;

    // Warm Pharaonic 3-Point Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff5e4, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe8c2, 2.2);
    keyLight.position.set(3.2, 4.5, 4.5);
    scene.add(keyLight);

    const rimGold = new THREE.PointLight(0xf59e0b, 5.5, 16, 1.4);
    rimGold.position.set(-3.2, 2.2, -2.5);
    scene.add(rimGold);

    const rimCyan = new THREE.PointLight(0x22d3ee, 2.6, 16, 1.5);
    rimCyan.position.set(3.2, -0.5, -2.2);
    scene.add(rimCyan);

    // Root turntable group
    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    // Sleek 3D Gold Pedestal Ring beneath the character
    const pedGroup = new THREE.Group();
    pedGroup.position.set(0, -1.64, 0);
    modelPivot.add(pedGroup);

    const pedGoldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.018, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0xe5b84b,
        emissive: 0xb45309,
        emissiveIntensity: 0.35,
        metalness: 0.9,
        roughness: 0.2,
      })
    );
    pedGoldRing.rotation.x = Math.PI / 2;
    pedGroup.add(pedGoldRing);

    const pedOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.24, 0.008, 8, 72),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.38,
      })
    );
    pedOuterRing.rotation.x = Math.PI / 2;
    pedOuterRing.position.y = -0.05;
    pedGroup.add(pedOuterRing);

    // Load the real 3D GLB mesh
    const loader = new GLTFLoader();
    let loadedModel: THREE.Object3D | null = null;
    let disposed = false;

    loader.load(
      "/bassel-pharaoh.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Normalize scale & center cleanly on top of the pedestal
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.y, size.x, size.z, 0.001);
        const targetHeight = 3.25;
        const scale = targetHeight / maxDim;
        model.scale.setScalar(scale);

        // Recompute bounds after scaling so feet rest exactly on y = -1.62
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);

        model.position.x -= scaledCenter.x;
        model.position.z -= scaledCenter.z;
        model.position.y -= scaledBox.min.y + 1.62;

        // Enhance PBR material crispness
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = false;
            mesh.receiveShadow = false;
            if (mesh.material && "envMapIntensity" in mesh.material) {
              (mesh.material as THREE.MeshStandardMaterial).envMapIntensity = 1.05;
            }
          }
        });

        loadedModel = model;
        modelPivot.add(model);
        setLoadProgress(100);
        setLoaded(true);
      },
      (xhr) => {
        if (xhr.total > 0) {
          setLoadProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      () => {
        if (!disposed) setError(true);
      }
    );

    // === 360° DRAG ORBIT + CURSOR PARALLAX ===
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetYaw = 0;
    let targetPitch = 0.02;
    let currentYaw = 0;
    let currentPitch = 0.02;
    let pointerX = 0;
    let userHasDragged = false;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      userHasDragged = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetYaw += dx * 0.011;
        targetPitch = Math.max(-0.32, Math.min(0.32, targetPitch + dy * 0.005));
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
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 540;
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
      { threshold: 0.02 }
    );
    obs.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      // Gentle alive sway before the user drags; full 360° freedom once dragged
      const desiredYaw = userHasDragged
        ? targetYaw
        : Math.sin(t * 0.55) * 0.22 + pointerX * 0.28;

      currentYaw += (desiredYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;

      modelPivot.rotation.y = currentYaw;
      modelPivot.rotation.x = currentPitch;
      modelPivot.position.y = Math.sin(t * 1.4) * 0.05;

      pedOuterRing.rotation.z = t * 0.35;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      obs.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      if (loadedModel) {
        loadedModel.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const m = child as THREE.Mesh;
            m.geometry?.dispose();
            if (Array.isArray(m.material)) {
              m.material.forEach((mat) => mat.dispose());
            } else {
              m.material?.dispose();
            }
          }
        });
      }
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  if (error) {
    return (
      <div className="w-[300px] sm:w-[360px] h-[440px] flex items-center justify-center">
        <img
          src="/bassel-pharaoh-3d.webp"
          alt="Bassel Elbahnasy"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative group w-[320px] sm:w-[400px] md:w-[440px] h-[430px] sm:h-[500px] md:h-[540px] flex items-center justify-center">
      <div
        ref={containerRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing touch-none transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Sleek Golden Loading Indicator while 13MB GLB streams in */}
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-full border-2 border-amber-500/20 border-t-amber-400 animate-spin" />
          <span className="font-mono2 text-[11px] uppercase tracking-[0.24em] text-amber-300/90">
            Loading 3D Model · {loadProgress}%
          </span>
        </div>
      )}

      {/* Subtle 360° orbit hint */}
      {loaded && (
        <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 border border-amber-400/35 font-mono2 text-[9px] uppercase tracking-[0.22em] text-amber-200/85 opacity-70 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Drag to rotate 360°
        </span>
      )}
    </div>
  );
}
