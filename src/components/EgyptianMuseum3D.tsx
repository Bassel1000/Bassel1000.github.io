import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Compass,
  Maximize2,
  Minimize2,
  Move,
  RotateCcw,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import {
  universityExhibit,
  museumExhibits,
  type MuseumExhibit,
} from "@/data/museum";

interface EgyptianMuseum3DProps {
  onInspect: (exhibit: MuseumExhibit) => void;
}

const WING_Z_STOPS: { id: string; label: string; z: number }[] = [
  { id: "university", label: "KSIU Altar", z: 10.2 },
  { id: "internships", label: "Internships", z: -3.5 },
  { id: "competitions-honors", label: "Competitions", z: -13.5 },
  { id: "ai-data", label: "AI & Data", z: -26.0 },
  { id: "robotics-hardware", label: "Robotics", z: -55.5 },
  { id: "cybersecurity", label: "Cybersecurity", z: -78.5 },
  { id: "cloud-engineering", label: "Cloud & Fabric", z: -96.5 },
];

// Generate procedural sandstone / hieroglyphic frieze texture on an offscreen canvas
function createHieroglyphFriezeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#1a1510";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top & bottom gold trim bands
  ctx.fillStyle = "#d4a843";
  ctx.fillRect(0, 6, canvas.width, 5);
  ctx.fillRect(0, canvas.height - 11, canvas.width, 5);

  ctx.fillStyle = "rgba(212, 168, 67, 0.25)";
  ctx.fillRect(0, 18, canvas.width, 2);
  ctx.fillRect(0, canvas.height - 20, canvas.width, 2);

  // Subtle carved hieroglyphs
  const glyphs = "𓇳  𓋹  𓁹  𓆣  𓊽  𓆃  𓏛  𓍯  𓊹  𓌃  𓇳  𓋹  𓁹  𓆣";
  ctx.font = "46px 'Segoe UI Historic', 'Noto Sans Egyptian Hieroglyphs', serif";
  ctx.fillStyle = "rgba(212, 168, 67, 0.52)";
  ctx.textBaseline = "middle";
  ctx.fillText(glyphs, 24, canvas.height / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(16, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Generate polished obsidian & gold inlaid temple floor texture
function createTempleFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0e0c0a";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle sandstone/basalt tiles
  ctx.strokeStyle = "rgba(212, 168, 67, 0.16)";
  ctx.lineWidth = 2;
  const step = 128;
  for (let x = 0; x <= 512; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Subtle gold diamonds at tile intersections
  ctx.fillStyle = "rgba(212, 168, 67, 0.35)";
  for (let x = 0; x <= 512; x += step) {
    for (let y = 0; y <= 512; y += step) {
      ctx.beginPath();
      ctx.moveTo(x, y - 6);
      ctx.lineTo(x + 6, y);
      ctx.lineTo(x, y + 6);
      ctx.lineTo(x - 6, y);
      ctx.closePath();
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 48);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Generate warm sandstone temple wall texture
function createSandstoneWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#1c1610");
  grad.addColorStop(0.5, "#261d14");
  grad.addColorStop(1, "#14100b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Stone block mortar seams
  ctx.strokeStyle = "rgba(212, 168, 67, 0.08)";
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    const offset = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function EgyptianMuseum3D({ onInspect }: EgyptianMuseum3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const onInspectRef = useRef(onInspect);
  onInspectRef.current = onInspect;

  const [hoveredExhibit, setHoveredExhibit] = useState<MuseumExhibit | null>(null);
  const [activeStop, setActiveStop] = useState("university");
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Camera navigation target ref so UI buttons can smoothly glide the camera
  const navTargetRef = useRef<{ z: number; yaw: number; pitch: number } | null>(null);

  const teleportTo = (id: string, z: number) => {
    setActiveStop(id);
    navTargetRef.current = { z, yaw: 0, pitch: -0.04 };
  };

  const toggleFullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090705);
    scene.fog = new THREE.FogExp2(0x0a0806, 0.024);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 160);
    camera.position.set(0, 2.15, 10.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // === LIGHTING ===
    const ambient = new THREE.AmbientLight(0xffefd5, 0.62);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xfde68a, 0x1c140d, 0.55);
    scene.add(hemi);

    // Camera-attached warm museum lantern so every exhibit ahead is richly illuminated
    const lantern = new THREE.PointLight(0xffd27d, 4.2, 26, 1.3);
    lantern.position.set(0, 2.8, 10.2);
    scene.add(lantern);

    // Dedicated golden spotlight on the KSIU Entrance Altar
    const altarLight = new THREE.SpotLight(0xfbbf24, 10, 22, Math.PI / 5, 0.5, 1);
    altarLight.position.set(0, 7.2, 7.2);
    altarLight.target.position.set(0, 1.8, 5.2);
    scene.add(altarLight);
    scene.add(altarLight.target);

    // === HALL DIMENSIONS ===
    const HALL_W = 13.6;
    const HALL_H = 7.4;
    const HALL_START_Z = 14;
    const HALL_END_Z = -132;
    const HALL_LEN = HALL_START_Z - HALL_END_Z;
    const HALL_CENTER_Z = (HALL_START_Z + HALL_END_Z) / 2;

    const floorTex = createTempleFloorTexture();
    const wallTex = createSandstoneWallTexture();
    const friezeTex = createHieroglyphFriezeTexture();

    // Floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_LEN),
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.42,
        metalness: 0.35,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, HALL_CENTER_Z);
    scene.add(floor);

    // Golden Carpet Runner down the center
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, HALL_LEN - 4),
      new THREE.MeshStandardMaterial({
        color: 0x24170c,
        roughness: 0.8,
        metalness: 0.15,
      })
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.006, HALL_CENTER_Z);
    scene.add(runner);

    // Runner gold trim strips
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xd4a843,
      metalness: 0.85,
      roughness: 0.25,
    });
    [-1.34, 1.34].forEach((x) => {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.08, HALL_LEN - 4), trimMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(x, 0.008, HALL_CENTER_Z);
      scene.add(strip);
    });

    // Ceiling (Deep Starry Temple Vault)
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_LEN),
      new THREE.MeshStandardMaterial({
        color: 0x0b0908,
        roughness: 0.9,
      })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, HALL_H, HALL_CENTER_Z);
    scene.add(ceiling);

    // Left & Right Sandstone Walls
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.88,
      metalness: 0.08,
    });
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, HALL_H), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-HALL_W / 2, HALL_H / 2, HALL_CENTER_Z);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, HALL_H), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(HALL_W / 2, HALL_H / 2, HALL_CENTER_Z);
    scene.add(rightWall);

    // Hieroglyphic Frieze Bands along upper walls
    const friezeMat = new THREE.MeshStandardMaterial({
      map: friezeTex,
      roughness: 0.65,
      metalness: 0.25,
    });
    const leftFrieze = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, 1.05), friezeMat);
    leftFrieze.rotation.y = Math.PI / 2;
    leftFrieze.position.set(-HALL_W / 2 + 0.02, HALL_H - 0.85, HALL_CENTER_Z);
    scene.add(leftFrieze);

    const rightFrieze = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, 1.05), friezeMat);
    rightFrieze.rotation.y = -Math.PI / 2;
    rightFrieze.position.set(HALL_W / 2 - 0.02, HALL_H - 0.85, HALL_CENTER_Z);
    scene.add(rightFrieze);

    // Back Sanctuary Wall
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_H),
      new THREE.MeshStandardMaterial({ color: 0x16110c, roughness: 0.85 })
    );
    backWall.position.set(0, HALL_H / 2, HALL_END_Z);
    scene.add(backWall);

    // === EGYPTIAN PAPYRUS COLUMNS + GOLDEN BRAZIERS ===
    const colShaftGeo = new THREE.CylinderGeometry(0.36, 0.44, HALL_H - 1.1, 14);
    const colCapGeo = new THREE.CylinderGeometry(0.68, 0.36, 0.72, 14);
    const colBaseGeo = new THREE.BoxGeometry(1.15, 0.38, 1.15);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x2c2218,
      roughness: 0.78,
      metalness: 0.12,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a843,
      metalness: 0.88,
      roughness: 0.22,
    });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const flameMeshes: THREE.Mesh[] = [];
    const brazierBowlGeo = new THREE.CylinderGeometry(0.28, 0.14, 0.24, 10);
    const flameGeo = new THREE.ConeGeometry(0.18, 0.45, 7);

    for (let z = 10; z >= HALL_END_Z + 4; z -= 8.8) {
      [-4.6, 4.6].forEach((x) => {
        const colGroup = new THREE.Group();
        colGroup.position.set(x, 0, z);

        const base = new THREE.Mesh(colBaseGeo, stoneMat);
        base.position.y = 0.19;
        colGroup.add(base);

        const shaft = new THREE.Mesh(colShaftGeo, stoneMat);
        shaft.position.y = (HALL_H - 1.1) / 2 + 0.35;
        colGroup.add(shaft);

        const goldRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.41, 0.04, 8, 20),
          goldMat
        );
        goldRing.rotation.x = Math.PI / 2;
        goldRing.position.y = HALL_H - 1.15;
        colGroup.add(goldRing);

        const cap = new THREE.Mesh(colCapGeo, goldMat);
        cap.position.y = HALL_H - 0.55;
        colGroup.add(cap);

        // Mounted Torch Brazier facing inward
        const inward = x < 0 ? 0.62 : -0.62;
        const bowl = new THREE.Mesh(brazierBowlGeo, goldMat);
        bowl.position.set(inward, 3.0, 0);
        colGroup.add(bowl);

        const flame = new THREE.Mesh(flameGeo, flameMat);
        flame.position.set(inward, 3.32, 0);
        colGroup.add(flame);
        flameMeshes.push(flame);

        const flameCore = new THREE.Mesh(
          new THREE.ConeGeometry(0.09, 0.26, 6),
          flameCoreMat
        );
        flameCore.position.set(inward, 3.24, 0);
        colGroup.add(flameCore);

        scene.add(colGroup);
      });
    }

    // === TEXTURE LOADER & INTERACTIVE EXHIBITS ===
    const loader = new THREE.TextureLoader();
    const clickableMeshes: THREE.Mesh[] = [];
    const frameMaterials = new Map<string, THREE.MeshStandardMaterial>();

    // Helper to build a framed museum exhibit
    const createExhibitFrame = (
      exhibit: MuseumExhibit,
      w: number,
      h: number,
      isAltar = false
    ) => {
      const group = new THREE.Group();

      const frameMat = new THREE.MeshStandardMaterial({
        color: isAltar ? 0xfbbf24 : 0xd4a843,
        emissive: 0x000000,
        emissiveIntensity: 0,
        metalness: 0.86,
        roughness: 0.22,
      });
      frameMaterials.set(exhibit.id, frameMat);

      // Outer gilded frame
      const outer = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, h + 0.22, 0.12), frameMat);
      group.add(outer);

      // Certificate artwork canvas
      const artMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.05,
      });

      loader.load(exhibit.image, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        artMat.map = tex;
        artMat.needsUpdate = true;
      });

      const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), artMat);
      artPlane.position.z = 0.068;
      artPlane.userData = { exhibit };
      group.add(artPlane);
      clickableMeshes.push(artPlane);

      // Overhead warm gallery light bar
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.55, 0.05, 0.14),
        new THREE.MeshBasicMaterial({ color: 0xfde68a })
      );
      lamp.position.set(0, h / 2 + 0.24, 0.18);
      group.add(lamp);

      return group;
    };

    // 1. GRAND ENTRANCE ALTAR — EXHIBIT EX-00 (KING SALMAN INTERNATIONAL UNIVERSITY)
    const altarGroup = new THREE.Group();
    altarGroup.position.set(0, 0, 5.2);

    // Stepped obsidian & gold pedestal
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.28, 2.2), stoneMat);
    step1.position.y = 0.14;
    altarGroup.add(step1);

    const step2 = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.28, 1.65), stoneMat);
    step2.position.y = 0.42;
    altarGroup.add(step2);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.85, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x110e0b, roughness: 0.4, metalness: 0.5 })
    );
    plinth.position.y = 0.98;
    altarGroup.add(plinth);

    const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.06, 0.96), goldMat);
    plinthTrim.position.y = 1.42;
    altarGroup.add(plinthTrim);

    // Flanking miniature golden obelisks on the altar
    [-1.65, 1.65].forEach((ox) => {
      const obShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 1.65, 4), stoneMat);
      obShaft.position.set(ox, 1.1, 0.15);
      obShaft.rotation.y = Math.PI / 4;
      altarGroup.add(obShaft);

      const obTip = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 4), goldMat);
      obTip.position.set(ox, 2.03, 0.15);
      obTip.rotation.y = Math.PI / 4;
      altarGroup.add(obTip);
    });

    // KSIU Degree Monumental Frame
    const ksiuFrame = createExhibitFrame(universityExhibit, 2.55, 1.9, true);
    ksiuFrame.position.set(0, 2.52, 0.05);
    ksiuFrame.rotation.x = -0.08;
    altarGroup.add(ksiuFrame);

    scene.add(altarGroup);

    // 2. ALL 57 GALLERY EXHIBITS LINING LEFT & RIGHT TEMPLE WALLS
    const WALL_X = HALL_W / 2 - 0.16;
    const START_GALLERY_Z = -2.2;
    const SPACING_Z = 4.35;

    museumExhibits.forEach((exhibit, idx) => {
      const isLeft = idx % 2 === 0;
      const pairIndex = Math.floor(idx / 2);
      const z = START_GALLERY_Z - pairIndex * SPACING_Z;

      const frame = createExhibitFrame(exhibit, 2.65, 1.95, false);
      frame.position.set(isLeft ? -WALL_X : WALL_X, 2.55, z);
      frame.rotation.y = isLeft ? Math.PI / 2 : -Math.PI / 2;
      scene.add(frame);
    });

    // === FLOATING GOLDEN TEMPLE DUST MOTES ===
    const moteCount = 340;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * (HALL_W - 1.5);
      motePositions[i * 3 + 1] = 0.4 + Math.random() * (HALL_H - 1.2);
      motePositions[i * 3 + 2] = HALL_END_Z + Math.random() * HALL_LEN;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // === INTERACTION: WALK + LOOK + RAYCAST CLICK ===
    let camX = 0;
    let camZ = 10.2;
    let yaw = 0;
    let pitch = -0.04;
    let targetYaw = 0;
    let targetPitch = -0.04;

    const keys = new Set<string>();
    let isDragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-9, -9);
    let currentHoveredId: string | null = null;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      updatePointer(e.clientX, e.clientY);
      navTargetRef.current = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragDistance += Math.hypot(dx, dy);
        lastX = e.clientX;
        lastY = e.clientY;
        targetYaw += dx * 0.0042;
        targetPitch = Math.max(-0.42, Math.min(0.42, targetPitch + dy * 0.0032));
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && dragDistance < 7) {
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits[0]?.object?.userData?.exhibit) {
          onInspectRef.current(hits[0].object.userData.exhibit as MuseumExhibit);
        }
      }
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      // Allow walking forward/backward with scroll wheel inside canvas
      e.preventDefault();
      navTargetRef.current = null;
      camZ += e.deltaY * 0.009;
      camZ = Math.max(HALL_END_Z + 4, Math.min(11.6, camZ));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      keys.add(e.key.toLowerCase());
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 560;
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
      const elapsed = clock.getElapsedTime();

      // Keyboard walking
      const moveSpeed = 7.5 * dt;
      const turnSpeed = 1.65 * dt;
      if (keys.has("w") || keys.has("arrowup")) {
        navTargetRef.current = null;
        camZ -= Math.cos(yaw) * moveSpeed;
        camX -= Math.sin(yaw) * moveSpeed;
      }
      if (keys.has("s") || keys.has("arrowdown")) {
        navTargetRef.current = null;
        camZ += Math.cos(yaw) * moveSpeed;
        camX += Math.sin(yaw) * moveSpeed;
      }
      if (keys.has("a")) {
        navTargetRef.current = null;
        camX -= Math.cos(yaw) * moveSpeed * 0.75;
      }
      if (keys.has("d")) {
        navTargetRef.current = null;
        camX += Math.cos(yaw) * moveSpeed * 0.75;
      }
      if (keys.has("arrowleft")) targetYaw += turnSpeed;
      if (keys.has("arrowright")) targetYaw -= turnSpeed;

      // Smooth teleport glide
      if (navTargetRef.current) {
        camZ += (navTargetRef.current.z - camZ) * 0.08;
        camX += (0 - camX) * 0.08;
        targetYaw += (navTargetRef.current.yaw - targetYaw) * 0.1;
        targetPitch += (navTargetRef.current.pitch - targetPitch) * 0.1;
        if (Math.abs(navTargetRef.current.z - camZ) < 0.08) {
          navTargetRef.current = null;
        }
      }

      // Gently guide camera around the KSIU entrance altar (z = 5.2) so it never clips
      camZ = Math.max(HALL_END_Z + 4, Math.min(11.6, camZ));
      camX = Math.max(-3.6, Math.min(3.6, camX));
      if (camZ > 2.8 && camZ < 7.6 && Math.abs(camX) < 2.2) {
        const pushSide = camX >= 0 ? 2.35 : -2.35;
        // Only sidestep when moving past the altar (z < 7.2)
        if (camZ < 7.2) {
          camX += (pushSide - camX) * 0.14;
        }
      }

      yaw += (targetYaw - yaw) * 0.12;
      pitch += (targetPitch - pitch) * 0.12;

      camera.position.set(camX, 2.15 + Math.sin(elapsed * 1.4) * 0.02, camZ);
      camera.rotation.order = "YXZ";
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;

      lantern.position.set(camX, 3.1, camZ - 1.2);

      // Flicker torch flames
      flameMeshes.forEach((f, idx) => {
        const flick = 0.88 + Math.sin(elapsed * 9 + idx * 1.7) * 0.14;
        f.scale.set(1, flick, 1);
      });

      // Drift golden dust motes
      motes.position.y = Math.sin(elapsed * 0.5) * 0.18;

      // Raycast hover highlight
      if (!isDragging) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        const hitExhibit = (hits[0]?.object?.userData?.exhibit as MuseumExhibit) || null;
        const hitId = hitExhibit?.id ?? null;

        if (hitId !== currentHoveredId) {
          if (currentHoveredId) {
            const prevMat = frameMaterials.get(currentHoveredId);
            if (prevMat) {
              prevMat.emissive.setHex(0x000000);
              prevMat.emissiveIntensity = 0;
            }
          }
          if (hitId) {
            const nextMat = frameMaterials.get(hitId);
            if (nextMat) {
              nextMat.emissive.setHex(0xf59e0b);
              nextMat.emissiveIntensity = 0.75;
            }
          }
          currentHoveredId = hitId;
          dom.style.cursor = hitId ? "pointer" : "grab";
          setHoveredExhibit(hitExhibit);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      floorTex.dispose();
      wallTex.dispose();
      friezeTex.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`relative rounded-2xl overflow-hidden border border-amber-500/40 bg-[#090705] shadow-2xl ${
        isFullscreen ? "w-screen h-screen rounded-none" : "w-full"
      }`}
    >
      {/* Top Temple HUD Bar */}
      <div className="absolute top-0 inset-x-0 z-20 px-4 py-3 bg-gradient-to-b from-black/85 via-black/45 to-transparent flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2.5 pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono2 text-[11px] uppercase tracking-[0.18em] text-amber-200 font-semibold">
            3D ANCIENT EGYPTIAN HALL OF RECORDS · 58 EXHIBITS
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => teleportTo("university", 10.2)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 border border-amber-400/35 text-[11px] font-mono2 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
            title="Return to KSIU Entrance Altar"
          >
            <RotateCcw size={12} /> Reset
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 border border-amber-400/35 text-[11px] font-mono2 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
          >
            {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>
        </div>
      </div>

      {/* 3D WebGL Temple Viewport */}
      <div
        ref={mountRef}
        className={`w-full cursor-grab active:cursor-grabbing ${
          isFullscreen ? "h-full" : "h-[520px] sm:h-[600px]"
        }`}
      />

      {/* Live Raycasted Exhibit Plaque HUD on Hover */}
      {hoveredExhibit && (
        <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-20 max-w-md w-[90%] rounded-xl bg-black/85 backdrop-blur-md border border-amber-400/55 px-4 py-3 shadow-2xl">
          <div className="flex items-center justify-between gap-2 font-mono2 text-[10px] uppercase tracking-widest text-amber-400">
            <span>
              {hoveredExhibit.catalogNo} · {hoveredExhibit.issuer}
            </span>
            <span className="inline-flex items-center gap-1 text-cyan-300 shrink-0">
              <ZoomIn size={11} /> Click to Inspect
            </span>
          </div>
          <div className="mt-1 font-display text-sm font-bold text-stone-50">
            {hoveredExhibit.title}
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {hoveredExhibit.skills.slice(0, 5).map((s) => (
              <span
                key={s}
                className="font-mono2 text-[10px] px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/35 text-amber-200"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Wing Teleport & Controls Bar */}
      <div className="absolute bottom-0 inset-x-0 z-20 px-4 py-3 bg-gradient-to-t from-black/90 via-black/65 to-transparent space-y-2">
        {/* Wing Quick-Glide Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {WING_Z_STOPS.map((stop) => (
            <button
              key={stop.id}
              type="button"
              onClick={() => teleportTo(stop.id, stop.z)}
              className={`px-2.5 py-1 rounded-lg font-mono2 text-[10px] uppercase tracking-wider transition-all ${
                activeStop === stop.id
                  ? "bg-amber-500 text-stone-950 font-bold shadow"
                  : "bg-black/70 border border-amber-400/30 text-amber-200/90 hover:border-amber-400 hover:text-amber-200"
              }`}
            >
              {stop.label}
            </button>
          ))}
        </div>

        {/* Controls Legend */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono2 text-[10px] text-stone-400">
          <span className="inline-flex items-center gap-1">
            <Move size={11} className="text-amber-400" /> Drag to Look Around
          </span>
          <span className="inline-flex items-center gap-1">
            <Compass size={11} className="text-amber-400" /> Scroll or W/A/S/D to Walk Hall
          </span>
          <span className="inline-flex items-center gap-1">
            <Sparkles size={11} className="text-amber-400" /> Click Any Frame on the Wall to Inspect
          </span>
        </div>
      </div>
    </div>
  );
}
