import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Crosshair, Flame, Radio } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

type TelemetryMode = "slam" | "lock" | "suppress";

const modeMeta: Record<
  TelemetryMode,
  { label: string; status: string; metric: string; color: string }
> = {
  slam: {
    label: "SLAM + rf2o",
    status: "360° PLANAR LIDAR MAPPING",
    metric: "SLIP: 0.00% · LD06 TOF 10Hz",
    color: "text-cyan-500 dark:text-cyan-400",
  },
  lock: {
    label: "Target Lock",
    status: "ARUCO PNP METRIC PROJECTION",
    metric: "STANDOFF: 0.30m · FALLEN 94%",
    color: "text-amber-600 dark:text-amber-400",
  },
  suppress: {
    label: "Suppression",
    status: "2-DOF TURRET · 24V PUMP ARMED",
    metric: "PITCH: +14.2° · YAW: 038.5°",
    color: "text-orange-600 dark:text-orange-400",
  },
};

export function PhoenixLidar3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [mode, setMode] = useState<TelemetryMode>("lock");
  const modeRef = useRef<TelemetryMode>(mode);
  modeRef.current = mode;
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(4.8, 4.4, 5.8);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Arena Grid
    const grid = new THREE.GridHelper(10, 20, 0xd4a843, 0x334155);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.26;
    });
    scene.add(grid);

    // Concentric Radar Rings
    const radarRings = new THREE.Group();
    [1.2, 2.4, 3.6, 4.8].forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r - 0.015, r, 72);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0xf97316 : 0x22d3ee,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: idx === 0 ? 0.5 : 0.24,
      });
      const mesh = new THREE.Mesh(ringGeo, ringMat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.01;
      radarRings.add(mesh);
    });
    scene.add(radarRings);

    // Simulated Warehouse / Datacenter Racks (Wireframe Obstacles)
    const rackSpecs = [
      { pos: [-2.6, 0.65, -2.0], size: [1.1, 1.3, 0.6] },
      { pos: [2.8, 0.75, -1.6], size: [0.8, 1.5, 1.2] },
      { pos: [-2.4, 0.5, 2.1], size: [1.3, 1.0, 0.7] },
      { pos: [0.6, 0.6, -3.1], size: [1.5, 1.2, 0.55] },
    ];
    const rackMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
    });
    rackSpecs.forEach((r) => {
      const box = new THREE.BoxGeometry(r.size[0], r.size[1], r.size[2]);
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(box), rackMat);
      wire.position.set(r.pos[0], r.pos[1], r.pos[2]);
      scene.add(wire);
    });

    // Phoenix Robot Chassis at Origin (Gold/Obsidian Rover)
    const robotGroup = new THREE.Group();
    const chassisGeo = new THREE.BoxGeometry(0.75, 0.28, 0.95);
    const chassisMat = new THREE.MeshBasicMaterial({
      color: 0xd4a843,
      wireframe: true,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.y = 0.2;
    robotGroup.add(chassis);

    // Rotating LiDAR Turret + Laser Sweep Sector
    const lidarGroup = new THREE.Group();
    lidarGroup.position.y = 0.42;
    const lidarCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true })
    );
    lidarGroup.add(lidarCap);

    const sweepGeo = new THREE.CircleGeometry(4.6, 24, 0, Math.PI / 5);
    const sweepMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.16,
    });
    const sweepMesh = new THREE.Mesh(sweepGeo, sweepMat);
    sweepMesh.rotation.x = -Math.PI / 2;
    lidarGroup.add(sweepMesh);
    robotGroup.add(lidarGroup);
    scene.add(robotGroup);

    // Thermal Fire Target & 0.30m Standoff Ring
    const targetPos = new THREE.Vector3(2.1, 0.02, 1.65);
    const targetGroup = new THREE.Group();
    targetGroup.position.copy(targetPos);

    const flameCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26, 0),
      new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true })
    );
    flameCore.position.y = 0.35;
    targetGroup.add(flameCore);

    const standoffRing = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.68, 48),
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    standoffRing.rotation.x = -Math.PI / 2;
    targetGroup.add(standoffRing);
    scene.add(targetGroup);

    // Nav2 Planned Trajectory Spline (Robot -> Standoff Point)
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, 0),
      new THREE.Vector3(0.45, 0.08, 0.9),
      new THREE.Vector3(1.15, 0.08, 1.35),
      new THREE.Vector3(1.55, 0.08, 1.48),
    ]);
    const pathGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
    const pathMat = new THREE.LineBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.9,
    });
    const navPath = new THREE.Line(pathGeo, pathMat);
    scene.add(navPath);

    // Suppression Stream Arc (visible in suppress mode)
    const streamCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0.45, 0),
      new THREE.Vector3(1.05, 1.25, 0.82),
      new THREE.Vector3(2.1, 0.35, 1.65)
    );
    const streamGeo = new THREE.BufferGeometry().setFromPoints(streamCurve.getPoints(36));
    const streamMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.0,
    });
    const streamLine = new THREE.Line(streamGeo, streamMat);
    scene.add(streamLine);

    // LiDAR Point Cloud Ring
    const cloudCount = 180;
    const cloudPos = new Float32Array(cloudCount * 3);
    for (let i = 0; i < cloudCount; i++) {
      const a = (i / cloudCount) * Math.PI * 2;
      const rad = 3.2 + Math.sin(a * 5) * 0.55 + Math.cos(a * 3) * 0.4;
      cloudPos[i * 3] = Math.cos(a) * rad;
      cloudPos[i * 3 + 1] = 0.25 + (i % 4) * 0.12;
      cloudPos[i * 3 + 2] = Math.sin(a) * rad;
    }
    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute("position", new THREE.BufferAttribute(cloudPos, 3));
    const cloudMat = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.08,
      transparent: true,
      opacity: 0.85,
    });
    const pointCloud = new THREE.Points(cloudGeo, cloudMat);
    scene.add(pointCloud);

    // Mouse hover orbit
    let pointerX = 0;
    let pointerY = 0;
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    container.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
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
      const activeMode = modeRef.current;
      const isDark = themeRef.current === "dark";

      rackMat.color.setHex(isDark ? 0x22d3ee : 0x0e7490);
      cloudMat.color.setHex(isDark ? 0x22d3ee : 0x0284c7);

      // Rotate LiDAR sweep
      lidarGroup.rotation.y = t * (activeMode === "slam" ? 2.8 : 1.4);

      // Pulse flame core & standoff ring
      flameCore.rotation.y = t * 2.2;
      flameCore.rotation.x = t * 1.1;
      const pulse = 1 + Math.sin(t * 5) * 0.12;
      standoffRing.scale.set(pulse, pulse, 1);

      // Mode-specific visual emphasis
      sweepMat.opacity = activeMode === "slam" ? 0.28 : 0.12;
      pathMat.opacity = activeMode === "lock" || activeMode === "suppress" ? 0.95 : 0.3;
      streamMat.opacity = activeMode === "suppress" ? 0.9 : 0.0;

      // Gentle camera orbit + pointer sway
      const baseAngle = t * 0.14 + pointerX * 0.45;
      const radius = 6.8;
      camera.position.x = Math.cos(baseAngle) * radius;
      camera.position.z = Math.sin(baseAngle) * radius;
      camera.position.y = 4.2 - pointerY * 0.8;
      camera.lookAt(0.4, 0.25, 0.25);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      container.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const current = modeMeta[mode];

  return (
    <div className="mt-12 card-dark rounded-2xl overflow-hidden border border-amber-500/25 relative">
      {/* Top HUD Bar */}
      <div className="px-4 sm:px-6 py-3 border-b border-amber-500/15 flex flex-wrap items-center justify-between gap-3 bg-stone-950/5 dark:bg-black/40">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono2 text-[11px] uppercase tracking-widest text-stone-700 dark:text-stone-300 font-semibold">
            PHOENIX // LIVE 3D LIDAR TELEMETRY SIM
          </span>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="flex items-center gap-1.5">
          {(
            [
              { id: "slam", icon: Radio, label: "SLAM Scan" },
              { id: "lock", icon: Crosshair, label: "Target Lock" },
              { id: "suppress", icon: Flame, label: "Suppress" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-mono2 text-[11px] uppercase tracking-wider transition-all ${
                mode === btn.id
                  ? "bg-amber-500 text-stone-950 font-semibold shadow-sm"
                  : "bg-stone-200/70 dark:bg-stone-900/80 text-stone-600 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-300 border border-amber-500/15"
              }`}
            >
              <btn.icon size={12} />
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      <div className="relative h-[300px] sm:h-[360px] w-full cursor-crosshair">
        <div ref={mountRef} className="w-full h-full" />

        {/* Corner HUD Overlays */}
        <div className="pointer-events-none absolute top-4 left-4 sm:left-6 space-y-1">
          <div className={`font-mono2 text-[11px] font-semibold tracking-widest uppercase ${current.color}`}>
            ● {current.status}
          </div>
          <div className="font-mono2 text-[11px] text-stone-600 dark:text-stone-400">
            {current.metric}
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-4 sm:right-6 text-right font-mono2 text-[10px] text-stone-500 dark:text-stone-400 space-y-0.5">
          <div>TOPIC: ambers/robot/navigation/target</div>
          <div>MOVE CURSOR TO ORBIT CAMERA</div>
        </div>
      </div>
    </div>
  );
}
