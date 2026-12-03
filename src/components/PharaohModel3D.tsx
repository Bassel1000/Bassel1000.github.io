import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Hand, MessageSquare, Sparkles } from "lucide-react";

type AvatarVariant = "hero" | "origin";
type AnimName = "idle" | "salute" | "talking";

interface PharaohModel3DProps {
  variant?: AvatarVariant;
}

// Module-level ArrayBuffer cache so the 1.39MB GLB is only fetched ONCE across Hero & Origin
let cachedGlbPromise: Promise<ArrayBuffer> | null = null;

function fetchCachedGlb(onProgress?: (pct: number) => void): Promise<ArrayBuffer> {
  if (cachedGlbPromise) {
    onProgress?.(95);
    return cachedGlbPromise;
  }

  cachedGlbPromise = new Promise<ArrayBuffer>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/animations/bassel-avatar.glb", true);
    xhr.responseType = "arraybuffer";
    xhr.onprogress = (ev) => {
      if (ev.lengthComputable && ev.total > 0) {
        onProgress?.(Math.min(99, Math.round((ev.loaded / ev.total) * 100)));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response as ArrayBuffer);
      } else {
        cachedGlbPromise = null;
        reject(new Error(`Failed to fetch GLB: ${xhr.status}`));
      }
    };
    xhr.onerror = () => {
      cachedGlbPromise = null;
      reject(new Error("Network error fetching GLB"));
    };
    xhr.send();
  });

  return cachedGlbPromise;
}

export function PharaohModel3D({ variant = "hero" }: PharaohModel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [activeAnim, setActiveAnim] = useState<AnimName>(
    variant === "origin" ? "talking" : "salute"
  );

  const playAnimRef = useRef<((name: AnimName) => void) | null>(null);

  const handlePlayAnim = (name: AnimName) => {
    setActiveAnim(name);
    playAnimRef.current?.(name);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || (variant === "hero" ? 440 : 380);
    const height = container.clientHeight || (variant === "hero" ? 540 : 480);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, variant === "hero" ? 0.22 : 0.3, variant === "hero" ? 5.65 : 5.2);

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
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // Studio IBL environment so gold Nemes, Usekh collar, and bracers gleam
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.78;

    // 3-Point Warm Pharaonic Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff5e4, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe8c2, 2.25);
    keyLight.position.set(3.2, 4.5, 4.8);
    scene.add(keyLight);

    const rimGold = new THREE.PointLight(0xf59e0b, 5.8, 16, 1.35);
    rimGold.position.set(-3.2, 2.2, -2.5);
    scene.add(rimGold);

    const rimCyan = new THREE.PointLight(0x22d3ee, 2.6, 16, 1.45);
    rimCyan.position.set(3.2, -0.4, -2.2);
    scene.add(rimCyan);

    // Root turntable group
    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    // Sleek 3D Gold & Cyan Pedestal Rings beneath feet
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

    // Load PBR WebP Textures (437 KB total, flipY = true for FBX-origin UVs)
    const texLoader = new THREE.TextureLoader();
    const diffuseTex = texLoader.load("/animations/textures/diffuse.webp");
    diffuseTex.colorSpace = THREE.SRGBColorSpace;
    diffuseTex.anisotropy = 4;

    const normalTex = texLoader.load("/animations/textures/normal.webp");
    const metallicTex = texLoader.load("/animations/textures/metallic.webp");
    const roughnessTex = texLoader.load("/animations/textures/roughness.webp");

    const pbrMaterial = new THREE.MeshStandardMaterial({
      map: diffuseTex,
      normalMap: normalTex,
      normalScale: new THREE.Vector2(0.85, 0.85),
      metalnessMap: metallicTex,
      metalness: 0.92,
      roughnessMap: roughnessTex,
      roughness: 0.95,
      envMapIntensity: 1.15,
    });

    // Animation Mixer & Actions
    let mixer: THREE.AnimationMixer | null = null;
    const actions: Partial<Record<AnimName, THREE.AnimationAction>> = {};
    let currentAction: THREE.AnimationAction | null = null;
    let loadedModel: THREE.Object3D | null = null;
    let disposed = false;

    const crossfadeTo = (name: AnimName, duration = 0.45) => {
      const next = actions[name];
      if (!next) return;
      if (currentAction === next) {
        if (name === "salute") next.reset().play();
        return;
      }

      next.reset();
      if (name === "salute") {
        next.setLoop(THREE.LoopOnce, 1);
        next.clampWhenFinished = false;
      } else {
        next.setLoop(THREE.LoopRepeat, Infinity);
      }
      next.play();

      if (currentAction) {
        currentAction.crossFadeTo(next, duration, true);
      }
      currentAction = next;
    };

    playAnimRef.current = (name: AnimName) => crossfadeTo(name, 0.4);

    // Parse Meshopt-compressed 1.39MB GLB containing all 3 animations
    const gltfLoader = new GLTFLoader();
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    fetchCachedGlb((pct) => {
      if (!disposed) setLoadProgress(pct);
    })
      .then((buf) => {
        if (disposed) return;
        gltfLoader.parse(
          buf.slice(0),
          "",
          (gltf) => {
            if (disposed) return;
            const baseModel = gltf.scene;

            baseModel.traverse((child) => {
              if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                mesh.material = pbrMaterial;
                mesh.frustumCulled = false;
              }
            });

            // Normalize scale & ground feet on pedestal
            const box = new THREE.Box3().setFromObject(baseModel);
            const size = new THREE.Vector3();
            box.getSize(size);
            const maxDim = Math.max(size.y, size.x, size.z, 0.001);
            const scale = 3.22 / maxDim;
            baseModel.scale.setScalar(scale);

            const scaledBox = new THREE.Box3().setFromObject(baseModel);
            const scaledCenter = new THREE.Vector3();
            scaledBox.getCenter(scaledCenter);
            baseModel.position.x -= scaledCenter.x;
            baseModel.position.z -= scaledCenter.z;
            baseModel.position.y -= scaledBox.min.y + 1.62;

            loadedModel = baseModel;
            modelPivot.add(baseModel);

            mixer = new THREE.AnimationMixer(baseModel);
            gltf.animations.forEach((clip) => {
              const key = clip.name.toLowerCase() as AnimName;
              if (key === "idle" || key === "salute" || key === "talking") {
                actions[key] = mixer!.clipAction(clip);
              }
            });

            mixer.addEventListener("finished", (ev) => {
              if (ev.action === actions.salute) {
                const fallback: AnimName = variant === "origin" ? "talking" : "idle";
                setActiveAnim(fallback);
                crossfadeTo(fallback, 0.5);
              }
            });

            if (variant === "hero") {
              if (actions.salute) {
                setActiveAnim("salute");
                crossfadeTo("salute", 0.15);
              } else if (actions.idle) {
                setActiveAnim("idle");
                crossfadeTo("idle", 0.15);
              }
            } else {
              if (actions.talking) {
                setActiveAnim("talking");
                crossfadeTo("talking", 0.15);
              } else if (actions.idle) {
                setActiveAnim("idle");
                crossfadeTo("idle", 0.15);
              }
            }

            setLoadProgress(100);
            setLoaded(true);
          },
          () => {
            if (!disposed) setError(true);
          }
        );
      })
      .catch(() => {
        if (!disposed) setError(true);
      });

    // === 360° DRAG ORBIT + SUBTLE CURSOR PARALLAX ===
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetYaw = variant === "origin" ? 0.14 : 0;
    let targetPitch = 0.02;
    let currentYaw = targetYaw;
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
        targetPitch = Math.max(-0.3, Math.min(0.3, targetPitch + dy * 0.005));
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

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      if (mixer) {
        mixer.update(dt);
      }

      const desiredYaw = userHasDragged
        ? targetYaw
        : (variant === "origin" ? 0.14 : 0) + pointerX * 0.22;

      currentYaw += (desiredYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;

      modelPivot.rotation.y = currentYaw;
      modelPivot.rotation.x = currentPitch;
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
      if (mixer) mixer.stopAllAction();
      if (loadedModel) {
        loadedModel.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            (child as THREE.Mesh).geometry?.dispose();
          }
        });
      }
      diffuseTex.dispose();
      normalTex.dispose();
      metallicTex.dispose();
      roughnessTex.dispose();
      pbrMaterial.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [variant]);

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

  const sizeClass =
    variant === "hero"
      ? "w-[320px] sm:w-[400px] md:w-[440px] h-[430px] sm:h-[500px] md:h-[540px]"
      : "w-full h-[460px] sm:h-[500px]";

  return (
    <div className={`relative group flex items-center justify-center ${sizeClass}`}>
      <div
        ref={containerRef}
        className={`w-full h-full cursor-grab active:cursor-grabbing touch-none transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Compact Golden Loading Ring (only visible for a fraction of a second now!) */}
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5">
          <div className="w-11 h-11 rounded-full border-2 border-amber-500/20 border-t-amber-400 animate-spin" />
          <span className="font-mono2 text-[10px] uppercase tracking-[0.22em] text-amber-400/85">
            {loadProgress}%
          </span>
        </div>
      )}

      {/* Interactive Animation & Orbit Controls */}
      {loaded && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
          {variant === "hero" ? (
            <>
              <button
                type="button"
                onClick={() => handlePlayAnim("salute")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono2 text-[9px] uppercase tracking-widest border transition-all ${
                  activeAnim === "salute"
                    ? "bg-amber-500 text-stone-950 border-amber-400 font-bold"
                    : "bg-black/65 border-amber-400/35 text-amber-200 hover:bg-amber-500/25"
                }`}
              >
                <Hand size={10} /> Salute
              </button>
              <span className="pointer-events-none px-2.5 py-1 rounded-full bg-black/55 border border-amber-400/25 font-mono2 text-[9px] uppercase tracking-[0.18em] text-amber-200/75 whitespace-nowrap">
                Drag 360°
              </span>
            </>
          ) : (
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-black/70 backdrop-blur-md border border-amber-400/35">
              {(
                [
                  { id: "talking", label: "Talking", icon: MessageSquare },
                  { id: "idle", label: "Idle", icon: Sparkles },
                  { id: "salute", label: "Salute", icon: Hand },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handlePlayAnim(btn.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono2 text-[9px] uppercase tracking-wider transition-all ${
                    activeAnim === btn.id
                      ? "bg-amber-500 text-stone-950 font-bold"
                      : "text-amber-200/85 hover:text-amber-200"
                  }`}
                >
                  <btn.icon size={10} /> {btn.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
