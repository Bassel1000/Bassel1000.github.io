import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

/**
 * Full-bleed Dual Pharaonic Horizon artwork for the editorial footer.
 * - Light mode: Fine-line copperplate / stipple ink engraving on warm sandstone (#f6f1e7),
 *   inspired by editorial etched-horizon footers (Aboard / Caravan).
 * - Dark mode: Starry obsidian (#07080c) cosmic night with a luminous golden celestial
 *   astrolabe rising behind the Giza pyramids and drifting champagne-gold / ember particles
 *   (Vesper / Arbor aesthetic).
 */
export function FooterHorizonArtwork() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle ambient canvas layer:
  // - Dark mode: twinkling starfield + gently rising champagne-gold / amber ember particles
  // - Light mode: ultra-fine procedural stipple grain & drifting desert dust motes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Star {
      x: number;
      y: number;
      r: number;
      baseAlpha: number;
      phase: number;
      speed: number;
      warm: boolean;
    }

    interface Ember {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      hue: string;
    }

    let stars: Star[] = [];
    let embers: Ember[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deterministic-ish rich starfield concentrated in upper 70%
      const starCount = Math.min(180, Math.floor((width * height) / 4200));
      stars = Array.from({ length: starCount }, (_, i) => {
        const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
        const s3 = Math.sin(i * 419.2 + 91.1) * 43758.5453;
        const rx = s1 - Math.floor(s1);
        const ry = s2 - Math.floor(s2);
        const rr = s3 - Math.floor(s3);
        // Fade star density near very top so it blends seamlessly with #07080c
        const yNorm = 0.08 + ry * 0.66;
        return {
          x: rx * width,
          y: yNorm * height,
          r: 0.45 + rr * 1.25,
          baseAlpha: (0.18 + rr * 0.65) * Math.min(1, yNorm * 2.8),
          phase: rr * Math.PI * 2,
          speed: 0.008 + rr * 0.018,
          warm: rr > 0.62,
        };
      });

      const emberCount = isDark ? Math.min(64, Math.floor(width / 22)) : Math.min(36, Math.floor(width / 38));
      embers = Array.from({ length: emberCount }, (_, i) => {
        const s1 = Math.sin(i * 91.7 + 17.3) * 43758.5453;
        const s2 = Math.sin(i * 173.1 + 53.9) * 43758.5453;
        const rx = s1 - Math.floor(s1);
        const ry = s2 - Math.floor(s2);
        return {
          x: width * (0.15 + rx * 0.7),
          y: height * (0.35 + ry * 0.65),
          vx: (rx - 0.5) * (isDark ? 0.16 : 0.25),
          vy: -(0.12 + ry * 0.28),
          r: isDark ? 0.8 + (i % 3) * 0.55 : 0.7 + (i % 2) * 0.45,
          alpha: isDark ? 0.25 + ry * 0.55 : 0.14 + ry * 0.22,
          hue: i % 4 === 0 ? "245, 158, 11" : "226, 190, 109",
        };
      });
    };

    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (isDark) {
        // Stars
        for (const s of stars) {
          const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(t * s.speed * 60 + s.phase);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.warm
            ? `rgba(252, 244, 217, ${s.baseAlpha * twinkle})`
            : `rgba(203, 213, 225, ${s.baseAlpha * 0.75 * twinkle})`;
          ctx.fill();
        }

        // Luminous drifting champagne-gold & ember particles rising from behind the pyramids
        for (const e of embers) {
          if (!reducedMotion) {
            e.x += e.vx + Math.sin(t * 0.9 + e.y * 0.02) * 0.08;
            e.y += e.vy;
            if (e.y < height * 0.12) {
              e.y = height * 0.92;
              e.x = width * (0.2 + Math.random() * 0.6);
            }
          }
          const topFade = Math.max(0, Math.min(1, (e.y - height * 0.12) / (height * 0.3)));
          const a = e.alpha * topFade;
          const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.2);
          grad.addColorStop(0, `rgba(${e.hue}, ${a})`);
          grad.addColorStop(1, `rgba(${e.hue}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Light mode: subtle warm bronze dust motes drifting across the engraved dunes
        for (const e of embers) {
          if (!reducedMotion) {
            e.x += 0.18 + Math.abs(e.vx);
            e.y += Math.sin(t * 0.7 + e.x * 0.01) * 0.08;
            if (e.x > width + 10) e.x = -10;
          }
          const topFade = Math.max(0, Math.min(1, (e.y - height * 0.25) / (height * 0.35)));
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(124, 88, 40, ${e.alpha * topFade * 0.55})`;
          ctx.fill();
        }
      }

      t += 0.016;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[280px] sm:h-[360px] lg:h-[430px] overflow-hidden select-none pointer-events-none"
    >
      {/* Ambient starfield / drifting particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* =====================================================================
          LIGHT MODE — Fine-Line Copperplate / Stipple Engraving on #f6f1e7
          (Inspired by Aboard & Caravan etched-horizon footers)
         ===================================================================== */}
      {!isDark && (
        <svg
          viewBox="0 0 1600 460"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Copperplate cross-hatch patterns for pyramid shadow faces & dunes */}
            <pattern
              id="hatch-dense"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(32)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke="#5b3e1e" strokeWidth="0.9" strokeOpacity="0.62" />
            </pattern>
            <pattern
              id="hatch-medium"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-24)"
            >
              <line x1="0" y1="0" x2="0" y2="8" stroke="#6b4c26" strokeWidth="0.75" strokeOpacity="0.42" />
            </pattern>
            <pattern
              id="hatch-horizontal"
              width="12"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="2.5" x2="12" y2="2.5" stroke="#7c5a2c" strokeWidth="0.65" strokeOpacity="0.34" />
            </pattern>
            <pattern
              id="hatch-cloud"
              width="14"
              height="4.5"
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="2" x2="10" y2="2" stroke="#6b4f2b" strokeWidth="0.6" strokeOpacity="0.32" />
            </pattern>

            {/* Warm golden sun-disc glow fading into #f6f1e7 */}
            <radialGradient id="light-sun-glow" cx="50%" cy="62%" r="42%">
              <stop offset="0%" stopColor="#d4a040" stopOpacity="0.22" />
              <stop offset="48%" stopColor="#d4a040" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#f6f1e7" stopOpacity="0" />
            </radialGradient>

            {/* Soft parchment ground gradients */}
            <linearGradient id="dune-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ede3d0" />
              <stop offset="100%" stopColor="#e6d9c1" />
            </linearGradient>
            <linearGradient id="dune-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efe6d5" />
              <stop offset="100%" stopColor="#dfd0b4" />
            </linearGradient>
            <linearGradient id="dune-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f2eadb" />
              <stop offset="100%" stopColor="#e5d7be" />
            </linearGradient>
          </defs>

          {/* Subtle warm radial glow behind the central Giza horizon */}
          <rect x="0" y="0" width="1600" height="460" fill="url(#light-sun-glow)" />

          {/* Fine engraved celestial astrolabe / compass arcs in the sky */}
          <g stroke="#8a622a" strokeOpacity="0.26" strokeWidth="0.85">
            <circle cx="840" cy="315" r="245" strokeDasharray="3 5" />
            <circle cx="840" cy="315" r="205" strokeOpacity="0.22" />
            <circle cx="840" cy="315" r="165" strokeDasharray="1.5 6" />
            <circle cx="840" cy="315" r="122" strokeOpacity="0.18" />
            {/* Radial engraved compass ticks */}
            {Array.from({ length: 24 }).map((_, i) => {
              const angle = (i * 15 * Math.PI) / 180;
              const x1 = 840 + Math.cos(angle) * 198;
              const y1 = 315 + Math.sin(angle) * 198;
              const x2 = 840 + Math.cos(angle) * (i % 3 === 0 ? 214 : 206);
              const y2 = 315 + Math.sin(angle) * (i % 3 === 0 ? 214 : 206);
              return y1 < 315 ? (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeOpacity={i % 3 === 0 ? 0.38 : 0.2} />
              ) : null;
            })}
            {/* Fine engraved sun rays */}
            {[-65, -45, -25, -8, 12, 32, 52, 70].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={840 + Math.cos(rad) * 126}
                  y1={315 + Math.sin(rad) * 126}
                  x2={840 + Math.cos(rad) * 265}
                  y2={315 + Math.sin(rad) * 265}
                  strokeDasharray="2 7"
                  strokeOpacity="0.2"
                />
              );
            })}
          </g>

          {/* Delicate engraved horizontal cloud banks (Aboard etching style) */}
          <g opacity="0.72">
            <path
              d="M170 212 C210 198, 265 196, 305 206 C335 190, 395 192, 425 208 C458 206, 495 212, 520 220 L145 220 Z"
              fill="url(#hatch-cloud)"
              stroke="#7c5a2c"
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
            <path
              d="M1085 186 C1130 172, 1185 170, 1230 182 C1270 164, 1345 166, 1385 186 C1425 184, 1475 192, 1505 202 L1055 202 Z"
              fill="url(#hatch-cloud)"
              stroke="#7c5a2c"
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
            <line x1="115" y1="224" x2="545" y2="224" stroke="#8a622a" strokeWidth="0.6" strokeOpacity="0.25" />
            <line x1="1030" y1="206" x2="1520" y2="206" stroke="#8a622a" strokeWidth="0.6" strokeOpacity="0.25" />
          </g>

          {/* Distant desert plateau horizon line */}
          <path
            d="M0 308 Q260 296 520 304 T1060 298 T1600 306 L1600 460 L0 460 Z"
            fill="url(#dune-far)"
          />
          <path
            d="M0 308 Q260 296 520 304 T1060 298 T1600 306"
            stroke="#7c5828"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />

          {/* === THE GREAT PYRAMIDS OF GIZA (Copperplate Engraved) === */}
          {/* Menkaure (Small Pyramid - Right) */}
          <g>
            <polygon points="1035,304 1110,236 1138,304" fill="#f3ebd9" stroke="#5b3e1e" strokeWidth="1.05" />
            <polygon points="1110,236 1182,304 1138,304" fill="#e4d4b6" stroke="#5b3e1e" strokeWidth="1.05" />
            <polygon points="1110,236 1182,304 1138,304" fill="url(#hatch-dense)" />
            {/* Limestone masonry courses */}
            {[254, 268, 282, 294].map((y) => (
              <line key={y} x1={1110 - (y - 236) * 1.05} y1={y} x2={1110 + (y - 236) * 0.4} y2={y} stroke="#7c5828" strokeWidth="0.45" strokeOpacity="0.32" />
            ))}
          </g>

          {/* Khafre (Grand Center-Right Pyramid) */}
          <g>
            <polygon points="735,308 872,174 918,308" fill="#f6efe0" stroke="#4a3117" strokeWidth="1.25" />
            <polygon points="872,174 1005,308 918,308" fill="#e2d1b0" stroke="#4a3117" strokeWidth="1.25" />
            <polygon points="872,174 1005,308 918,308" fill="url(#hatch-dense)" />
            {/* Capstone gleam */}
            <polygon points="872,174 855,191 878,191" fill="#d4a040" fillOpacity="0.28" />
            {[198, 214, 230, 246, 262, 278, 294].map((y) => (
              <line key={y} x1={872 - (y - 174) * 1.0} y1={y} x2={872 + (y - 174) * 0.34} y2={y} stroke="#7c5828" strokeWidth="0.5" strokeOpacity="0.32" />
            ))}
          </g>

          {/* Khufu (Left-Center Great Pyramid) */}
          <g>
            <polygon points="518,312 678,158 726,312" fill="#f7f1e3" stroke="#4a3117" strokeWidth="1.35" />
            <polygon points="678,158 830,312 726,312" fill="#e0cea9" stroke="#4a3117" strokeWidth="1.35" />
            <polygon points="678,158 830,312 726,312" fill="url(#hatch-dense)" />
            <polygon points="678,158 658,177 684,177" fill="#d4a040" fillOpacity="0.3" />
            {[182, 198, 214, 230, 246, 262, 278, 294].map((y) => (
              <line key={y} x1={678 - (y - 158) * 1.02} y1={y} x2={678 + (y - 158) * 0.31} y2={y} stroke="#7c5828" strokeWidth="0.5" strokeOpacity="0.34" />
            ))}
          </g>

          {/* Ancient Stone Obelisk on the right plateau */}
          <g>
            <polygon points="1264,310 1268,218 1273,208 1278,218 1282,310" fill="#f5ede0" stroke="#4a3117" strokeWidth="1.05" />
            <polygon points="1273,208 1278,218 1282,310 1273,310" fill="#dfd0b2" />
            <polygon points="1273,208 1278,218 1282,310 1273,310" fill="url(#hatch-dense)" />
            {/* Subtle vertical cartouche etching line */}
            <line x1="1270" y1="226" x2="1270" y2="296" stroke="#7c5828" strokeWidth="0.6" strokeDasharray="2 3" strokeOpacity="0.65" />
          </g>

          {/* Mid-ground sweeping dune with etched shadow side */}
          <path
            d="M0 338 C220 302, 430 332, 650 326 C890 318, 1110 288, 1340 318 C1450 332, 1540 324, 1600 318 L1600 460 L0 460 Z"
            fill="url(#dune-mid)"
          />
          <path
            d="M0 338 C220 302, 430 332, 650 326 C890 318, 1110 288, 1340 318 C1450 332, 1540 324, 1600 318"
            stroke="#5b3e1e"
            strokeWidth="1.2"
            strokeOpacity="0.72"
          />
          {/* Engraved wind-ripple contour lines on mid-ground dunes */}
          <path
            d="M40 356 C240 328, 440 354, 670 348 C900 342, 1120 314, 1360 340"
            stroke="#7c5828"
            strokeWidth="0.7"
            strokeOpacity="0.38"
            strokeDasharray="16 6"
          />
          <path
            d="M110 374 C310 348, 520 372, 760 364 C990 356, 1210 332, 1480 354"
            stroke="#7c5828"
            strokeWidth="0.65"
            strokeOpacity="0.3"
          />
          {/* Shadow cross-hatching on right dune slope */}
          <path
            d="M1110 302 C1210 298, 1290 312, 1360 322 L1360 370 L1080 370 Z"
            fill="url(#hatch-medium)"
          />

          {/* Distant Palm Grove & Oasis Silhouette (Far Left) */}
          <g stroke="#4a3117" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.82">
            {/* Palm 1 */}
            <path d="M168 326 Q164 300 172 280" strokeWidth="1.6" />
            <path d="M172 280 Q156 274 146 284 M172 280 Q158 266 152 268 M172 280 Q186 272 196 282 M172 280 Q184 266 192 268 M172 280 Q172 264 168 262" />
            {/* Palm 2 */}
            <path d="M196 328 Q201 308 195 292" strokeWidth="1.3" />
            <path d="M195 292 Q182 288 176 296 M195 292 Q208 286 216 294 M195 292 Q198 280 206 282" />
          </g>

          {/* Foreground Dramatic Sculpted Dune Ridge (Aboard-inspired lone figure + footprints) */}
          <path
            d="M0 368 C190 344, 360 358, 560 388 C780 422, 1020 398, 1270 368 C1420 350, 1525 360, 1600 372 L1600 460 L0 460 Z"
            fill="url(#dune-near)"
          />
          {/* Shaded underside of foreground ridge */}
          <path
            d="M0 368 C190 344, 360 358, 560 388 C420 412, 220 432, 0 442 Z"
            fill="url(#hatch-horizontal)"
            opacity="0.72"
          />
          <path
            d="M1270 368 C1420 350, 1525 360, 1600 372 L1600 460 L1080 460 C1150 422, 1210 388, 1270 368 Z"
            fill="url(#hatch-medium)"
            opacity="0.58"
          />
          {/* Crisp foreground ridge ink contour */}
          <path
            d="M0 368 C190 344, 360 358, 560 388 C780 422, 1020 398, 1270 368 C1420 350, 1525 360, 1600 372"
            stroke="#4a3117"
            strokeWidth="1.45"
            strokeOpacity="0.82"
          />

          {/* Trailing Footprints along the foreground crest (signature Aboard detail) */}
          <g fill="#5b3e1e" opacity="0.58">
            {[
              [210, 361], [226, 360], [243, 360], [260, 361],
              [277, 362], [294, 364], [312, 366], [329, 368],
              [346, 371], [363, 374],
            ].map(([cx, cy], idx) => (
              <ellipse key={idx} cx={cx} cy={cy + (idx % 2 === 0 ? -1.5 : 1.5)} rx="2.6" ry="1.1" transform={`rotate(${idx * 1.4} ${cx} ${cy})`} />
            ))}
          </g>

          {/* Lone Traveler / Engineer Silhouette standing atop the dune ridge gazing at the horizon */}
          <g transform="translate(382, 342)" fill="#3b2612">
            {/* Soft cast shadow on the sand */}
            <ellipse cx="-10" cy="34" rx="14" ry="2.2" fill="#5b3e1e" fillOpacity="0.32" />
            {/* Head */}
            <circle cx="0" cy="4" r="3.1" />
            {/* Cloak / Coat silhouette */}
            <path d="M-2.8 8 L3.2 8 L5.2 22 L-5.2 22 Z" />
            {/* Legs */}
            <line x1="-1.8" y1="22" x2="-2.4" y2="34" stroke="#3b2612" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="1.8" y1="22" x2="2.6" y2="34" stroke="#3b2612" strokeWidth="1.8" strokeLinecap="round" />
            {/* Subtle surveying staff */}
            <line x1="5.2" y1="7" x2="7.2" y2="34" stroke="#3b2612" strokeWidth="1.1" strokeLinecap="round" />
          </g>

          {/* Fine foreground stippled grass tufts & horizontal engraving lines */}
          <g stroke="#5b3e1e" strokeOpacity="0.32" strokeWidth="0.7">
            <line x1="80" y1="422" x2="340" y2="422" strokeDasharray="18 8 4 8" />
            <line x1="580" y1="436" x2="960" y2="436" strokeDasharray="24 10 6 10" />
            <line x1="1120" y1="428" x2="1490" y2="428" strokeDasharray="14 8 5 8" />
          </g>
        </svg>
      )}

      {/* =====================================================================
          DARK MODE — Starry Obsidian Night & Golden Celestial Astrolabe
          over the Great Pyramids (Inspired by Vesper & Arbor footers)
         ===================================================================== */}
      {isDark && (
        <svg
          viewBox="0 0 1600 460"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Luminous celestial golden-amber aura behind the pyramids */}
            <radialGradient id="dark-celestial-glow" cx="50%" cy="68%" r="44%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="28%" stopColor="#d4a843" stopOpacity="0.14" />
              <stop offset="62%" stopColor="#1e293b" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#07080c" stopOpacity="0" />
            </radialGradient>

            {/* Tighter ember core right behind the central pyramid */}
            <radialGradient id="dark-ember-core" cx="50%" cy="74%" r="18%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.34" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#07080c" stopOpacity="0" />
            </radialGradient>

            {/* Gold rim gradient for astrolabe rings */}
            <linearGradient id="gold-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fcf4d9" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#e2be6d" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#b9892f" stopOpacity="0.12" />
            </linearGradient>

            {/* Obsidian pyramid & dune fills */}
            <linearGradient id="obs-pyramid-lit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1a1d28" />
              <stop offset="100%" stopColor="#0b0d14" />
            </linearGradient>
            <linearGradient id="obs-pyramid-dark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b0d13" />
              <stop offset="100%" stopColor="#050609" />
            </linearGradient>
            <linearGradient id="obs-dune-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e111a" />
              <stop offset="100%" stopColor="#07080c" />
            </linearGradient>
            <linearGradient id="obs-dune-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b0d14" />
              <stop offset="100%" stopColor="#050608" />
            </linearGradient>
          </defs>

          {/* Atmospheric celestial & ember glows */}
          <rect x="0" y="0" width="1600" height="460" fill="url(#dark-celestial-glow)" />
          <rect x="0" y="0" width="1600" height="460" fill="url(#dark-ember-core)" />

          {/* === CELESTIAL GOLDEN ASTROLABE / ORBITAL STAR-MAP DISC (Vesper / Arbor) === */}
          <g transform="translate(800, 320)">
            {/* Outer slow-rotating orbital dial */}
            <g className="origin-center animate-[spin_140s_linear_infinite]">
              <circle r="248" stroke="url(#gold-ring)" strokeWidth="0.85" strokeDasharray="4 6" strokeOpacity="0.55" />
              <circle r="236" stroke="#e2be6d" strokeWidth="0.45" strokeOpacity="0.25" />
              {Array.from({ length: 48 }).map((_, i) => {
                const a = (i * 7.5 * Math.PI) / 180;
                const inner = i % 4 === 0 ? 226 : 231;
                return (
                  <line
                    key={i}
                    x1={Math.cos(a) * inner}
                    y1={Math.sin(a) * inner}
                    x2={Math.cos(a) * 244}
                    y2={Math.sin(a) * 244}
                    stroke="#e2be6d"
                    strokeWidth={i % 4 === 0 ? "0.95" : "0.5"}
                    strokeOpacity={i % 4 === 0 ? "0.5" : "0.24"}
                  />
                );
              })}
            </g>

            {/* Mid concentric rings & geometric star-chart */}
            <circle r="192" stroke="#e2be6d" strokeWidth="1" strokeOpacity="0.42" />
            <circle r="154" stroke="#f59e0b" strokeWidth="0.7" strokeDasharray="2 7" strokeOpacity="0.42" />
            <circle r="114" stroke="#fcf4d9" strokeWidth="0.75" strokeOpacity="0.3" />

            {/* Tilted ecliptic orbital ellipses */}
            <ellipse
              rx="285"
              ry="74"
              transform="rotate(-11)"
              stroke="#e2be6d"
              strokeWidth="0.7"
              strokeOpacity="0.28"
              strokeDasharray="6 6"
            />
            <ellipse
              rx="230"
              ry="56"
              transform="rotate(9)"
              stroke="#f59e0b"
              strokeWidth="0.65"
              strokeOpacity="0.24"
            />

            {/* Luminous orbital nodes / stars on the rings */}
            {[
              [-192, 0], [192, 0], [0, -192],
              [-136, -136], [136, -136],
              [-98, -118], [108, -110],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="4.5" fill="#f59e0b" fillOpacity="0.22" />
                <circle cx={cx} cy={cy} r="1.8" fill="#fcf4d9" fillOpacity="0.85" />
              </g>
            ))}
          </g>

          {/* Distant Orion-belt constellation lines above the pyramids (classic Giza alignment) */}
          <g stroke="#e2be6d" strokeOpacity="0.22" strokeWidth="0.7">
            <line x1="650" y1="112" x2="795" y2="96" strokeDasharray="3 4" />
            <line x1="795" y1="96" x2="942" y2="118" strokeDasharray="3 4" />
            <circle cx="650" cy="112" r="2" fill="#fcf4d9" fillOpacity="0.7" />
            <circle cx="795" cy="96" r="2.4" fill="#fef08a" fillOpacity="0.85" />
            <circle cx="942" cy="118" r="1.8" fill="#fcf4d9" fillOpacity="0.65" />
          </g>

          {/* Far obsidian horizon plateau */}
          <path
            d="M0 318 Q300 302 620 312 T1220 306 T1600 314 L1600 460 L0 460 Z"
            fill="url(#obs-dune-far)"
          />

          {/* === SILHOUETTED GREAT PYRAMIDS WITH CHAMPAGNE-GOLD RIM LIGHT === */}
          {/* Menkaure (Right) */}
          <g>
            <polygon points="995,316 1072,244 1102,316" fill="url(#obs-pyramid-lit)" />
            <polygon points="1072,244 1148,316 1102,316" fill="url(#obs-pyramid-dark)" />
            <polyline points="995,316 1072,244 1148,316" stroke="#e2be6d" strokeWidth="0.9" strokeOpacity="0.52" />
          </g>

          {/* Khufu (Left-Center) */}
          <g>
            <polygon points="480,320 632,172 682,320" fill="url(#obs-pyramid-lit)" />
            <polygon points="632,172 780,320 682,320" fill="url(#obs-pyramid-dark)" />
            <polyline points="480,320 632,172 780,320" stroke="#e2be6d" strokeWidth="1.05" strokeOpacity="0.62" />
            <line x1="632" y1="172" x2="682" y2="320" stroke="#e2be6d" strokeWidth="0.6" strokeOpacity="0.28" />
          </g>

          {/* Khafre (Center Hero Pyramid, directly centered on the celestial astrolabe) */}
          <g>
            <polygon points="675,322 800,192 844,322" fill="url(#obs-pyramid-lit)" />
            <polygon points="800,192 932,322 844,322" fill="url(#obs-pyramid-dark)" />
            {/* Luminous golden capstone & edges */}
            <polygon points="800,192 784,209 805,209" fill="#e2be6d" fillOpacity="0.24" />
            <polyline points="675,322 800,192 932,322" stroke="#fcf4d9" strokeWidth="1.2" strokeOpacity="0.72" />
            <line x1="800" y1="192" x2="844" y2="322" stroke="#e2be6d" strokeWidth="0.65" strokeOpacity="0.34" />
          </g>

          {/* Distant Obelisk Silhouette on Left */}
          <g>
            <polygon points="294,322 298,238 302,229 306,238 310,322" fill="#0d1018" stroke="#e2be6d" strokeWidth="0.75" strokeOpacity="0.45" />
          </g>

          {/* Mid-ground dark dunes with subtle golden moonlight rim */}
          <path
            d="M0 346 C240 314, 460 342, 710 334 C960 326, 1180 296, 1420 328 C1500 338, 1560 334, 1600 330 L1600 460 L0 460 Z"
            fill="#090b11"
          />
          <path
            d="M0 346 C240 314, 460 342, 710 334 C960 326, 1180 296, 1420 328 C1500 338, 1560 334, 1600 330"
            stroke="#e2be6d"
            strokeWidth="0.9"
            strokeOpacity="0.34"
          />

          {/* Foreground obsidian dune ridge */}
          <path
            d="M0 378 C220 356, 420 370, 640 398 C880 428, 1120 402, 1360 372 C1465 358, 1545 366, 1600 376 L1600 460 L0 460 Z"
            fill="url(#obs-dune-near)"
          />
          <path
            d="M0 378 C220 356, 420 370, 640 398 C880 428, 1120 402, 1360 372 C1465 358, 1545 366, 1600 376"
            stroke="#e2be6d"
            strokeWidth="1.05"
            strokeOpacity="0.45"
          />

          {/* Tiny silhouetted observer on the left ridge (echoing Arbor's tiny silhouette for monumental scale) */}
          <g transform="translate(268, 344)" fill="#07080c" stroke="#e2be6d" strokeWidth="0.45" strokeOpacity="0.55">
            <circle cx="0" cy="4" r="2.8" />
            <path d="M-2.4 7.5 L2.6 7.5 L4.2 20 L-4.2 20 Z" />
            <line x1="-1.5" y1="20" x2="-2" y2="30" strokeWidth="1.4" />
            <line x1="1.5" y1="20" x2="2.2" y2="30" strokeWidth="1.4" />
          </g>
        </svg>
      )}

      {/* Seamless top-edge atmospheric feathering into the page background (#f6f1e7 / #07080c) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f6f1e7] via-[#f6f1e7]/65 to-transparent dark:from-[#07080c] dark:via-[#07080c]/65 dark:to-transparent" />
    </div>
  );
}
