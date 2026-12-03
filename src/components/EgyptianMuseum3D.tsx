import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  ArrowDown,
  ArrowLeft,
  Compass,
  DoorOpen,
  LayoutGrid,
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
  onSwitchToCatalog: () => void;
}

const WING_Z_STOPS: { id: string; label: string; z: number }[] = [
  { id: "university", label: "KSIU Altar", z: 10.4 },
  { id: "internships", label: "Internships", z: -3.5 },
  { id: "competitions-honors", label: "Competitions", z: -13.5 },
  { id: "ai-data", label: "AI & Data", z: -26.0 },
  { id: "robotics-hardware", label: "Robotics", z: -55.5 },
  { id: "cybersecurity", label: "Cybersecurity", z: -78.5 },
  { id: "cloud-engineering", label: "Cloud & Fabric", z: -96.5 },
];

// Rich carved Egyptian hieroglyphic frieze with gold + lapis lazuli bands
function createHieroglyphFriezeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 180;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#5c442a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Lapis lazuli royal blue & gold top/bottom borders
  ctx.fillStyle = "#16365c";
  ctx.fillRect(0, 0, canvas.width, 22);
  ctx.fillRect(0, canvas.height - 22, canvas.width, 22);

  ctx.fillStyle = "#f2c96b";
  ctx.fillRect(0, 22, canvas.width, 6);
  ctx.fillRect(0, canvas.height - 28, canvas.width, 6);

  // Subtle carved block lines
  ctx.strokeStyle = "rgba(42, 27, 14, 0.35)";
  ctx.lineWidth = 2;
  for (let x = 0; x < canvas.width; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 28);
    ctx.lineTo(x, canvas.height - 28);
    ctx.stroke();
  }

  // Carved glowing gold hieroglyphs
  const glyphs = "𓇳   𓋹   𓁹   𓆣   𓊽   𓆃   𓏛   𓍯   𓊹   𓌃   𓇳   𓋹";
  ctx.font = "54px 'Segoe UI Historic', 'Noto Sans Egyptian Hieroglyphs', serif";
  ctx.fillStyle = "#f4cd74";
  ctx.textBaseline = "middle";
  ctx.fillText(glyphs, 28, canvas.height / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(16, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Warm travertine limestone & gold-inlaid temple floor
function createTempleFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#4b3926";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle warm stone tile variations
  const step = 128;
  for (let x = 0; x < 512; x += step) {
    for (let y = 0; y < 512; y += step) {
      const shade = ((x + y) / step) % 2 === 0 ? "#57432d" : "#493724";
      ctx.fillStyle = shade;
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }

  // Gold grout lines
  ctx.strokeStyle = "rgba(235, 190, 92, 0.35)";
  ctx.lineWidth = 2;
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

  // Gold diamond inlays at corners
  ctx.fillStyle = "#e6b852";
  for (let x = 0; x <= 512; x += step) {
    for (let y = 0; y <= 512; y += step) {
      ctx.beginPath();
      ctx.moveTo(x, y - 7);
      ctx.lineTo(x + 7, y);
      ctx.lineTo(x, y + 7);
      ctx.lineTo(x - 7, y);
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

// Warm golden-ochre sandstone temple wall with masonry seams & wainscoting
function createSandstoneWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#7c5f3d");
  grad.addColorStop(0.55, "#8e6e48");
  grad.addColorStop(0.84, "#6b5032");
  grad.addColorStop(1, "#4a3621");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Carved stone masonry joints
  ctx.strokeStyle = "rgba(48, 32, 16, 0.35)";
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

  // Lower gold dado molding band
  ctx.fillStyle = "#e0b354";
  ctx.fillRect(0, 412, 512, 7);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(22, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function EgyptianMuseum3D({
  onInspect,
  onSwitchToCatalog,
}: EgyptianMuseum3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const onInspectRef = useRef(onInspect);
  onInspectRef.current = onInspect;

  const [isEntered, setIsEntered] = useState(false);
  const isEnteredRef = useRef(isEntered);
  isEnteredRef.current = isEntered;

  const [hoveredExhibit, setHoveredExhibit] = useState<MuseumExhibit | null>(null);
  const [activeStop, setActiveStop] = useState("university");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const navTargetRef = useRef<{ z: number; yaw: number; pitch: number } | null>(null);

  const teleportTo = (id: string, z: number) => {
    setActiveStop(id);
    navTargetRef.current = { z, yaw: 0, pitch: -0.04 };
  };

  const enterMuseum = () => {
    setIsEntered(true);
    setHoveredExhibit(null);
  };

  const exitMuseum = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    setIsEntered(false);
    setHoveredExhibit(null);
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

  // Lock page scroll while inside immersive entered mode
  useEffect(() => {
    if (!isEntered) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        setIsEntered(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onEsc);
    };
  }, [isEntered]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Trigger resize when toggling between inline portal and full-viewport entered mode
  useEffect(() => {
    const t = setTimeout(() => window.dispatchEvent(new Event("resize")), 40);
    return () => clearTimeout(t);
  }, [isEntered]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x21180f);
    scene.fog = new THREE.FogExp2(0x231910, 0.0115);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 180);
    camera.position.set(0, 2.25, 10.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    // === BRIGHT, WARM GOLDEN MUSEUM LIGHTING ===
    const ambient = new THREE.AmbientLight(0xffe8c2, 1.38);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xfff3d1, 0x5c3e1e, 1.12);
    scene.add(hemi);

    const sunDir = new THREE.DirectionalLight(0xffe0a3, 1.15);
    sunDir.position.set(4, 14, 12);
    scene.add(sunDir);

    // Camera-attached warm museum fill lantern
    const lantern = new THREE.PointLight(0xffe09e, 3.8, 36, 1.1);
    lantern.position.set(0, 3.4, 10.4);
    scene.add(lantern);

    // Distributed overhead golden temple lights down the entire hall
    [6, -16, -40, -64, -88, -112].forEach((lz) => {
      const hallLight = new THREE.PointLight(0xffcc70, 3.2, 34, 1.2);
      hallLight.position.set(0, 6.2, lz);
      scene.add(hallLight);
    });

    // Dedicated golden spotlight on the KSIU Entrance Altar
    const altarLight = new THREE.SpotLight(0xfde68a, 12, 24, Math.PI / 4.5, 0.45, 1);
    altarLight.position.set(0, 7.4, 7.6);
    altarLight.target.position.set(0, 2.2, 5.2);
    scene.add(altarLight);
    scene.add(altarLight.target);

    // === HALL DIMENSIONS ===
    const HALL_W = 14.2;
    const HALL_H = 7.8;
    const HALL_START_Z = 15;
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
        roughness: 0.46,
        metalness: 0.22,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, HALL_CENTER_Z);
    scene.add(floor);

    // Royal Crimson & Gold Center Runner
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, HALL_LEN - 4),
      new THREE.MeshStandardMaterial({
        color: 0x4a1914,
        roughness: 0.82,
        metalness: 0.1,
      })
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.008, HALL_CENTER_Z);
    scene.add(runner);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe5b84b,
      metalness: 0.82,
      roughness: 0.24,
    });
    const lapisMat = new THREE.MeshStandardMaterial({
      color: 0x173d6b,
      metalness: 0.35,
      roughness: 0.45,
    });

    [-1.4, 1.4].forEach((x) => {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.1, HALL_LEN - 4), goldMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(x, 0.01, HALL_CENTER_Z);
      scene.add(strip);
    });

    // Warm Coffered Ceiling with Glowing Golden Skylight Strip
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_LEN),
      new THREE.MeshStandardMaterial({
        color: 0x3b2a19,
        roughness: 0.85,
      })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, HALL_H, HALL_CENTER_Z);
    scene.add(ceiling);

    // Luminous Clerestory Skylight Runner along the ceiling center
    const skylight = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, HALL_LEN - 6),
      new THREE.MeshBasicMaterial({
        color: 0xffe9b3,
        transparent: true,
        opacity: 0.32,
      })
    );
    skylight.rotation.x = Math.PI / 2;
    skylight.position.set(0, HALL_H - 0.02, HALL_CENTER_Z);
    scene.add(skylight);

    // Left & Right Warm Sandstone Walls
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.82,
      metalness: 0.06,
    });
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, HALL_H), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-HALL_W / 2, HALL_H / 2, HALL_CENTER_Z);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, HALL_H), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(HALL_W / 2, HALL_H / 2, HALL_CENTER_Z);
    scene.add(rightWall);

    // Carved Hieroglyphic Frieze Bands along upper walls
    const friezeMat = new THREE.MeshStandardMaterial({
      map: friezeTex,
      roughness: 0.6,
      metalness: 0.2,
    });
    const leftFrieze = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, 1.15), friezeMat);
    leftFrieze.rotation.y = Math.PI / 2;
    leftFrieze.position.set(-HALL_W / 2 + 0.03, HALL_H - 0.9, HALL_CENTER_Z);
    scene.add(leftFrieze);

    const rightFrieze = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, 1.15), friezeMat);
    rightFrieze.rotation.y = -Math.PI / 2;
    rightFrieze.position.set(HALL_W / 2 - 0.03, HALL_H - 0.9, HALL_CENTER_Z);
    scene.add(rightFrieze);

    // Back Sanctuary Wall
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_H),
      new THREE.MeshStandardMaterial({ color: 0x5c4328, roughness: 0.8 })
    );
    backWall.position.set(0, HALL_H / 2, HALL_END_Z);
    scene.add(backWall);

    // === WARM LIMESTONE PAPYRUS COLUMNS + CEILING ARCHITRAVES + BRAZIERS ===
    const colShaftGeo = new THREE.CylinderGeometry(0.38, 0.48, HALL_H - 1.15, 16);
    const colCapGeo = new THREE.CylinderGeometry(0.74, 0.38, 0.78, 16);
    const colBaseGeo = new THREE.BoxGeometry(1.22, 0.4, 1.22);
    const beamGeo = new THREE.BoxGeometry(HALL_W - 0.4, 0.45, 0.65);

    const sandstoneColMat = new THREE.MeshStandardMaterial({
      color: 0xa68256,
      roughness: 0.72,
      metalness: 0.08,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x3b2c1d,
      roughness: 0.65,
      metalness: 0.18,
    });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });

    const flameMeshes: THREE.Mesh[] = [];
    const brazierBowlGeo = new THREE.CylinderGeometry(0.3, 0.15, 0.26, 10);
    const flameGeo = new THREE.ConeGeometry(0.2, 0.48, 7);

    for (let z = 10; z >= HALL_END_Z + 4; z -= 8.8) {
      // Transverse stone ceiling beam with gold sun-disk medallion
      const beam = new THREE.Mesh(beamGeo, darkStoneMat);
      beam.position.set(0, HALL_H - 0.25, z);
      scene.add(beam);

      const sunDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 20), goldMat);
      sunDisk.rotation.x = Math.PI / 2;
      sunDisk.position.set(0, HALL_H - 0.25, z + 0.34);
      scene.add(sunDisk);

      [-4.85, 4.85].forEach((x) => {
        const colGroup = new THREE.Group();
        colGroup.position.set(x, 0, z);

        const base = new THREE.Mesh(colBaseGeo, darkStoneMat);
        base.position.y = 0.2;
        colGroup.add(base);

        const shaft = new THREE.Mesh(colShaftGeo, sandstoneColMat);
        shaft.position.y = (HALL_H - 1.15) / 2 + 0.38;
        colGroup.add(shaft);

        // Lapis & Gold decorative neck bands
        const lapisBand = new THREE.Mesh(
          new THREE.CylinderGeometry(0.41, 0.41, 0.24, 16),
          lapisMat
        );
        lapisBand.position.y = HALL_H - 1.35;
        colGroup.add(lapisBand);

        const goldRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.43, 0.045, 8, 20),
          goldMat
        );
        goldRing.rotation.x = Math.PI / 2;
        goldRing.position.y = HALL_H - 1.18;
        colGroup.add(goldRing);

        const cap = new THREE.Mesh(colCapGeo, goldMat);
        cap.position.y = HALL_H - 0.56;
        colGroup.add(cap);

        // Mounted Torch Brazier facing inward
        const inward = x < 0 ? 0.66 : -0.66;
        const bowl = new THREE.Mesh(brazierBowlGeo, goldMat);
        bowl.position.set(inward, 3.1, 0);
        colGroup.add(bowl);

        const flame = new THREE.Mesh(flameGeo, flameMat);
        flame.position.set(inward, 3.44, 0);
        colGroup.add(flame);
        flameMeshes.push(flame);

        const flameCore = new THREE.Mesh(
          new THREE.ConeGeometry(0.1, 0.28, 6),
          flameCoreMat
        );
        flameCore.position.set(inward, 3.35, 0);
        colGroup.add(flameCore);

        scene.add(colGroup);
      });
    }

    // === TEXTURE LOADER & INTERACTIVE EXHIBITS ===
    const loader = new THREE.TextureLoader();
    const clickableMeshes: THREE.Mesh[] = [];
    const frameMaterials = new Map<string, THREE.MeshStandardMaterial>();

    const createExhibitFrame = (
      exhibit: MuseumExhibit,
      w: number,
      h: number,
      isAltar = false
    ) => {
      const group = new THREE.Group();

      const frameMat = new THREE.MeshStandardMaterial({
        color: isAltar ? 0xfbbf24 : 0xdba93f,
        emissive: 0x000000,
        emissiveIntensity: 0,
        metalness: 0.84,
        roughness: 0.22,
      });
      frameMaterials.set(exhibit.id, frameMat);

      const outer = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, h + 0.24, 0.14), frameMat);
      group.add(outer);

      const artMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.04,
      });

      loader.load(exhibit.image, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        artMat.map = tex;
        artMat.needsUpdate = true;
      });

      const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), artMat);
      artPlane.position.z = 0.078;
      artPlane.userData = { exhibit };
      group.add(artPlane);
      clickableMeshes.push(artPlane);

      // Overhead warm gallery light fixture
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.58, 0.06, 0.16),
        new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
      );
      lamp.position.set(0, h / 2 + 0.26, 0.18);
      group.add(lamp);

      return group;
    };

    // 1. GRAND ENTRANCE ALTAR — EXHIBIT EX-00 (KING SALMAN INTERNATIONAL UNIVERSITY)
    const altarGroup = new THREE.Group();
    altarGroup.position.set(0, 0, 5.2);

    const step1 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.28, 2.3), sandstoneColMat);
    step1.position.y = 0.14;
    altarGroup.add(step1);

    const step2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.28, 1.7), darkStoneMat);
    step2.position.y = 0.42;
    altarGroup.add(step2);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.88, 0.92), darkStoneMat);
    plinth.position.y = 1.0;
    altarGroup.add(plinth);

    const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.07, 0.98), goldMat);
    plinthTrim.position.y = 1.45;
    altarGroup.add(plinthTrim);

    // Twin Flanking Sandstone & Gold Obelisks
    [-1.72, 1.72].forEach((ox) => {
      const obShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.15, 1.75, 4),
        sandstoneColMat
      );
      obShaft.position.set(ox, 1.15, 0.15);
      obShaft.rotation.y = Math.PI / 4;
      altarGroup.add(obShaft);

      const obTip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 4), goldMat);
      obTip.position.set(ox, 2.14, 0.15);
      obTip.rotation.y = Math.PI / 4;
      altarGroup.add(obTip);
    });

    const ksiuFrame = createExhibitFrame(universityExhibit, 2.6, 1.95, true);
    ksiuFrame.position.set(0, 2.58, 0.05);
    ksiuFrame.rotation.x = -0.07;
    altarGroup.add(ksiuFrame);

    scene.add(altarGroup);

    // 2. ALL 57 GALLERY EXHIBITS LINING LEFT & RIGHT TEMPLE WALLS
    const WALL_X = HALL_W / 2 - 0.18;
    const START_GALLERY_Z = -2.2;
    const SPACING_Z = 4.35;

    museumExhibits.forEach((exhibit, idx) => {
      const isLeft = idx % 2 === 0;
      const pairIndex = Math.floor(idx / 2);
      const z = START_GALLERY_Z - pairIndex * SPACING_Z;

      const frame = createExhibitFrame(exhibit, 2.7, 1.98, false);
      frame.position.set(isLeft ? -WALL_X : WALL_X, 2.6, z);
      frame.rotation.y = isLeft ? Math.PI / 2 : -Math.PI / 2;
      scene.add(frame);
    });

    // === SUNLIT FLOATING GOLDEN DUST MOTES ===
    const moteCount = 360;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * (HALL_W - 1.5);
      motePositions[i * 3 + 1] = 0.5 + Math.random() * (HALL_H - 1.2);
      motePositions[i * 3 + 2] = HALL_END_Z + Math.random() * HALL_LEN;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.068,
      transparent: true,
      opacity: 0.72,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // === INTERACTION: PORTAL SCROLL PARALLAX vs ENTERED WALKTHROUGH ===
    let camX = 0;
    let camZ = 10.4;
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
      if (!isEnteredRef.current) return;
      isDragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      updatePointer(e.clientX, e.clientY);
      navTargetRef.current = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isEnteredRef.current) return;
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
      if (!isEnteredRef.current) return;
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

    // Only capture wheel for walking when the visitor explicitly entered the museum!
    const onWheel = (e: WheelEvent) => {
      if (!isEnteredRef.current) return;
      e.preventDefault();
      navTargetRef.current = null;
      camZ += e.deltaY * 0.01;
      camZ = Math.max(HALL_END_Z + 4, Math.min(11.8, camZ));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isEnteredRef.current) return;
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
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 640;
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
      if (!isVisible && !isEnteredRef.current) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (isEnteredRef.current) {
        const moveSpeed = 7.8 * dt;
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

        if (navTargetRef.current) {
          camZ += (navTargetRef.current.z - camZ) * 0.08;
          camX += (0 - camX) * 0.08;
          targetYaw += (navTargetRef.current.yaw - targetYaw) * 0.1;
          targetPitch += (navTargetRef.current.pitch - targetPitch) * 0.1;
          if (Math.abs(navTargetRef.current.z - camZ) < 0.08) {
            navTargetRef.current = null;
          }
        }

        camZ = Math.max(HALL_END_Z + 4, Math.min(11.8, camZ));
        camX = Math.max(-3.6, Math.min(3.6, camX));
        if (camZ > 2.8 && camZ < 7.4 && Math.abs(camX) < 2.2) {
          const pushSide = camX >= 0 ? 2.4 : -2.4;
          camX += (pushSide - camX) * 0.14;
        }

        yaw += (targetYaw - yaw) * 0.12;
        pitch += (targetPitch - pitch) * 0.12;

        camera.position.set(camX, 2.25 + Math.sin(elapsed * 1.4) * 0.02, camZ);
        camera.rotation.order = "YXZ";
        camera.rotation.y = yaw;
        camera.rotation.x = pitch;

        // Raycast hover highlight while exploring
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
                nextMat.emissiveIntensity = 0.8;
              }
            }
            currentHoveredId = hitId;
            dom.style.cursor = hitId ? "pointer" : "grab";
            setHoveredExhibit(hitExhibit);
          }
        }
      } else {
        // Living Portal Mode: gentle cinematic scroll-linked preview without hijacking scroll
        const rect = container.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))
        );
        const previewZ = 11.4 - progress * 2.2;
        const swayX = Math.sin(elapsed * 0.35) * 0.55;
        camera.position.set(swayX, 2.35, previewZ);
        camera.lookAt(0, 2.35, 3.5);
        dom.style.cursor = "default";
      }

      lantern.position.set(camera.position.x, 3.4, camera.position.z - 1.5);

      flameMeshes.forEach((f, idx) => {
        const flick = 0.88 + Math.sin(elapsed * 9 + idx * 1.7) * 0.14;
        f.scale.set(1, flick, 1);
      });

      motes.position.y = Math.sin(elapsed * 0.5) * 0.18;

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
      className={
        isEntered
          ? "fixed inset-0 z-[70] w-screen h-screen bg-[#1b140c]"
          : "relative w-full h-[84vh] min-h-[580px] max-h-[820px] overflow-hidden border-y border-amber-500/35 bg-[#1b140c]"
      }
    >
      {/* 3D WebGL Temple Viewport */}
      <div
        ref={mountRef}
        className={`w-full h-full ${isEntered ? "cursor-grab active:cursor-grabbing" : ""}`}
      />

      {/* ============================================================
          PORTAL OVERLAY (When scrolling the site — choose to Enter or Continue!)
         ============================================================ */}
      {!isEntered && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-between py-10 px-5 bg-gradient-to-b from-black/55 via-black/20 to-black/75">
          <div className="text-center max-w-2xl">
            <p className="font-mono2 text-xs uppercase tracking-[0.26em] text-amber-300 font-semibold">
              05 // Hall of Records · 58 Verified Exhibits
            </p>
            <h2 className="mt-2 font-pharaoh text-3xl sm:text-5xl font-bold tracking-wide text-stone-50 drop-shadow-lg">
              The Grand Credentials Museum
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-stone-200/90 max-w-xl mx-auto">
              Step inside an interactive 3D Ancient Egyptian temple hall showcasing my KSIU
              Engineering degree, internships, Kaggle medal, and 50+ certifications — or keep
              scrolling.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3.5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={enterMuseum}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-stone-950 font-display font-bold text-sm sm:text-base tracking-wide hover:brightness-110 transition-all shadow-[0_0_32px_rgba(245,158,11,0.45)]"
              >
                <DoorOpen size={19} />
                Enter the 3D Temple Museum
              </button>

              <button
                type="button"
                onClick={onSwitchToCatalog}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-black/65 backdrop-blur-md border border-amber-400/45 text-amber-200 font-mono2 text-xs uppercase tracking-wider font-semibold hover:bg-amber-500/20 transition-colors"
              >
                <LayoutGrid size={15} />
                Browse Catalog & Skills
              </button>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono2 text-[11px] uppercase tracking-[0.2em] text-stone-300/85 hover:text-amber-300 transition-colors"
            >
              Continue scrolling past museum <ArrowDown size={13} />
            </a>
          </div>
        </div>
      )}

      {/* ============================================================
          ENTERED IMMERSIVE TEMPLE HUD
         ============================================================ */}
      {isEntered && (
        <>
          {/* Top Temple HUD Bar */}
          <div className="absolute top-0 inset-x-0 z-20 px-4 sm:px-6 py-3.5 bg-gradient-to-b from-black/85 via-black/45 to-transparent flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={exitMuseum}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500 text-stone-950 font-mono2 text-xs uppercase tracking-wider font-bold hover:brightness-110 transition-all shadow"
              >
                <ArrowLeft size={14} /> Exit Temple
              </button>
              <span className="hidden sm:inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.18em] text-amber-200 font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                HALL OF RECORDS · 58 EXHIBITS
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => teleportTo("university", 10.4)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/70 border border-amber-400/35 text-[11px] font-mono2 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
              >
                <RotateCcw size={12} /> KSIU Altar
              </button>
              <button
                type="button"
                onClick={() => {
                  exitMuseum();
                  onSwitchToCatalog();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/70 border border-amber-400/35 text-[11px] font-mono2 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
              >
                <LayoutGrid size={12} /> Catalog
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-black/70 border border-amber-400/35 text-[11px] font-mono2 text-amber-200 hover:bg-amber-500 hover:text-stone-950 transition-colors"
              >
                {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                {isFullscreen ? "Windowed" : "Fullscreen"}
              </button>
            </div>
          </div>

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
          <div className="absolute bottom-0 inset-x-0 z-20 px-4 py-3.5 bg-gradient-to-t from-black/90 via-black/65 to-transparent space-y-2">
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

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono2 text-[10px] text-stone-300">
              <span className="inline-flex items-center gap-1">
                <Move size={11} className="text-amber-400" /> Drag to Look Around
              </span>
              <span className="inline-flex items-center gap-1">
                <Compass size={11} className="text-amber-400" /> Scroll or W/A/S/D to Walk Hall
              </span>
              <span className="inline-flex items-center gap-1">
                <Sparkles size={11} className="text-amber-400" /> Click Any Certificate to Inspect · ESC to Exit
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
