import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useTheme } from "@/context/ThemeContext";

export type SculptureMode = "basalt" | "cad" | "lidar";

interface PharaonicTelemetrySceneProps {
  paused?: boolean;
  mode?: SculptureMode;
}

export function PharaonicTelemetryScene({
  paused = false,
  mode = "basalt",
}: PharaonicTelemetrySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  const themeRef = useRef(theme);
  themeRef.current = theme;

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const modeRef = useRef<SculptureMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.45, 8.8);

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

    // Studio IBL reflections via PMREM + RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.78;
    roomEnv.dispose();
    pmrem.dispose();

    // Physically calibrated three-point directional + hemisphere lighting
    const hemiLight = new THREE.HemisphereLight(0xf2f5fa, 0x1a1c22, 0.6);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.4);
    keyLight.position.set(5.5, 7.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7ca7de, 1.3);
    rimLight.position.set(-6, 3.5, -4);
    scene.add(rimLight);

    // Root architectural monolith group
    const monolithGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      if (w >= 1024) {
        monolithGroup.position.set(2.25, -0.05, 0);
        monolithGroup.scale.setScalar(1.08);
      } else if (w >= 768) {
        monolithGroup.position.set(1.85, -0.1, -0.3);
        monolithGroup.scale.setScalar(0.84);
      } else {
        monolithGroup.position.set(0, -0.65, -1.1);
        monolithGroup.scale.setScalar(0.72);
      }
    };
    updateGroupOffset(width);
    scene.add(monolithGroup);

    // Materials for Basalt, CAD, and LiDAR modes
    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x171b24,
      roughness: 0.38,
      metalness: 0.28,
    });

    const cadMat = new THREE.MeshBasicMaterial({
      color: 0x1b3b6f,
      transparent: true,
      opacity: 0.1,
      depthWrite: false,
    });

    const lidarTierMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: new THREE.Color(0x10131a) },
        uScanColor: { value: new THREE.Color(0xe06b3b) },
        uGridColor: { value: new THREE.Color(0xc9a04f) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          vec4 mvPos = viewMatrix * worldPos;
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uBaseColor;
        uniform vec3 uScanColor;
        uniform vec3 uGridColor;
        varying vec3 vWorldPos;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);

          // Sweeping horizontal LiDAR laser plane
          float scanY = sin(uTime * 1.35) * 1.4 - 0.2;
          float distToScan = abs(vWorldPos.y - scanY);
          float scanBand = exp(-distToScan * 14.0);
          float fineContour = smoothstep(0.92, 1.0, abs(sin(vWorldPos.y * 26.0)));

          vec3 col = uBaseColor;
          col = mix(col, uGridColor, fresnel * 0.42 + fineContour * 0.14);
          col += uScanColor * scanBand * 1.25;

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc9a04f,
      roughness: 0.24,
      metalness: 0.9,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xc9a04f,
      transparent: true,
      opacity: 0.38,
    });

    const disposables: Array<{ dispose: () => void }> = [
      basaltMat,
      cadMat,
      lidarTierMat,
      brassMat,
      edgeMat,
    ];

    // 1. Stepped Architectural Pyramid Monolith (5 tiers)
    const tiers = [
      { size: 2.35, height: 0.34, y: -1.18 },
      { size: 1.92, height: 0.32, y: -0.82 },
      { size: 1.5, height: 0.3, y: -0.48 },
      { size: 1.12, height: 0.28, y: -0.16 },
      { size: 0.76, height: 0.26, y: 0.14 },
    ];

    const pyramidGroup = new THREE.Group();
    const tierMeshes: THREE.Mesh[] = [];
    const inlayMeshes: THREE.Mesh[] = [];

    tiers.forEach((t, idx) => {
      const boxGeo = new THREE.BoxGeometry(t.size, t.height, t.size);
      const mesh = new THREE.Mesh(boxGeo, basaltMat);
      mesh.position.y = t.y;
      pyramidGroup.add(mesh);
      tierMeshes.push(mesh);

      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      const wire = new THREE.LineSegments(edgesGeo, edgeMat);
      mesh.add(wire);

      if (idx < tiers.length - 1) {
        const inlayGeo = new THREE.BoxGeometry(t.size * 0.85, 0.024, t.size * 0.85);
        const inlay = new THREE.Mesh(inlayGeo, brassMat);
        inlay.position.y = t.y + t.height * 0.5 + 0.015;
        pyramidGroup.add(inlay);
        inlayMeshes.push(inlay);
        disposables.push(inlayGeo);
      }

      disposables.push(boxGeo, edgesGeo);
    });
    monolithGroup.add(pyramidGroup);

    // 2. Custom GLSL Fresnel + Contour Pyramidion Capstone
    const capstoneGeo = new THREE.ConeGeometry(0.48, 0.7, 4, 1);
    capstoneGeo.rotateY(Math.PI / 4);
    const capstoneShaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: new THREE.Color(0x1f2430) },
        uRimColor: { value: new THREE.Color(0xdcb464) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uBaseColor;
        uniform vec3 uRimColor;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);
          float band = smoothstep(0.92, 1.0, sin(vLocalPos.y * 22.0 - uTime * 1.4));
          vec3 col = mix(uBaseColor, uRimColor, clamp(fresnel * 0.85 + band * 0.28, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });
    const capstone: THREE.Mesh<THREE.ConeGeometry, THREE.Material> = new THREE.Mesh(
      capstoneGeo,
      capstoneShaderMat
    );
    capstone.position.y = 0.88;
    monolithGroup.add(capstone);

    const capstoneEdges = new THREE.EdgesGeometry(capstoneGeo);
    const capstoneWireMat = new THREE.LineBasicMaterial({
      color: 0xe7c87e,
      transparent: true,
      opacity: 0.78,
    });
    capstone.add(new THREE.LineSegments(capstoneEdges, capstoneWireMat));
    disposables.push(capstoneGeo, capstoneShaderMat, capstoneEdges, capstoneWireMat);

    // 3. Machined Brass Gimbal Ring + Instanced Azimuth Ticks (1 draw call)
    const ringGeo = new THREE.TorusGeometry(2.42, 0.015, 12, 128);
    const outerRing = new THREE.Mesh(ringGeo, brassMat);
    outerRing.rotation.x = Math.PI * 0.46;
    outerRing.position.y = -0.35;
    monolithGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.94, 0.009, 10, 96);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: 0x5c7ca8,
      roughness: 0.32,
      metalness: 0.75,
      transparent: true,
      opacity: 0.62,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI * 0.58;
    innerRing.rotation.y = Math.PI * 0.16;
    innerRing.position.y = -0.35;
    monolithGroup.add(innerRing);

    const tickCount = 48;
    const tickGeo = new THREE.BoxGeometry(0.12, 0.014, 0.014);
    const tickInstanced = new THREE.InstancedMesh(tickGeo, brassMat, tickCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      const radius = 2.56;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(isMajor ? 1.5 : 0.75, 1, 1);
      dummy.updateMatrix();
      tickInstanced.setMatrixAt(i, dummy.matrix);
    }
    tickInstanced.instanceMatrix.needsUpdate = true;
    outerRing.add(tickInstanced);
    disposables.push(ringGeo, innerRingGeo, innerRingMat, tickGeo);

    // 4. Sparse Architectural Reference Points
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 2] = Math.sin(theta) * r - 1.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc9a04f,
      size: 0.036,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    monolithGroup.add(particles);
    disposables.push(particleGeo, particleMat);

    // Apply Theme + Render Mode cleanly
    const applyAppearance = (isDark: boolean, currentMode: SculptureMode) => {
      if (isDark) {
        basaltMat.color.setHex(0x171b24);
        brassMat.color.setHex(0xc9a04f);
        cadMat.color.setHex(0x60a5fa);
        lidarTierMat.uniforms.uBaseColor.value.setHex(0x10131a);
        lidarTierMat.uniforms.uScanColor.value.setHex(0xe06b3b);
        lidarTierMat.uniforms.uGridColor.value.setHex(0xc9a04f);
        capstoneShaderMat.uniforms.uBaseColor.value.setHex(0x1c212c);
        capstoneShaderMat.uniforms.uRimColor.value.setHex(
          currentMode === "lidar" ? 0xe06b3b : 0xdcb464
        );
        innerRingMat.color.setHex(currentMode === "lidar" ? 0xe06b3b : 0x5c7ca8);
        particleMat.color.setHex(currentMode === "lidar" ? 0xe06b3b : 0xc9a04f);
        scene.environmentIntensity = 0.8;
      } else {
        basaltMat.color.setHex(0xd8d7ce);
        brassMat.color.setHex(0x9a7228);
        cadMat.color.setHex(0x1b3b6f);
        lidarTierMat.uniforms.uBaseColor.value.setHex(0x181c24);
        lidarTierMat.uniforms.uScanColor.value.setHex(0xe06b3b);
        lidarTierMat.uniforms.uGridColor.value.setHex(0x93c5fd);
        capstoneShaderMat.uniforms.uBaseColor.value.setHex(0x1b3b6f);
        capstoneShaderMat.uniforms.uRimColor.value.setHex(
          currentMode === "lidar" ? 0xe06b3b : 0xc49a45
        );
        innerRingMat.color.setHex(currentMode === "lidar" ? 0xc2410c : 0x1b3b6f);
        particleMat.color.setHex(currentMode === "lidar" ? 0xc2410c : 0x1b3b6f);
        scene.environmentIntensity = 0.92;
      }

      if (currentMode === "cad") {
        tierMeshes.forEach((m) => (m.material = cadMat));
        inlayMeshes.forEach((m) => (m.visible = false));
        capstone.material = cadMat;
        edgeMat.color.setHex(isDark ? 0x60a5fa : 0x1b3b6f);
        edgeMat.opacity = 0.85;
        capstoneWireMat.color.setHex(isDark ? 0x93c5fd : 0x1b3b6f);
        capstoneWireMat.opacity = 0.95;
      } else if (currentMode === "lidar") {
        tierMeshes.forEach((m) => (m.material = lidarTierMat));
        inlayMeshes.forEach((m) => (m.visible = true));
        capstone.material = capstoneShaderMat;
        edgeMat.color.setHex(0xe06b3b);
        edgeMat.opacity = 0.55;
        capstoneWireMat.color.setHex(0xfb923c);
        capstoneWireMat.opacity = 0.88;
      } else {
        tierMeshes.forEach((m) => (m.material = basaltMat));
        inlayMeshes.forEach((m) => (m.visible = true));
        capstone.material = capstoneShaderMat;
        edgeMat.color.setHex(isDark ? 0xc9a04f : 0x1b3b6f);
        edgeMat.opacity = isDark ? 0.36 : 0.3;
        capstoneWireMat.color.setHex(isDark ? 0xe5c67d : 0x1b3b6f);
        capstoneWireMat.opacity = 0.78;
      }
    };
    applyAppearance(themeRef.current === "dark", modeRef.current);

    // Interactive Drag-to-Orbit + Pointer Parallax
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let orbitYaw = 0;
    let orbitPitch = 0;
    let velocityYaw = 0;
    let velocityPitch = 0;

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      container.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        velocityYaw = dx * 0.008;
        velocityPitch = dy * 0.005;
        orbitYaw += velocityYaw;
        orbitPitch = THREE.MathUtils.clamp(orbitPitch + velocityPitch, -0.55, 0.55);
      }
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      container.style.cursor = "grab";
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });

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

    // Pause rendering when scrolled offscreen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const timer = new THREE.Timer();
    timer.connect(document);

    let lastTheme = themeRef.current;
    let lastMode = modeRef.current;
    let accumTime = 0;

    const animate = () => {
      timer.update();
      if (!isVisible) return;

      if (lastTheme !== themeRef.current || lastMode !== modeRef.current) {
        lastTheme = themeRef.current;
        lastMode = modeRef.current;
        applyAppearance(lastTheme === "dark", lastMode);
      }

      const delta = Math.min(timer.getDelta(), 0.05);
      const isStatic = prefersReducedMotion || pausedRef.current;

      if (!isStatic) {
        accumTime += delta;
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.04;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.04;
      }

      if (!isDragging) {
        orbitYaw += velocityYaw;
        orbitPitch = THREE.MathUtils.clamp(orbitPitch + velocityPitch, -0.55, 0.55);
        velocityYaw *= 0.93;
        velocityPitch *= 0.92;
      }

      capstoneShaderMat.uniforms.uTime.value = accumTime;
      lidarTierMat.uniforms.uTime.value = accumTime;

      const spinRate = lastMode === "lidar" ? 0.24 : 0.12;
      pyramidGroup.rotation.y = Math.PI * 0.25 + accumTime * spinRate + orbitYaw;
      capstone.rotation.y = Math.PI * 0.25 - accumTime * (spinRate * 1.6) + orbitYaw;
      capstone.position.y = 0.88 + Math.sin(accumTime * 1.25) * 0.065;

      outerRing.rotation.z = accumTime * (lastMode === "lidar" ? 0.45 : 0.09);
      innerRing.rotation.z = -accumTime * (lastMode === "lidar" ? 0.3 : 0.12);

      monolithGroup.rotation.x = orbitPitch + currentPointer.y * 0.08 + scrollFactor * 0.16;
      monolithGroup.rotation.z = -currentPointer.x * 0.035;

      particles.rotation.y = accumTime * 0.025 + orbitYaw * 0.25;

      camera.position.x = currentPointer.x * 0.25;
      camera.position.y = 1.45 + currentPointer.y * 0.16 - scrollFactor * 0.45;
      camera.lookAt(monolithGroup.position.x * 0.2, -0.12, 0);

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      observer.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      tickInstanced.dispose();
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden cursor-grab touch-pan-y select-none"
    />
  );
}
