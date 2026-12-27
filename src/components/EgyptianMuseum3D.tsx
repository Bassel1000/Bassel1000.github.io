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
  Pause,
  Play,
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

const WING_Z_STOPS: {
  id: string;
  label: string;
  subtitle: string;
  z: number;
  accent: string;
}[] = [
  { id: "university", label: "KSIU Altar", subtitle: "B.SC. COMPUTER ENGINEERING", z: 10.6, accent: "#e5a93c" },
  { id: "internships", label: "Internships", subtitle: "FELLOWSHIPS & INDUSTRY", z: -1.8, accent: "#22d3ee" },
  { id: "competitions-honors", label: "Competitions", subtitle: "KAGGLE · ICPC · HONORS", z: -12.0, accent: "#f05a28" },
  { id: "ai-data", label: "AI & Data", subtitle: "MACHINE LEARNING & ANALYTICS", z: -24.5, accent: "#38bdf8" },
  { id: "robotics-hardware", label: "Robotics", subtitle: "ROS 2 · EMBEDDED · FPGA", z: -53.5, accent: "#f59e0b" },
  { id: "cybersecurity", label: "Cybersecurity", subtitle: "POST-QUANTUM & NETWORK SEC", z: -76.5, accent: "#a855f7" },
  { id: "cloud-engineering", label: "Cloud & Fabric", subtitle: "AZURE · DATA ENGINEERING", z: -95.0, accent: "#10b981" },
];

// ── Procedural Studio Reflection Environment for Realistic Gold & Obsidian Sheen ──
function createTempleEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0e15);

  const warmPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: 0xffe0a6, side: THREE.DoubleSide })
  );
  warmPanel.position.set(0, 12, 0);
  warmPanel.rotation.x = Math.PI / 2;
  envScene.add(warmPanel);

  const goldSide1 = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 10),
    new THREE.MeshBasicMaterial({ color: 0xe5a93c, side: THREE.DoubleSide })
  );
  goldSide1.position.set(12, 4, 0);
  goldSide1.rotation.y = -Math.PI / 2;
  envScene.add(goldSide1);

  const lapisSide2 = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 10),
    new THREE.MeshBasicMaterial({ color: 0x1e40af, side: THREE.DoubleSide })
  );
  lapisSide2.position.set(-12, 4, 0);
  lapisSide2.rotation.y = Math.PI / 2;
  envScene.add(lapisSide2);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

// ── Subtle Stone Noise Helper ──
function sprinkleGrain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  count: number,
  lightAlpha: number,
  darkAlpha: number
) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = 1 + Math.random() * 2.5;
    ctx.fillStyle =
      i % 2 === 0
        ? `rgba(255, 240, 210, ${Math.random() * lightAlpha})`
        : `rgba(8, 10, 16, ${Math.random() * darkAlpha})`;
    ctx.fillRect(x, y, r, r);
  }
}

// ── 1. Carved Lapis & Burnished Gold Hieroglyphic Frieze ──
function createHieroglyphFriezeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 0, 192);
  bg.addColorStop(0, "#121a2a");
  bg.addColorStop(0.5, "#1d273b");
  bg.addColorStop(1, "#101624");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 192);

  // Royal lapis & brushed gold border moldings
  ctx.fillStyle = "#e5a93c";
  ctx.fillRect(0, 0, 1024, 10);
  ctx.fillRect(0, 26, 1024, 4);
  ctx.fillRect(0, 162, 1024, 4);
  ctx.fillRect(0, 182, 1024, 10);

  // Alternating lapis & turquoise block dentils in upper band
  for (let x = 0; x < 1024; x += 32) {
    ctx.fillStyle = (x / 32) % 2 === 0 ? "#163b6d" : "#0e7490";
    ctx.fillRect(x + 2, 12, 28, 12);
    ctx.fillRect(x + 2, 168, 28, 12);
  }

  // Subtle carved limestone cartouche panels
  ctx.strokeStyle = "rgba(229, 169, 60, 0.32)";
  ctx.lineWidth = 2;
  for (let x = 16; x < 1024; x += 256) {
    ctx.strokeRect(x, 42, 224, 108);
  }

  // Illuminated gold hieroglyphs
  const glyphs = "𓇳   𓋹   𓁹   𓆣   𓊽   𓆃   𓏛   𓍯   𓊹   𓌃";
  ctx.font = "54px 'Segoe UI Historic', 'Noto Sans Egyptian Hieroglyphs', serif";
  ctx.fillStyle = "#f2c66d";
  ctx.textBaseline = "middle";
  ctx.fillText(glyphs, 36, 98);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(16, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── 2. Polished Obsidian-Basalt & Brass-Inlaid Temple Floor (Albedo + Roughness) ──
function createTempleFloorTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const mapCanvas = document.createElement("canvas");
  mapCanvas.width = 512;
  mapCanvas.height = 512;
  const ctx = mapCanvas.getContext("2d")!;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rctx = roughCanvas.getContext("2d")!;

  ctx.fillStyle = "#161922";
  ctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = "#525252";
  rctx.fillRect(0, 0, 512, 512);

  const step = 128;
  for (let x = 0; x < 512; x += step) {
    for (let y = 0; y < 512; y += step) {
      const alt = ((x + y) / step) % 2 === 0;
      ctx.fillStyle = alt ? "#1d222e" : "#151923";
      ctx.fillRect(x + 3, y + 3, step - 6, step - 6);

      // Subtle inner tile bevel
      ctx.strokeStyle = "rgba(229, 169, 60, 0.14)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 10, y + 10, step - 20, step - 20);

      // Polished center, slightly rougher grout
      rctx.fillStyle = alt ? "#383838" : "#484848";
      rctx.fillRect(x + 4, y + 4, step - 8, step - 8);
    }
  }

  sprinkleGrain(ctx, 512, 512, 1600, 0.04, 0.08);

  // Fine brushed-gold grout lines & corner diamond inlays
  ctx.strokeStyle = "rgba(229, 169, 60, 0.42)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  ctx.fillStyle = "#e5a93c";
  rctx.fillStyle = "#222222";
  for (let x = 0; x <= 512; x += step) {
    for (let y = 0; y <= 512; y += step) {
      ctx.beginPath();
      ctx.moveTo(x, y - 7);
      ctx.lineTo(x + 7, y);
      ctx.lineTo(x, y + 7);
      ctx.lineTo(x - 7, y);
      ctx.closePath();
      ctx.fill();

      rctx.beginPath();
      rctx.moveTo(x, y - 7);
      rctx.lineTo(x + 7, y);
      rctx.lineTo(x, y + 7);
      rctx.lineTo(x - 7, y);
      rctx.closePath();
      rctx.fill();
    }
  }

  const map = new THREE.CanvasTexture(mapCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 48);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(6, 48);

  return { map, roughnessMap };
}

// ── 3. Warm Carved Ashlar Limestone Wall (Albedo + Bump) ──
function createSandstoneWallTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bctx = bumpCanvas.getContext("2d")!;

  // Rich warm museum limestone fading to dark obsidian dado wainscoting
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#3a3026");
  grad.addColorStop(0.28, "#584735");
  grad.addColorStop(0.68, "#4d3e2e");
  grad.addColorStop(0.81, "#232024");
  grad.addColorStop(1, "#13151d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  bctx.fillStyle = "#c8c8c8";
  bctx.fillRect(0, 0, 512, 512);

  // Carved ashlar stone joints
  ctx.strokeStyle = "rgba(14, 12, 10, 0.45)";
  ctx.lineWidth = 2;
  bctx.strokeStyle = "#3a3a3a";
  bctx.lineWidth = 3;

  for (let y = 0; y < 416; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(0, y);
    bctx.lineTo(512, y);
    bctx.stroke();

    const offset = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();

      bctx.beginPath();
      bctx.moveTo(x, y);
      bctx.lineTo(x, y + 64);
      bctx.stroke();
    }
  }

  sprinkleGrain(ctx, 512, 512, 2200, 0.05, 0.08);
  sprinkleGrain(bctx, 512, 512, 1600, 0.12, 0.12);

  // Brass & lapis dado rail separating wall from dark obsidian plinth
  ctx.fillStyle = "#e5a93c";
  ctx.fillRect(0, 412, 512, 6);
  ctx.fillStyle = "#163b6d";
  ctx.fillRect(0, 418, 512, 14);
  ctx.fillStyle = "#e5a93c";
  ctx.fillRect(0, 432, 512, 3);

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.repeat.set(22, 1);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.repeat.set(22, 1);

  return { map, bumpMap };
}

// ── 4. Fluted Papyrus Column Shaft Texture (Polychrome Collar + Reed Flutes) ──
function createFlutedColumnTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const bctx = b.getContext("2d")!;

  ctx.fillStyle = "#7c6548";
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#909090";
  bctx.fillRect(0, 0, 512, 512);

  // 16 vertical reed flutes
  const flutes = 16;
  const fw = 512 / flutes;
  for (let i = 0; i < flutes; i++) {
    const x = i * fw;
    const g = ctx.createLinearGradient(x, 0, x + fw, 0);
    g.addColorStop(0, "#4a3b29");
    g.addColorStop(0.25, "#8f7554");
    g.addColorStop(0.5, "#a38762");
    g.addColorStop(0.75, "#836a4a");
    g.addColorStop(1, "#4a3b29");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, fw, 512);

    const bg = bctx.createLinearGradient(x, 0, x + fw, 0);
    bg.addColorStop(0, "#303030");
    bg.addColorStop(0.5, "#e6e6e6");
    bg.addColorStop(1, "#303030");
    bctx.fillStyle = bg;
    bctx.fillRect(x, 0, fw, 512);
  }

  // Authentic Karnak polychrome necking collar at top of shaft
  ctx.fillStyle = "#e5a93c";
  ctx.fillRect(0, 12, 512, 10);
  ctx.fillStyle = "#163b6d";
  ctx.fillRect(0, 22, 512, 28);
  ctx.fillStyle = "#0e7490";
  ctx.fillRect(0, 50, 512, 18);
  ctx.fillStyle = "#e5a93c";
  ctx.fillRect(0, 68, 512, 8);

  // Lower carved base band
  ctx.fillStyle = "#2b241c";
  ctx.fillRect(0, 464, 512, 48);
  ctx.fillStyle = "#e5a93c";
  ctx.fillRect(0, 460, 512, 5);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

// ── 5. Wing Portal Pylon Lintel Header Banner ──
function createWingBannerTexture(
  title: string,
  subtitle: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0c1018";
  ctx.fillRect(0, 0, 1024, 192);

  // Outer brass frame & corner accents
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 1004, 172);

  ctx.strokeStyle = "rgba(229, 169, 60, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, 984, 152);

  // Winged sun emblem dots flanking title
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(90, 96, 12, 0, Math.PI * 2);
  ctx.arc(934, 96, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = "600 22px 'IBM Plex Mono', monospace";
  ctx.fillStyle = accentHex;
  ctx.fillText(subtitle, 512, 58);

  ctx.font = "700 58px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "#f4efe6";
  ctx.fillText(title.toUpperCase(), 512, 118);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── 6. Engraved Museum Brass Plaque below each certificate ──
function createExhibitPlaqueTexture(
  catalogNo: string,
  title: string,
  issuer: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0d1118";
  ctx.fillRect(0, 0, 512, 96);

  ctx.strokeStyle = "#e5a93c";
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 504, 88);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = "600 18px 'IBM Plex Mono', monospace";
  ctx.fillStyle = "#e5a93c";
  const shortIssuer = issuer.length > 36 ? `${issuer.slice(0, 35)}…` : issuer;
  ctx.fillText(`${catalogNo} · ${shortIssuer}`, 256, 30);

  ctx.font = "700 22px 'Space Grotesk', sans-serif";
  ctx.fillStyle = "#f1efe9";
  const shortTitle = title.length > 36 ? `${title.slice(0, 35)}…` : title;
  ctx.fillText(shortTitle, 256, 64);

  const tex = new THREE.CanvasTexture(canvas);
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

  const [autoTour, setAutoTour] = useState(false);
  const autoTourRef = useRef(autoTour);
  autoTourRef.current = autoTour;

  const [hoveredExhibit, setHoveredExhibit] = useState<MuseumExhibit | null>(null);
  const [activeStop, setActiveStop] = useState("university");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const navTargetRef = useRef<{ z: number; yaw: number; pitch: number } | null>(null);

  const teleportTo = (id: string, z: number) => {
    setAutoTour(false);
    setActiveStop(id);
    navTargetRef.current = { z, yaw: 0, pitch: -0.02 };
  };

  const enterMuseum = () => {
    setIsEntered(true);
    setHoveredExhibit(null);
  };

  const exitMuseum = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
    setAutoTour(false);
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

  useEffect(() => {
    if (!isEntered) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        setAutoTour(false);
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
    scene.background = new THREE.Color(0x0b0e15);
    scene.fog = new THREE.FogExp2(0x0c1018, 0.0145);

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 185);
    camera.position.set(0, 2.35, 10.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    container.appendChild(renderer.domElement);

    // Procedural PMREM Reflection Map so gold, brass, lapis, and obsidian floor shine
    const envTex = createTempleEnvironment(renderer);
    scene.environment = envTex;

    const disposableTextures: THREE.Texture[] = [envTex];

    // === ARCHITECTURAL MUSEUM LIGHTING (Dramatic Warm/Cool Contrast) ===
    const hemi = new THREE.HemisphereLight(0xdce8ff, 0x3b2a19, 0.72);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xffdfb0, 0.9);
    dirLight.position.set(4, 15, 10);
    scene.add(dirLight);

    // Camera-attached gallery fill lantern
    const lantern = new THREE.PointLight(0xffdca0, 4.4, 28, 1.35);
    lantern.position.set(0, 3.6, 10.6);
    scene.add(lantern);

    // Distributed warm gallery pools down the hall
    [4, -18, -42, -66, -90, -114].forEach((lz) => {
      const hallLight = new THREE.PointLight(0xffc96b, 4.2, 32, 1.3);
      hallLight.position.set(0, 6.4, lz);
      scene.add(hallLight);
    });

    // Dramatic Spotlight on KSIU Sanctuary Altar
    const altarLight = new THREE.SpotLight(0xffe4a0, 18, 26, Math.PI / 4.2, 0.5, 1.1);
    altarLight.position.set(0, 7.6, 8.2);
    altarLight.target.position.set(0, 2.4, 5.2);
    scene.add(altarLight);
    scene.add(altarLight.target);

    // === HALL DIMENSIONS ===
    const HALL_W = 14.6;
    const HALL_H = 8.4;
    const HALL_START_Z = 16;
    const HALL_END_Z = -132;
    const HALL_LEN = HALL_START_Z - HALL_END_Z;
    const HALL_CENTER_Z = (HALL_START_Z + HALL_END_Z) / 2;

    const floorTex = createTempleFloorTextures();
    const wallTex = createSandstoneWallTextures();
    const friezeTex = createHieroglyphFriezeTexture();
    const colTex = createFlutedColumnTextures();
    disposableTextures.push(
      floorTex.map,
      floorTex.roughnessMap,
      wallTex.map,
      wallTex.bumpMap,
      friezeTex,
      colTex.map,
      colTex.bumpMap
    );

    // Shared PBR Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe5b34c,
      metalness: 0.88,
      roughness: 0.22,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x131722,
      metalness: 0.42,
      roughness: 0.34,
    });
    const lapisMat = new THREE.MeshStandardMaterial({
      color: 0x163b6d,
      metalness: 0.38,
      roughness: 0.36,
    });
    const sandstoneColMat = new THREE.MeshStandardMaterial({
      map: colTex.map,
      bumpMap: colTex.bumpMap,
      bumpScale: 0.045,
      roughness: 0.7,
      metalness: 0.08,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x1f222d,
      roughness: 0.62,
      metalness: 0.24,
    });

    // === POLISHED BASALT & GOLD FLOOR ===
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_LEN),
      new THREE.MeshStandardMaterial({
        map: floorTex.map,
        roughnessMap: floorTex.roughnessMap,
        roughness: 0.55,
        metalness: 0.35,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, HALL_CENTER_Z);
    scene.add(floor);

    // Royal Crimson-Obsidian Center Carpet Runner with Double Brass Borders
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, HALL_LEN - 4),
      new THREE.MeshStandardMaterial({
        color: 0x3b1218,
        roughness: 0.85,
        metalness: 0.08,
      })
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.008, HALL_CENTER_Z);
    scene.add(runner);

    [-1.36, 1.36].forEach((x) => {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.11, HALL_LEN - 4), goldMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(x, 0.012, HALL_CENTER_Z);
      scene.add(strip);
    });

    // === COFFERED CEILING + CLERESTORY SKYLIGHT ===
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_LEN),
      new THREE.MeshStandardMaterial({ color: 0x0f131d, roughness: 0.88 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, HALL_H, HALL_CENTER_Z);
    scene.add(ceiling);

    // Luminous Clerestory Skylight Runner + Gold Lattice Frame
    const skylight = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, HALL_LEN - 6),
      new THREE.MeshBasicMaterial({
        color: 0xffe4ad,
        transparent: true,
        opacity: 0.26,
      })
    );
    skylight.rotation.x = Math.PI / 2;
    skylight.position.set(0, HALL_H - 0.03, HALL_CENTER_Z);
    scene.add(skylight);

    // === CARVED ASHLAR SANDSTONE WALLS + HIEROGLYPHIC FRIEZE ===
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex.map,
      bumpMap: wallTex.bumpMap,
      bumpScale: 0.035,
      roughness: 0.78,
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

    const friezeMat = new THREE.MeshStandardMaterial({
      map: friezeTex,
      roughness: 0.52,
      metalness: 0.26,
    });
    const leftFrieze = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, 1.25), friezeMat);
    leftFrieze.rotation.y = Math.PI / 2;
    leftFrieze.position.set(-HALL_W / 2 + 0.04, HALL_H - 0.95, HALL_CENTER_Z);
    scene.add(leftFrieze);

    const rightFrieze = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, 1.25), friezeMat);
    rightFrieze.rotation.y = -Math.PI / 2;
    rightFrieze.position.set(HALL_W / 2 - 0.04, HALL_H - 0.95, HALL_CENTER_Z);
    scene.add(rightFrieze);

    // === SANCTUARY BACK WALL FOCAL SHRINE ===
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_H),
      new THREE.MeshStandardMaterial({ color: 0x0f131d, roughness: 0.75, metalness: 0.2 })
    );
    backWall.position.set(0, HALL_H / 2, HALL_END_Z);
    scene.add(backWall);

    const sanctuaryPyramid = new THREE.Mesh(
      new THREE.ConeGeometry(2.6, 3.2, 4),
      new THREE.MeshStandardMaterial({
        color: 0xe5a93c,
        emissive: 0xb45309,
        emissiveIntensity: 0.35,
        metalness: 0.85,
        roughness: 0.2,
        wireframe: true,
      })
    );
    sanctuaryPyramid.position.set(0, 3.6, HALL_END_Z + 1.4);
    sanctuaryPyramid.rotation.y = Math.PI / 4;
    scene.add(sanctuaryPyramid);

    const sanctuaryHalo = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, 0.045, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0xe5a93c, transparent: true, opacity: 0.55 })
    );
    sanctuaryHalo.position.set(0, 3.6, HALL_END_Z + 0.35);
    scene.add(sanctuaryHalo);

    // === SCULPTED LOTUS-BELL PAPYRUS COLUMNS (LatheGeometry) + VOLUMETRIC LIGHT SHAFTS ===
    const capitalProfile = [
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.42, 0.16),
      new THREE.Vector2(0.55, 0.42),
      new THREE.Vector2(0.76, 0.72),
      new THREE.Vector2(0.82, 0.86),
      new THREE.Vector2(0.72, 0.92),
    ];
    const lotusCapGeo = new THREE.LatheGeometry(capitalProfile, 20);
    const colShaftGeo = new THREE.CylinderGeometry(0.37, 0.47, HALL_H - 1.6, 20);
    const colPlinthGeo = new THREE.CylinderGeometry(0.68, 0.76, 0.38, 8);
    const colAbacusGeo = new THREE.BoxGeometry(1.48, 0.28, 1.48);
    const beamGeo = new THREE.BoxGeometry(HALL_W - 0.3, 0.48, 0.72);
    const brazierBowlGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.06, 0.0),
        new THREE.Vector2(0.16, 0.1),
        new THREE.Vector2(0.32, 0.26),
        new THREE.Vector2(0.35, 0.32),
      ],
      14
    );
    const flameGeo = new THREE.ConeGeometry(0.18, 0.48, 8);
    const flameCoreGeo = new THREE.ConeGeometry(0.09, 0.28, 6);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.92 });
    const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });

    const lightShaftGeo = new THREE.ConeGeometry(2.6, HALL_H - 0.5, 20, 1, true);
    const lightShaftMat = new THREE.MeshBasicMaterial({
      color: 0xffe4a8,
      transparent: true,
      opacity: 0.036,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const flameMeshes: THREE.Mesh[] = [];

    for (let z = 10; z >= HALL_END_Z + 4; z -= 8.8) {
      // Carved transverse stone architrave beam + Winged Gold Sun-Disk centerpiece
      const beam = new THREE.Mesh(beamGeo, darkStoneMat);
      beam.position.set(0, HALL_H - 0.26, z);
      scene.add(beam);

      const sunDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 24), goldMat);
      sunDisk.rotation.x = Math.PI / 2;
      sunDisk.position.set(0, HALL_H - 0.26, z + 0.38);
      scene.add(sunDisk);

      // Winged bars flanking the sun-disk
      [-0.72, 0.72].forEach((wx) => {
        const wingBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.09, 0.05), goldMat);
        wingBar.position.set(wx, HALL_H - 0.26, z + 0.37);
        scene.add(wingBar);
      });

      // Volumetric Clerestory Light Shaft every second bay
      if (Math.round(Math.abs(z)) % 2 === 0) {
        const shaft = new THREE.Mesh(lightShaftGeo, lightShaftMat);
        shaft.position.set(0, HALL_H / 2, z);
        scene.add(shaft);
      }

      [-4.95, 4.95].forEach((x) => {
        const colGroup = new THREE.Group();
        colGroup.position.set(x, 0, z);

        // Octagonal obsidian base plinth + gold collar
        const base = new THREE.Mesh(colPlinthGeo, obsidianMat);
        base.position.y = 0.19;
        colGroup.add(base);

        const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 20), goldMat);
        baseRing.rotation.x = Math.PI / 2;
        baseRing.position.y = 0.4;
        colGroup.add(baseRing);

        // Fluted sandstone papyrus shaft
        const shaft = new THREE.Mesh(colShaftGeo, sandstoneColMat);
        shaft.position.y = (HALL_H - 1.6) / 2 + 0.38;
        colGroup.add(shaft);

        // Flared Lotus-Bell Capital (LatheGeometry) + Lapis Band
        const cap = new THREE.Mesh(lotusCapGeo, goldMat);
        cap.position.y = HALL_H - 1.38;
        colGroup.add(cap);

        const abacus = new THREE.Mesh(colAbacusGeo, darkStoneMat);
        abacus.position.y = HALL_H - 0.38;
        colGroup.add(abacus);

        // Sculpted Bronze & Gold Wall Torch Brazier
        const inward = x < 0 ? 0.68 : -0.68;
        const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.08), goldMat);
        bracket.position.set(inward * 0.55, 3.05, 0);
        colGroup.add(bracket);

        const bowl = new THREE.Mesh(brazierBowlGeo, goldMat);
        bowl.position.set(inward, 2.95, 0);
        colGroup.add(bowl);

        const flame = new THREE.Mesh(flameGeo, flameMat);
        flame.position.set(inward, 3.46, 0);
        colGroup.add(flame);
        flameMeshes.push(flame);

        const core = new THREE.Mesh(flameCoreGeo, flameCoreMat);
        core.position.set(inward, 3.38, 0);
        colGroup.add(core);

        scene.add(colGroup);
      });
    }

    // === WING PORTAL PYLON ARCHWAYS (Curated Section Headers down the Hall) ===
    WING_Z_STOPS.slice(1).forEach((wing) => {
      const bannerTex = createWingBannerTexture(wing.label, wing.subtitle, wing.accent);
      disposableTextures.push(bannerTex);

      const archZ = wing.z + 1.6;
      const headerMesh = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 1.15, 0.24),
        new THREE.MeshStandardMaterial({
          map: bannerTex,
          roughness: 0.42,
          metalness: 0.3,
        })
      );
      headerMesh.position.set(0, 5.95, archZ);
      scene.add(headerMesh);

      // Subtle glowing accent hairline beneath each wing header
      const glowLine = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 0.045, 0.28),
        new THREE.MeshBasicMaterial({ color: wing.accent })
      );
      glowLine.position.set(0, 5.35, archZ);
      scene.add(glowLine);
    });

    // === TEXTURE LOADER & MUSEUM-GRADE MULTI-LAYERED EXHIBIT FRAMES ===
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

      // 1. Deep Obsidian Outer Bezel
      const outerBezel = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.38, h + 0.38, 0.14),
        obsidianMat
      );
      group.add(outerBezel);

      // 2. Brushed Gold Inner Fillet Molding (illuminates on hover)
      const frameMat = new THREE.MeshStandardMaterial({
        color: isAltar ? 0xf5c156 : 0xdba842,
        emissive: 0x000000,
        emissiveIntensity: 0,
        metalness: 0.88,
        roughness: 0.2,
      });
      frameMaterials.set(exhibit.id, frameMat);

      const innerTrim = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.165),
        frameMat
      );
      group.add(innerTrim);

      // 3. Certificate Art Surface
      const artMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.38,
        metalness: 0.04,
      });

      loader.load(exhibit.image, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        artMat.map = tex;
        artMat.needsUpdate = true;
      });

      const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), artMat);
      artPlane.position.z = 0.09;
      artPlane.userData = { exhibit };
      group.add(artPlane);
      clickableMeshes.push(artPlane);

      // 4. Brass Gallery Picture-Light Arm & Warm Sconce
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.36), goldMat);
      arm.position.set(0, h / 2 + 0.3, 0.16);
      group.add(arm);

      const shade = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, w * 0.52, 12),
        goldMat
      );
      shade.rotation.z = Math.PI / 2;
      shade.position.set(0, h / 2 + 0.3, 0.34);
      group.add(shade);

      const bulbStrip = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.46, 0.025, 0.04),
        new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
      );
      bulbStrip.position.set(0, h / 2 + 0.26, 0.34);
      group.add(bulbStrip);

      // 5. Engraved Brass Museum Plaque underneath the frame
      const plaqueTex = createExhibitPlaqueTexture(
        exhibit.catalogNo,
        exhibit.title,
        exhibit.issuer
      );
      disposableTextures.push(plaqueTex);
      const plaque = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.62, 0.28, 0.05),
        new THREE.MeshStandardMaterial({
          map: plaqueTex,
          roughness: 0.4,
          metalness: 0.35,
        })
      );
      plaque.position.set(0, -h / 2 - 0.4, 0.04);
      group.add(plaque);

      return group;
    };

    // === 1. MONUMENTAL KSIU ENTRANCE ALTAR (EXHIBIT EX-00) ===
    const altarGroup = new THREE.Group();
    altarGroup.position.set(0, 0, 5.2);

    const step1 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 2.6), darkStoneMat);
    step1.position.y = 0.12;
    altarGroup.add(step1);

    const step1Trim = new THREE.Mesh(new THREE.BoxGeometry(4.64, 0.035, 2.64), goldMat);
    step1Trim.position.y = 0.24;
    altarGroup.add(step1Trim);

    const step2 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.26, 1.9), obsidianMat);
    step2.position.y = 0.37;
    altarGroup.add(step2);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.92, 0.96), obsidianMat);
    plinth.position.y = 0.96;
    altarGroup.add(plinth);

    const plinthLapis = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.16, 1.0), lapisMat);
    plinthLapis.position.y = 1.24;
    altarGroup.add(plinthLapis);

    const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.06, 1.04), goldMat);
    plinthTrim.position.y = 1.43;
    altarGroup.add(plinthTrim);

    // Twin Flanking Obsidian & Gold Obelisks
    [-1.85, 1.85].forEach((ox) => {
      const obBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.42), obsidianMat);
      obBase.position.set(ox, 0.6, 0.18);
      altarGroup.add(obBase);

      const obShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.155, 1.85, 4),
        obsidianMat
      );
      obShaft.position.set(ox, 1.62, 0.18);
      obShaft.rotation.y = Math.PI / 4;
      altarGroup.add(obShaft);

      const obTip = new THREE.Mesh(new THREE.ConeGeometry(0.092, 0.28, 4), goldMat);
      obTip.position.set(ox, 2.68, 0.18);
      obTip.rotation.y = Math.PI / 4;
      altarGroup.add(obTip);
    });

    // Floating Rotating Golden Pyramidion Emblem above KSIU Degree
    const floatingEmblem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf4cb77,
        emissive: 0xd97706,
        emissiveIntensity: 0.45,
        metalness: 0.92,
        roughness: 0.15,
      })
    );
    floatingEmblem.position.set(0, 4.35, 0.08);
    altarGroup.add(floatingEmblem);

    const ksiuFrame = createExhibitFrame(universityExhibit, 2.65, 1.98, true);
    ksiuFrame.position.set(0, 2.65, 0.05);
    ksiuFrame.rotation.x = -0.06;
    altarGroup.add(ksiuFrame);

    scene.add(altarGroup);

    // === 2. ALL 57 GALLERY EXHIBITS LINING LEFT & RIGHT WALLS ===
    const WALL_X = HALL_W / 2 - 0.18;
    const START_GALLERY_Z = -2.2;
    const SPACING_Z = 4.35;

    museumExhibits.forEach((exhibit, idx) => {
      const isLeft = idx % 2 === 0;
      const pairIndex = Math.floor(idx / 2);
      const z = START_GALLERY_Z - pairIndex * SPACING_Z;

      const frame = createExhibitFrame(exhibit, 2.7, 1.98, false);
      frame.position.set(isLeft ? -WALL_X : WALL_X, 2.75, z);
      frame.rotation.y = isLeft ? Math.PI / 2 : -Math.PI / 2;
      scene.add(frame);
    });

    // === SUNLIT FLOATING GOLDEN DUST MOTES ===
    const moteCount = 420;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * (HALL_W - 1.8);
      motePositions[i * 3 + 1] = 0.6 + Math.random() * (HALL_H - 1.4);
      motePositions[i * 3 + 2] = HALL_END_Z + Math.random() * HALL_LEN;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.06,
      transparent: true,
      opacity: 0.68,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // === INTERACTION: PORTAL PREVIEW vs ENTERED WALKTHROUGH & AUTO-TOUR ===
    let camX = 0;
    let camZ = 10.6;
    let yaw = 0;
    let pitch = -0.02;
    let targetYaw = 0;
    let targetPitch = -0.02;

    const keys = new Set<string>();
    let isDragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-9, -9);
    let currentHoveredId: string | null = null;
    let lastReportedWing = "university";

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

    const onWheel = (e: WheelEvent) => {
      if (!isEnteredRef.current) return;
      e.preventDefault();
      setAutoTour(false);
      navTargetRef.current = null;
      camZ += e.deltaY * 0.01;
      camZ = Math.max(HALL_END_Z + 5, Math.min(12.0, camZ));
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
        const userWalking =
          keys.has("w") ||
          keys.has("s") ||
          keys.has("a") ||
          keys.has("d") ||
          keys.has("arrowup") ||
          keys.has("arrowdown");

        if (userWalking && autoTourRef.current) {
          setAutoTour(false);
        }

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

        // Smooth Cinema Auto-Tour Dolly Walk
        if (autoTourRef.current && !navTargetRef.current) {
          camZ -= 2.4 * dt;
          camX += (0 - camX) * 0.05;
          if (camZ <= HALL_END_Z + 8) {
            camZ = 10.6;
          }
        }

        if (navTargetRef.current) {
          camZ += (navTargetRef.current.z - camZ) * 0.085;
          camX += (0 - camX) * 0.085;
          targetYaw += (navTargetRef.current.yaw - targetYaw) * 0.1;
          targetPitch += (navTargetRef.current.pitch - targetPitch) * 0.1;
          if (Math.abs(navTargetRef.current.z - camZ) < 0.08) {
            navTargetRef.current = null;
          }
        }

        camZ = Math.max(HALL_END_Z + 5, Math.min(12.0, camZ));
        camX = Math.max(-3.6, Math.min(3.6, camX));
        if (camZ > 2.6 && camZ < 7.6 && Math.abs(camX) < 2.3) {
          const pushSide = camX >= 0 ? 2.5 : -2.5;
          camX += (pushSide - camX) * 0.14;
        }

        yaw += (targetYaw - yaw) * 0.12;
        pitch += (targetPitch - pitch) * 0.12;

        camera.position.set(camX, 2.35 + Math.sin(elapsed * 1.35) * 0.02, camZ);
        camera.rotation.order = "YXZ";
        camera.rotation.y = yaw;
        camera.rotation.x = pitch;

        // Auto-sync active wing pill to current Z position
        let nearestWing = WING_Z_STOPS[0].id;
        let nearestDist = Infinity;
        for (const w of WING_Z_STOPS) {
          const d = Math.abs(camZ - w.z);
          if (d < nearestDist) {
            nearestDist = d;
            nearestWing = w.id;
          }
        }
        if (nearestWing !== lastReportedWing) {
          lastReportedWing = nearestWing;
          setActiveStop(nearestWing);
        }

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
                nextMat.emissive.setHex(0xe5a93c);
                nextMat.emissiveIntensity = 0.85;
              }
            }
            currentHoveredId = hitId;
            dom.style.cursor = hitId ? "pointer" : "grab";
            setHoveredExhibit(hitExhibit);
          }
        }
      } else {
        // Living Portal Mode: smooth parallax preview without hijacking page scroll
        const rect = container.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))
        );
        const previewZ = 11.6 - progress * 2.4;
        const swayX = Math.sin(elapsed * 0.32) * 0.65;
        camera.position.set(swayX, 2.45, previewZ);
        camera.lookAt(0, 2.45, 3.2);
        dom.style.cursor = "default";
      }

      lantern.position.set(camera.position.x, 3.6, camera.position.z - 1.6);

      // Animate floating altar emblem & back sanctuary pyramid
      floatingEmblem.rotation.y = elapsed * 0.9;
      floatingEmblem.position.y = 4.35 + Math.sin(elapsed * 1.8) * 0.1;
      sanctuaryPyramid.rotation.y = elapsed * 0.35;

      flameMeshes.forEach((f, idx) => {
        const flick = 0.88 + Math.sin(elapsed * 9.5 + idx * 1.7) * 0.14;
        f.scale.set(1, flick, 1);
      });

      motes.position.y = Math.sin(elapsed * 0.45) * 0.2;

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
      disposableTextures.forEach((t) => t.dispose());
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
          ? "fixed inset-0 z-[70] w-screen h-screen bg-[#07090d]"
          : "relative w-full h-[84vh] min-h-[580px] max-h-[820px] overflow-hidden border-y border-white/10 bg-[#07090d]"
      }
    >
      {/* 3D WebGL Temple Viewport */}
      <div
        ref={mountRef}
        className={`w-full h-full ${isEntered ? "cursor-grab active:cursor-grabbing" : ""}`}
      />

      {/* ============================================================
          PORTAL OVERLAY (When scrolling the site)
         ============================================================ */}
      {!isEntered && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-between py-10 px-5 bg-gradient-to-b from-[#07090d]/70 via-[#07090d]/15 to-[#07090d]/85">
          <div className="text-center max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#e5a93c]/35 bg-[#07090d]/75 backdrop-blur-md font-mono2 text-[11px] text-[#e5a93c]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e5a93c] animate-pulse" />
              <span>Interactive 3D Temple · 58 Verified Exhibits</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#f1efe9] drop-shadow-lg">
              The Grand Credentials Museum
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#cbd2de] max-w-xl mx-auto leading-relaxed">
              Walk through a 3D Egyptian hypostyle gallery showcasing my KSIU Engineering degree,
              internships, Kaggle medal, and 50+ certifications — or browse the filterable catalog.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3.5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={enterMuseum}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#e5a93c] text-[#07090d] font-display font-bold text-sm sm:text-base hover:bg-[#f0b955] transition-all shadow-[0_0_32px_rgba(229,169,60,0.35)]"
              >
                <DoorOpen size={18} aria-hidden="true" />
                <span>Enter 3D Temple Museum</span>
              </button>

              <button
                type="button"
                onClick={onSwitchToCatalog}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0b0f17]/80 backdrop-blur-md border border-white/15 text-[#f1efe9] font-mono2 text-xs font-medium hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                <LayoutGrid size={15} aria-hidden="true" />
                <span>Browse Catalog &amp; Skills</span>
              </button>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-mono2 text-[11px] text-[#aeb6c4] hover:text-[#e5a93c] transition-colors"
            >
              <span>Continue scrolling past museum</span>
              <ArrowDown size={13} aria-hidden="true" />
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
          <div className="absolute top-0 inset-x-0 z-20 px-4 sm:px-6 py-3.5 bg-gradient-to-b from-[#07090d]/90 via-[#07090d]/45 to-transparent flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={exitMuseum}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#e5a93c] text-[#07090d] font-mono2 text-xs font-bold hover:bg-[#f0b955] transition-colors shadow"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Exit Temple</span>
              </button>
              <span className="hidden sm:inline-flex items-center gap-2 font-mono2 text-[11px] text-[#e5a93c] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-pulse" />
                <span>HALL OF RECORDS · 58 EXHIBITS</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoTour((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-mono2 transition-colors ${
                  autoTour
                    ? "bg-[#22d3ee] border-[#22d3ee] text-[#07090d] font-semibold"
                    : "bg-[#0b0f17]/80 border-white/15 text-[#f1efe9] hover:border-[#22d3ee]"
                }`}
              >
                {autoTour ? <Pause size={12} /> : <Play size={12} />}
                <span>{autoTour ? "Pause Tour" : "Auto-Tour"}</span>
              </button>

              <button
                type="button"
                onClick={() => teleportTo("university", 10.6)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0b0f17]/80 border border-white/15 text-[11px] font-mono2 text-[#cbd2de] hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Altar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  exitMuseum();
                  onSwitchToCatalog();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0b0f17]/80 border border-white/15 text-[11px] font-mono2 text-[#cbd2de] hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                <LayoutGrid size={12} aria-hidden="true" />
                <span>Catalog</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0b0f17]/80 border border-white/15 text-[11px] font-mono2 text-[#cbd2de] hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                <span className="hidden md:inline">
                  {isFullscreen ? "Windowed" : "Fullscreen"}
                </span>
              </button>
            </div>
          </div>

          {/* Live Raycasted Exhibit Plaque HUD on Hover */}
          {hoveredExhibit && (
            <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-20 max-w-md w-[90%] rounded-xl bg-[#0a0e16]/90 backdrop-blur-md border border-[#e5a93c]/50 px-4 py-3 shadow-2xl">
              <div className="flex items-center justify-between gap-2 font-mono2 text-[10px] text-[#e5a93c]">
                <span className="truncate">
                  {hoveredExhibit.catalogNo} · {hoveredExhibit.issuer}
                </span>
                <span className="inline-flex items-center gap-1 text-[#22d3ee] shrink-0">
                  <ZoomIn size={11} aria-hidden="true" />
                  <span>Click to Inspect</span>
                </span>
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#f1efe9]">
                {hoveredExhibit.title}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {hoveredExhibit.skills.slice(0, 5).map((s) => (
                  <span
                    key={s}
                    className="font-mono2 text-[10px] px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[#cbd2de]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Wing Teleport & Controls Bar */}
          <div className="absolute bottom-0 inset-x-0 z-20 px-4 py-3.5 bg-gradient-to-t from-[#07090d]/95 via-[#07090d]/70 to-transparent space-y-2">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {WING_Z_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => teleportTo(stop.id, stop.z)}
                  className={`px-2.5 py-1 rounded-lg font-mono2 text-[11px] transition-all ${
                    activeStop === stop.id
                      ? "bg-[#e5a93c] text-[#07090d] font-bold shadow"
                      : "bg-[#0b0f17]/80 border border-white/12 text-[#cbd2de] hover:border-[#e5a93c] hover:text-[#e5a93c]"
                  }`}
                >
                  {stop.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono2 text-[10px] text-[#949dae]">
              <span className="inline-flex items-center gap-1">
                <Move size={11} className="text-[#e5a93c]" aria-hidden="true" /> Drag to Look
              </span>
              <span className="inline-flex items-center gap-1">
                <Compass size={11} className="text-[#22d3ee]" aria-hidden="true" /> Scroll / WASD or Auto-Tour
              </span>
              <span className="inline-flex items-center gap-1">
                <Sparkles size={11} className="text-[#e5a93c]" aria-hidden="true" /> Click Any Frame to Inspect · ESC to Exit
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
