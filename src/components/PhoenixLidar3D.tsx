import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Camera,
  Crosshair,
  Eye,
  Flame,
  Navigation,
  Pause,
  Play,
  Radar,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";

type CameraView = "iso" | "follow" | "top";

interface MissionStage {
  id: number;
  short: string;
  title: string;
  status: string;
  topic: string;
  detail: string;
  accent: string;
  /** Normalized mission progress [0..1] where this stage starts */
  startT: number;
}

const MISSION_STAGES: MissionStage[] = [
  {
    id: 0,
    short: "1 · Patrol",
    title: "Cold-Aisle Patrol & SLAM",
    status: "PATROL_ACTIVE",
    topic: "/scan · rf2o_laser_odometry",
    detail: "LD06 360° TOF LiDAR maps Rack Banks A & B in real time with zero wheel-slip drift.",
    accent: "text-[#22d3ee]",
    startT: 0.0,
  },
  {
    id: 1,
    short: "2 · Casualty",
    title: "Casualty Life Detection",
    status: "CASUALTY_DETECTED",
    topic: "robot/human_detected (FALLEN 94%)",
    detail: "Neural vision flags an incapacitated technician near Sector B2 and logs coordinates.",
    accent: "text-[#facc15]",
    startT: 0.2,
  },
  {
    id: 2,
    short: "3 · Avoid Cart",
    title: "Dynamic Obstacle Replanning",
    status: "OBSTACLE_AVOIDANCE",
    topic: "/local_costmap · Nav2",
    detail: "LiDAR detects the maintenance crash cart in the aisle; Nav2 bends the path south around it.",
    accent: "text-[#e5a93c]",
    startT: 0.4,
  },
  {
    id: 3,
    short: "4 · 30cm Lock",
    title: "0.30m Thermal Standoff Lock",
    status: "STANDOFF_LOCKED",
    topic: "ambers/robot/navigation/target",
    detail: "Rover halts at a safe 0.30 m thermal standoff from Rack A4 and slews the 2-DOF turret.",
    accent: "text-[#f05a28]",
    startT: 0.64,
  },
  {
    id: 4,
    short: "5 · Suppress",
    title: "2-DOF Turret & 24V Suppression",
    status: "SUPPRESSION_ACTIVE",
    topic: "robot/pump · 24V_INTERLOCK",
    detail: "Pan-tilt nozzle locks onto the flame root and discharges a pressurized water stream.",
    accent: "text-[#38bdf8]",
    startT: 0.78,
  },
];

// AABB obstacles in Three.js XZ plane (mapped from phoenix_datacenter_world.sdf: X -> X, SDF_Y -> -Z)
interface BoxObstacle {
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  h: number;
  label: string;
  isIncident?: boolean;
  isCart?: boolean;
}

const OBSTACLES: BoxObstacle[] = [
  // North Server Rack Bank A (SDF y = +1.55 -> Three z = -1.55)
  { cx: 0.5, cz: -1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "A1" },
  { cx: 1.5, cz: -1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "A2" },
  { cx: 2.5, cz: -1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "A3" },
  { cx: 3.7, cz: -1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "A4", isIncident: true },
  { cx: 4.9, cz: -1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "A5" },
  // South Server Rack Bank B (SDF y = -1.55 -> Three z = +1.55)
  { cx: 0.5, cz: 1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "B1" },
  { cx: 1.5, cz: 1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "B2" },
  { cx: 2.5, cz: 1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "B3" },
  { cx: 3.7, cz: 1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "B4" },
  { cx: 4.9, cz: 1.55, hx: 0.425, hz: 0.475, h: 1.9, label: "B5" },
  // Maintenance Crash Cart in aisle (SDF x=2.3, y=0.18 -> Three x=2.3, z=-0.18)
  { cx: 2.3, cz: -0.18, hx: 0.28, hz: 0.23, h: 0.76, label: "CART", isCart: true },
];

const FIRE_POS = new THREE.Vector3(3.7, 0.22, -0.95);
const CASUALTY_POS = new THREE.Vector3(1.2, 0.08, 0.65);

/** Fast 2D slab raycast against AABB obstacles for authentic 360° LD06 LiDAR returns */
function raycastLidar2D(
  ox: number,
  oz: number,
  dx: number,
  dz: number,
  maxRange: number
): { dist: number; hitCart: boolean; hitIncident: boolean } {
  let minDist = maxRange;
  let hitCart = false;
  let hitIncident = false;

  // Room boundaries
  const walls: [number, number, number, number][] = [
    [-2.0, -3.4, 7.0, -3.4],
    [-2.0, 3.4, 7.0, 3.4],
    [-2.0, -3.4, -2.0, 3.4],
    [6.6, -3.4, 6.6, 3.4],
  ];
  // Check bounding box of room directly
  if (Math.abs(dx) > 1e-5) {
    const tWest = (-1.6 - ox) / dx;
    if (tWest > 0.15 && tWest < minDist) minDist = tWest;
    const tEast = (6.4 - ox) / dx;
    if (tEast > 0.15 && tEast < minDist) minDist = tEast;
  }
  if (Math.abs(dz) > 1e-5) {
    const tNorth = (-2.9 - oz) / dz;
    if (tNorth > 0.15 && tNorth < minDist) minDist = tNorth;
    const tSouth = (2.9 - oz) / dz;
    if (tSouth > 0.15 && tSouth < minDist) minDist = tSouth;
  }
  void walls;

  for (let i = 0; i < OBSTACLES.length; i++) {
    const b = OBSTACLES[i];
    const minX = b.cx - b.hx;
    const maxX = b.cx + b.hx;
    const minZ = b.cz - b.hz;
    const maxZ = b.cz + b.hz;

    let tmin = -Infinity;
    let tmax = Infinity;

    if (Math.abs(dx) > 1e-6) {
      const tx1 = (minX - ox) / dx;
      const tx2 = (maxX - ox) / dx;
      tmin = Math.max(tmin, Math.min(tx1, tx2));
      tmax = Math.min(tmax, Math.max(tx1, tx2));
    } else if (ox < minX || ox > maxX) {
      continue;
    }

    if (Math.abs(dz) > 1e-6) {
      const tz1 = (minZ - oz) / dz;
      const tz2 = (maxZ - oz) / dz;
      tmin = Math.max(tmin, Math.min(tz1, tz2));
      tmax = Math.min(tmax, Math.max(tz1, tz2));
    } else if (oz < minZ || oz > maxZ) {
      continue;
    }

    if (tmax >= Math.max(0.18, tmin) && tmin > 0.18 && tmin < minDist) {
      minDist = tmin;
      hitCart = Boolean(b.isCart);
      hitIncident = Boolean(b.isIncident);
    }
  }

  return { dist: minDist, hitCart, hitIncident };
}

function getStageFromProgress(p: number): number {
  for (let i = MISSION_STAGES.length - 1; i >= 0; i--) {
    if (p >= MISSION_STAGES[i].startT) return i;
  }
  return 0;
}

export function PhoenixLidar3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [cameraView, setCameraView] = useState<CameraView>("iso");
  const [stageIdx, setStageIdx] = useState(0);
  const [telemetry, setTelemetry] = useState({
    x: -0.5,
    y: 0.0,
    yawDeg: 0,
    water: 100,
    fireIntensity: 100,
  });

  const playingRef = useRef(playing);
  playingRef.current = playing;
  const viewRef = useRef<CameraView>(cameraView);
  viewRef.current = cameraView;

  // Shared mutable simulation state so stage buttons can scrub seamlessly
  const simRef = useRef({
    progress: 0.0,
    orbitYaw: 0.62,
    orbitPitch: 0.56,
    orbitDist: 5.8,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const jumpToStage = (idx: number) => {
    simRef.current.progress = MISSION_STAGES[idx].startT + 0.005;
    setStageIdx(idx);
  };

  const resetMission = () => {
    simRef.current.progress = 0;
    setStageIdx(0);
    setPlaying(true);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a10);
    scene.fog = new THREE.FogExp2(0x070a10, 0.048);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // ── Studio + Datacenter Lighting ──────────────────────────────────
    const hemi = new THREE.HemisphereLight(0x8bb8ff, 0x101520, 0.75);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xdbeafe, 1.15);
    dirLight.position.set(2.5, 7.5, 4.0);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rimLight.position.set(-3.0, 4.0, -4.0);
    scene.add(rimLight);

    const fireLight = new THREE.PointLight(0xff5a1f, 3.2, 5.5, 1.8);
    fireLight.position.set(FIRE_POS.x, 0.85, FIRE_POS.z);
    scene.add(fireLight);

    // ── Datacenter Floor + Cold Aisle Striping ────────────────────────
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 10),
      new THREE.MeshStandardMaterial({
        color: 0x0c1018,
        roughness: 0.55,
        metalness: 0.25,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(2.2, 0, 0);
    scene.add(floor);

    const floorGrid = new THREE.GridHelper(12, 24, 0x1e293b, 0x131b29);
    floorGrid.position.set(2.2, 0.004, 0);
    scene.add(floorGrid);

    // Cyber-blue Cold Aisle Safety Borders (matching phoenix_datacenter_world.sdf)
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.75 });
    [-0.92, 0.92].forEach((zPos) => {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.008, 0.045), stripeMat);
      stripe.position.set(2.3, 0.006, zPos);
      scene.add(stripe);
    });

    // ── Server Racks & Maintenance Crash Cart ─────────────────────────
    const rackMat = new THREE.MeshStandardMaterial({
      color: 0x141923,
      roughness: 0.45,
      metalness: 0.6,
    });
    const incidentRackMat = new THREE.MeshStandardMaterial({
      color: 0x2c1317,
      roughness: 0.45,
      metalness: 0.5,
      emissive: 0x450a0a,
      emissiveIntensity: 0.45,
    });
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.65 });
    const ledGreenMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const ledCyanMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
    const ledAlarmMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    let cartCostmapRing: THREE.Mesh | null = null;

    OBSTACLES.forEach((b) => {
      if (b.isCart) {
        // Silver Maintenance Crash Cart with Diagnostic Laptop
        const cartGroup = new THREE.Group();
        cartGroup.position.set(b.cx, 0, b.cz);

        const cartMat = new THREE.MeshStandardMaterial({
          color: 0x94a3b8,
          roughness: 0.35,
          metalness: 0.75,
        });
        // Two shelves + 4 corner posts
        [0.14, 0.44, 0.74].forEach((y) => {
          const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.035, 0.44), cartMat);
          shelf.position.y = y;
          cartGroup.add(shelf);
        });
        [
          [-0.24, -0.19],
          [0.24, -0.19],
          [-0.24, 0.19],
          [0.24, 0.19],
        ].forEach(([px, pz]) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.74, 8), cartMat);
          post.position.set(px, 0.37, pz);
          cartGroup.add(post);
        });
        // Glowing diagnostic laptop screen on top
        const screen = new THREE.Mesh(
          new THREE.BoxGeometry(0.02, 0.22, 0.3),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        screen.position.set(0.08, 0.86, 0);
        screen.rotation.z = -0.25;
        cartGroup.add(screen);

        // Nav2 Dynamic Costmap Inflation Ring around the cart
        cartCostmapRing = new THREE.Mesh(
          new THREE.RingGeometry(0.42, 0.48, 36),
          new THREE.MeshBasicMaterial({
            color: 0xe5a93c,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.5,
          })
        );
        cartCostmapRing.rotation.x = -Math.PI / 2;
        cartCostmapRing.position.y = 0.018;
        cartGroup.add(cartCostmapRing);

        scene.add(cartGroup);
      } else {
        // Server Cabinet
        const geo = new THREE.BoxGeometry(b.hx * 2, b.h, b.hz * 2);
        const mesh = new THREE.Mesh(geo, b.isIncident ? incidentRackMat : rackMat);
        mesh.position.set(b.cx, b.h / 2, b.cz);
        scene.add(mesh);

        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
        edges.position.copy(mesh.position);
        scene.add(edges);

        // Front LED strips facing the cold aisle
        const faceZ = b.cz < 0 ? b.cz + b.hz + 0.01 : b.cz - b.hz - 0.01;
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, b.isIncident ? 0.06 : 0.028, 0.015),
          b.isIncident ? ledAlarmMat : b.label.endsWith("2") || b.label.endsWith("4") ? ledCyanMat : ledGreenMat
        );
        led.position.set(b.cx, b.isIncident ? 1.55 : 1.35, faceZ);
        scene.add(led);

        if (!b.isIncident) {
          const led2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.02, 0.015), ledCyanMat);
          led2.position.set(b.cx, 0.85, faceZ);
          scene.add(led2);
        }
      }
    });

    // ── Collapsed Technician Casualty (Sector B2) ─────────────────────
    const casualtyGroup = new THREE.Group();
    casualtyGroup.position.set(CASUALTY_POS.x, 0, CASUALTY_POS.z);
    casualtyGroup.rotation.y = 0.22;

    const jumpsuit = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.14, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.7 })
    );
    jumpsuit.position.y = 0.07;
    casualtyGroup.add(jumpsuit);

    const vest = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.15, 0.36),
      new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xca8a04,
        emissiveIntensity: 0.55,
        roughness: 0.5,
      })
    );
    vest.position.set(0.08, 0.08, 0);
    casualtyGroup.add(vest);

    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    helmet.position.set(0.46, 0.11, 0);
    casualtyGroup.add(helmet);

    const casualtyRing = new THREE.Mesh(
      new THREE.RingGeometry(0.48, 0.54, 40),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    casualtyRing.rotation.x = -Math.PI / 2;
    casualtyRing.position.y = 0.015;
    casualtyGroup.add(casualtyRing);
    scene.add(casualtyGroup);

    // ── Fire Hazard at Rack A4 + 0.30m Thermal Standoff Ring ──────────
    const fireGroup = new THREE.Group();
    fireGroup.position.copy(FIRE_POS);

    const emberBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.24, 0.06, 20),
      new THREE.MeshBasicMaterial({ color: 0x991b1b })
    );
    emberBase.position.y = -0.19;
    fireGroup.add(emberBase);

    const flameOuter = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.58, 12),
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.85,
      })
    );
    flameOuter.position.y = 0.1;
    fireGroup.add(flameOuter);

    const flameInner = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.38, 10),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.95,
      })
    );
    flameInner.position.y = 0.06;
    fireGroup.add(flameInner);

    // 0.30m Safe Thermal Standoff Perimeter Ring
    const standoffRing = new THREE.Mesh(
      new THREE.RingGeometry(0.56, 0.61, 48),
      new THREE.MeshBasicMaterial({
        color: 0xf05a28,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.82,
      })
    );
    standoffRing.rotation.x = -Math.PI / 2;
    standoffRing.position.y = -0.2;
    fireGroup.add(standoffRing);
    scene.add(fireGroup);

    // ── Nav2 Planned Trajectory Spline (Exact Competition Demo Waypoints) ──
    const navCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.5, 0.03, 0.0),
      new THREE.Vector3(0.85, 0.03, 0.0),
      new THREE.Vector3(1.25, 0.03, 0.08),
      new THREE.Vector3(2.35, 0.03, 0.42), // swerves south around crash cart
      new THREE.Vector3(3.0, 0.03, 0.12),
      new THREE.Vector3(3.35, 0.03, -0.52), // 0.30m standoff facing Rack A4 fire
    ]);

    const navPoints = navCurve.getPoints(90);
    const navPathLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(navPoints),
      new THREE.LineBasicMaterial({
        color: 0xe5a93c,
        transparent: true,
        opacity: 0.85,
      })
    );
    scene.add(navPathLine);

    // ── Authentic Phoenix Rover Model (URDF + Physical Build) ─────────
    const roverGroup = new THREE.Group();

    // Crimson Anodized Chassis (0.465 x 0.20 x 0.355)
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(0.465, 0.18, 0.34),
      new THREE.MeshStandardMaterial({
        color: 0x8a1c2d,
        roughness: 0.38,
        metalness: 0.45,
      })
    );
    chassis.position.y = 0.15;
    roverGroup.add(chassis);

    // Black T-slot bottom rail trim
    const bottomRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.045, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.5, metalness: 0.7 })
    );
    bottomRail.position.y = 0.075;
    roverGroup.add(bottomRail);

    // 4 Rugged Off-Road Wheels with Metallic Cyan-Blue Rims
    const wheels: THREE.Group[] = [];
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.9 });
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.28,
      metalness: 0.75,
    });

    [
      [0.2, 0.068, 0.2],
      [0.2, 0.068, -0.2],
      [-0.2, 0.068, 0.2],
      [-0.2, 0.068, -0.2],
    ].forEach(([wx, wy, wz]) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.052, 18), tireMat);
      tire.rotation.x = Math.PI / 2;
      wGroup.add(tire);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.056, 12), rimMat);
      rim.rotation.x = Math.PI / 2;
      wGroup.add(rim);
      wheels.push(wGroup);
      roverGroup.add(wGroup);
    });

    // Top-Mounted 24V Diaphragm Pump Cylinder
    const pumpBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.8 })
    );
    pumpBody.rotation.z = Math.PI / 2;
    pumpBody.position.set(-0.04, 0.285, 0);
    roverGroup.add(pumpBody);

    // Rear ArUco Calibration Fiducial Plate
    const arucoPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.008, 0.11),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc })
    );
    arucoPlate.position.set(-0.24, 0.25, 0);
    roverGroup.add(arucoPlate);
    const arucoInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.01, 0.07),
      new THREE.MeshBasicMaterial({ color: 0x090b10 })
    );
    arucoInner.position.set(-0.24, 0.252, 0);
    roverGroup.add(arucoInner);

    // Black Arch Gantry + Okdo LD06 TOF LiDAR Puck
    const gantryMat = new THREE.MeshStandardMaterial({ color: 0x161b24, roughness: 0.5, metalness: 0.6 });
    [-0.12, 0.12].forEach((gz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.025), gantryMat);
      leg.position.set(0.09, 0.3, gz);
      roverGroup.add(leg);
    });
    const gantryTop = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.26), gantryMat);
    gantryTop.position.set(0.09, 0.37, 0);
    roverGroup.add(gantryTop);

    const lidarPuck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.045, 0.032, 20),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.8 })
    );
    lidarPuck.position.set(0.09, 0.395, 0);
    roverGroup.add(lidarPuck);

    const lidarRingGlow = new THREE.Mesh(
      new THREE.TorusGeometry(0.044, 0.006, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    lidarRingGlow.rotation.x = Math.PI / 2;
    lidarRingGlow.position.set(0.09, 0.395, 0);
    roverGroup.add(lidarRingGlow);

    // Front 2-DOF Pan-Tilt Turret + Cyan Precision Nozzle
    const panGroup = new THREE.Group();
    panGroup.position.set(0.23, 0.26, 0);
    const panBase = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.05, 14), gantryMat);
    panGroup.add(panBase);

    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(0.02, 0.05, 0);
    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.024, 0.16, 14),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.3, metalness: 0.55 })
    );
    nozzle.rotation.z = -Math.PI / 2;
    nozzle.position.x = 0.075;
    tiltGroup.add(nozzle);
    panGroup.add(tiltGroup);
    roverGroup.add(panGroup);

    scene.add(roverGroup);

    // ── Real 360° Raycasted LD06 LiDAR Rays & Hit-Point Cloud ─────────
    const RAY_COUNT = 96;
    const rayPositions = new Float32Array(RAY_COUNT * 2 * 3);
    const hitPositions = new Float32Array(RAY_COUNT * 3);
    const hitColors = new Float32Array(RAY_COUNT * 3);

    const rayGeo = new THREE.BufferGeometry();
    rayGeo.setAttribute("position", new THREE.BufferAttribute(rayPositions, 3));
    const rayLines = new THREE.LineSegments(
      rayGeo,
      new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.22,
      })
    );
    scene.add(rayLines);

    const hitGeo = new THREE.BufferGeometry();
    hitGeo.setAttribute("position", new THREE.BufferAttribute(hitPositions, 3));
    hitGeo.setAttribute("color", new THREE.BufferAttribute(hitColors, 3));
    const hitPoints = new THREE.Points(
      hitGeo,
      new THREE.PointsMaterial({
        size: 0.095,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
      })
    );
    scene.add(hitPoints);

    // ── Pressurized Water Suppression Particle Stream ─────────────────
    const STREAM_COUNT = 55;
    const streamPos = new Float32Array(STREAM_COUNT * 3);
    const streamGeo = new THREE.BufferGeometry();
    streamGeo.setAttribute("position", new THREE.BufferAttribute(streamPos, 3));
    const streamPoints = new THREE.Points(
      streamGeo,
      new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.08,
        transparent: true,
        opacity: 0.0,
      })
    );
    scene.add(streamPoints);

    // ── Drag-to-Orbit Pointer Interaction (No Dizzy Auto-Spin) ────────
    const onPointerDown = (e: PointerEvent) => {
      simRef.current.dragging = true;
      simRef.current.lastX = e.clientX;
      simRef.current.lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!simRef.current.dragging) return;
      const dx = e.clientX - simRef.current.lastX;
      const dy = e.clientY - simRef.current.lastY;
      simRef.current.lastX = e.clientX;
      simRef.current.lastY = e.clientY;
      simRef.current.orbitYaw -= dx * 0.007;
      simRef.current.orbitPitch = Math.max(0.22, Math.min(1.28, simRef.current.orbitPitch + dy * 0.006));
    };
    const onPointerUp = () => {
      simRef.current.dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 760;
      const h = container.clientHeight || 420;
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

    // Reusable vectors
    const roverPos = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const nozzleWorld = new THREE.Vector3();
    const camTarget = new THREE.Vector3();
    const desiredCamPos = new THREE.Vector3();
    const cyanColor = new THREE.Color(0x22d3ee);
    const amberColor = new THREE.Color(0xe5a93c);
    const redColor = new THREE.Color(0xf05a28);

    let rafId = 0;
    let lastTime = performance.now();
    let lastHudUpdate = 0;
    let lastStageReported = -1;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;

      // Advance mission progress cleanly (~22 seconds full cycle)
      if (playingRef.current) {
        simRef.current.progress += dt / 22.0;
        if (simRef.current.progress > 1.0) {
          simRef.current.progress = 0.0;
        }
      }

      const p = simRef.current.progress;
      const currentStage = getStageFromProgress(p);
      if (currentStage !== lastStageReported) {
        lastStageReported = currentStage;
        setStageIdx(currentStage);
      }

      // Drive curve completes at p = 0.68 (standoff lock), then holds position for turret aiming & suppression
      const driveT = Math.min(p / 0.68, 1.0);
      navCurve.getPointAt(driveT, roverPos);
      navCurve.getTangentAt(Math.min(driveT, 0.995), tangent);

      roverGroup.position.set(roverPos.x, 0, roverPos.z);

      // Compute yaw: follow trajectory while driving; aim straight at fire at standoff
      let targetYaw = Math.atan2(-tangent.z, tangent.x);
      if (driveT >= 0.96) {
        targetYaw = Math.atan2(-(FIRE_POS.z - roverPos.z), FIRE_POS.x - roverPos.x);
      }
      roverGroup.rotation.y = targetYaw;

      // Spin 4 wheels only when rover is moving
      const wheelSpin = driveT < 0.99 && playingRef.current ? dt * 6.5 : 0;
      wheels.forEach((w) => {
        w.rotation.z -= wheelSpin;
      });

      // Aim 2-DOF turret toward fire during stages 4 & 5
      const aiming = p >= 0.62;
      const desiredPan = aiming
        ? Math.atan2(-(FIRE_POS.z - roverPos.z), FIRE_POS.x - roverPos.x) - roverGroup.rotation.y
        : 0;
      panGroup.rotation.y += (desiredPan - panGroup.rotation.y) * 0.12;
      const desiredTilt = p >= 0.76 ? 0.14 : 0.02;
      tiltGroup.rotation.z += (desiredTilt - tiltGroup.rotation.z) * 0.12;

      // Real 360° Raycasted LD06 LiDAR from Rover's exact world position
      const lidarOx = roverPos.x + Math.cos(roverGroup.rotation.y) * 0.09;
      const lidarOz = roverPos.z - Math.sin(roverGroup.rotation.y) * 0.09;
      const lidarY = 0.395;
      const spinOffset = elapsed * 2.2;

      const rAttr = rayGeo.getAttribute("position") as THREE.BufferAttribute;
      const hAttr = hitGeo.getAttribute("position") as THREE.BufferAttribute;
      const cAttr = hitGeo.getAttribute("color") as THREE.BufferAttribute;

      for (let i = 0; i < RAY_COUNT; i++) {
        const angle = (i / RAY_COUNT) * Math.PI * 2 + spinOffset;
        const dx = Math.cos(angle);
        const dz = Math.sin(angle);
        const hit = raycastLidar2D(lidarOx, lidarOz, dx, dz, 4.6);

        const hx = lidarOx + dx * hit.dist;
        const hz = lidarOz + dz * hit.dist;

        // Ray segment
        rAttr.setXYZ(i * 2, lidarOx, lidarY, lidarOz);
        rAttr.setXYZ(i * 2 + 1, hx, lidarY, hz);

        // Hit point
        hAttr.setXYZ(i, hx, lidarY, hz);

        // Color code returns: Cart = Amber, Incident Rack A4 = Flame Red, Nominal = LiDAR Cyan
        const col = hit.hitIncident ? redColor : hit.hitCart ? amberColor : cyanColor;
        cAttr.setXYZ(i, col.r, col.g, col.b);
      }
      rAttr.needsUpdate = true;
      hAttr.needsUpdate = true;
      cAttr.needsUpdate = true;

      // Suppression Water Stream & Fire Attenuation in Stage 5
      const suppressing = p >= 0.78;
      const suppressFrac = suppressing ? Math.min((p - 0.78) / 0.2, 1.0) : 0.0;
      const fireScale = Math.max(0.18, 1.0 - suppressFrac * 0.82);

      flameOuter.scale.set(
        fireScale * (1 + Math.sin(elapsed * 14) * 0.08),
        fireScale * (1 + Math.cos(elapsed * 18) * 0.14),
        fireScale * (1 + Math.sin(elapsed * 14) * 0.08)
      );
      flameInner.scale.set(
        fireScale * (1 + Math.cos(elapsed * 16) * 0.1),
        fireScale * (1 + Math.sin(elapsed * 20) * 0.16),
        fireScale * (1 + Math.cos(elapsed * 16) * 0.1)
      );
      fireLight.intensity = 3.2 * fireScale + Math.sin(elapsed * 15) * 0.25 * fireScale;

      // Pulse standoff, casualty, and cart rings contextually
      standoffRing.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.05);
      (standoffRing.material as THREE.MeshBasicMaterial).opacity = p >= 0.62 ? 0.95 : 0.45;
      (casualtyRing.material as THREE.MeshBasicMaterial).opacity =
        p >= 0.18 && p <= 0.44 ? 0.85 + Math.sin(elapsed * 8) * 0.15 : 0.28;
      if (cartCostmapRing) {
        (cartCostmapRing.material as THREE.MeshBasicMaterial).opacity =
          p >= 0.36 && p <= 0.66 ? 0.88 : 0.25;
      }

      // Water stream particle arc from nozzle tip to fire root
      const sMat = streamPoints.material as THREE.PointsMaterial;
      if (suppressing) {
        sMat.opacity = 0.92;
        nozzle.getWorldPosition(nozzleWorld);
        const sAttr = streamGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < STREAM_COUNT; i++) {
          const u = ((i / STREAM_COUNT) + elapsed * 2.6) % 1.0;
          const x = THREE.MathUtils.lerp(nozzleWorld.x, FIRE_POS.x, u);
          const z = THREE.MathUtils.lerp(nozzleWorld.z, FIRE_POS.z, u);
          const arcY = THREE.MathUtils.lerp(nozzleWorld.y, FIRE_POS.y + 0.05, u) + Math.sin(u * Math.PI) * 0.22;
          const jitter = u * 0.04;
          sAttr.setXYZ(
            i,
            x + Math.sin(i * 13 + elapsed * 20) * jitter,
            arcY,
            z + Math.cos(i * 17 + elapsed * 20) * jitter
          );
        }
        sAttr.needsUpdate = true;
      } else {
        sMat.opacity = 0.0;
      }

      // Camera View Presets (Smooth, Stable, Zero Dizzy Spin)
      const view = viewRef.current;
      if (view === "top") {
        camTarget.set(2.0, 0, 0.0);
        desiredCamPos.set(2.0, 7.6, 0.4);
      } else if (view === "follow") {
        camTarget.set(roverPos.x + 0.6, 0.28, roverPos.z - 0.15);
        desiredCamPos.set(roverPos.x - 1.9, 1.85, roverPos.z + 1.85);
      } else {
        // Isometric lab orbit controlled by user drag
        camTarget.set(1.9, 0.3, -0.1);
        const r = simRef.current.orbitDist;
        const pitch = simRef.current.orbitPitch;
        const yaw = simRef.current.orbitYaw;
        desiredCamPos.set(
          camTarget.x + Math.cos(pitch) * Math.sin(yaw) * r,
          camTarget.y + Math.sin(pitch) * r,
          camTarget.z + Math.cos(pitch) * Math.cos(yaw) * r
        );
      }

      camera.position.lerp(desiredCamPos, 0.09);
      camera.lookAt(camTarget);

      // Throttle React telemetry HUD updates to ~6 Hz
      if (now - lastHudUpdate > 160) {
        lastHudUpdate = now;
        setTelemetry({
          x: Number(roverPos.x.toFixed(2)),
          y: Number((-roverPos.z).toFixed(2)),
          yawDeg: Math.round((roverGroup.rotation.y * 180) / Math.PI),
          water: Math.round(100 - suppressFrac * 32),
          fireIntensity: Math.round(fireScale * 100),
        });
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const stage = MISSION_STAGES[stageIdx];

  return (
    <div className="rounded-xl overflow-hidden border border-white/12 bg-[#070a10] text-[#f1efe9]">
      {/* Top Mission & Camera Control Bar */}
      <div className="px-4 py-3 border-b border-white/10 bg-[#0b1019] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#22d3ee] animate-pulse" />
          <span className="font-mono2 text-xs font-medium text-[#f1efe9]">
            Datacenter Cold-Aisle Digital Twin
          </span>
          <span className="hidden sm:inline font-mono2 text-[11px] text-[#7c8596]">
            · 360° LD06 Raycast + Nav2
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Camera View Switcher */}
          <div
            role="group"
            aria-label="3D camera view"
            className="inline-flex rounded-lg border border-white/12 bg-[#070a10] p-0.5 gap-0.5"
          >
            {(
              [
                { id: "iso", label: "3D Lab", icon: Camera },
                { id: "follow", label: "Chase Rover", icon: Navigation },
                { id: "top", label: "RViz Top-Down", icon: Eye },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setCameraView(v.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono2 text-[11px] transition-colors ${
                  cameraView === v.id
                    ? "bg-[#e5a93c] text-[#07090d] font-semibold"
                    : "text-[#949dae] hover:text-white"
                }`}
              >
                <v.icon size={12} aria-hidden="true" />
                <span>{v.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] font-mono2 text-[11px] text-[#f1efe9] hover:border-[#22d3ee] transition-colors"
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>

          <button
            type="button"
            onClick={resetMission}
            aria-label="Restart mission simulation"
            className="p-1.5 rounded-lg border border-white/12 bg-white/[0.04] text-[#949dae] hover:text-white hover:border-white/30 transition-colors"
            title="Restart mission"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* 3D WebGL Viewport */}
      <div className="relative h-[360px] sm:h-[430px] w-full cursor-grab active:cursor-grabbing">
        <div ref={mountRef} className="w-full h-full" />

        {/* Top-Left Live Stage Callout */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 max-w-sm rounded-lg border border-white/12 bg-[#070a10]/85 backdrop-blur-md px-3.5 py-2.5">
          <div className="flex items-center gap-2 font-mono2 text-[11px] font-semibold">
            <Radar size={13} className={stage.accent} aria-hidden="true" />
            <span className={stage.accent}>{stage.status}</span>
          </div>
          <p className="mt-1 font-display text-sm font-bold text-[#f1efe9]">{stage.title}</p>
          <p className="mt-0.5 text-xs text-[#a8b0bf] leading-snug">{stage.detail}</p>
        </div>

        {/* Top-Right Live Telemetry Readout */}
        <div className="pointer-events-none hidden sm:block absolute top-4 right-4 rounded-lg border border-white/12 bg-[#070a10]/85 backdrop-blur-md px-3.5 py-2.5 font-mono2 text-[11px] space-y-1 text-right">
          <div className="text-[#7c8596]">{stage.topic}</div>
          <div className="text-[#f1efe9]">
            POSE: ({telemetry.x.toFixed(2)}m, {telemetry.y.toFixed(2)}m) · {telemetry.yawDeg}°
          </div>
          <div className="flex items-center justify-end gap-3 text-[10px]">
            <span className="text-[#38bdf8]">TANK {telemetry.water}%</span>
            <span className="text-[#f05a28]">FLAME {telemetry.fireIntensity}%</span>
          </div>
        </div>

        {/* Bottom Legend Bar */}
        <div className="pointer-events-none absolute bottom-3 inset-x-3.5 flex flex-wrap items-center justify-between gap-2 font-mono2 text-[10px]">
          <div className="flex flex-wrap items-center gap-3 rounded-md bg-[#070a10]/80 backdrop-blur-sm border border-white/10 px-2.5 py-1.5 text-[#cbd2de]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22d3ee]" />
              LD06 LiDAR Hits
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#e5a93c]" />
              Nav2 Path / Cart
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#facc15]" />
              Casualty (B2)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#f05a28]" />
              Rack A4 Fire (0.30m)
            </span>
          </div>

          {cameraView === "iso" && (
            <span className="hidden md:inline rounded-md bg-[#070a10]/80 border border-white/10 px-2.5 py-1.5 text-[#8d96a8]">
              Drag to orbit 3D view
            </span>
          )}
        </div>
      </div>

      {/* Interactive Stage Scrubber Strip */}
      <div className="px-4 py-3 border-t border-white/10 bg-[#0b1019] grid grid-cols-2 sm:grid-cols-5 gap-2">
        {MISSION_STAGES.map((m, idx) => {
          const active = idx === stageIdx;
          const Icon =
            idx === 0
              ? Radar
              : idx === 1
                ? ShieldAlert
                : idx === 2
                  ? Navigation
                  : idx === 3
                    ? Crosshair
                    : Flame;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => jumpToStage(idx)}
              className={`px-3 py-2 rounded-lg border text-left transition-all flex items-center gap-2 ${
                active
                  ? "bg-white/[0.08] border-[#e5a93c] text-[#f1efe9]"
                  : "bg-white/[0.02] border-white/10 text-[#8d96a8] hover:border-white/25 hover:text-white"
              }`}
            >
              <Icon size={13} className={active ? m.accent : "opacity-60"} aria-hidden="true" />
              <span className="font-mono2 text-[11px] font-medium truncate">{m.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
