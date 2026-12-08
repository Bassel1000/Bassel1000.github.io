import { useTheme } from "@/context/ThemeContext";

/**
 * Pure, textless architectural Giza Plateau elevation plate.
 * Designed as two cohesive plates of the same monograph with full uncropped geometry:
 * - Light mode: Cool limestone drafting paper (#f2f2ee) with Egyptian lapis (#1b3b6f)
 *   and patinated bronze (#9a7228) linework, hatched shadow facets, and subtle reflection datum.
 * - Dark mode: Nile basalt (#0b0d11 -> #05070a) with brushed brass (#c9a04f) and slate-lapis
 *   (#4a7fc1) contours, luminous pyramidion apex, and calibrated astrolabe arcs.
 */
export function FooterHorizonArtwork() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const palette = isDark
    ? {
        skyTop: "#0b0d11",
        skyBottom: "#06080c",
        groundBottom: "#05070a",
        accent: "#c9a04f",
        accentBright: "#e5c67d",
        secondary: "#4a7fc1",
        lineFaint: "rgba(239, 236, 230, 0.09)",
        lineMid: "rgba(201, 160, 79, 0.34)",
        ridgeFar: "#0c1017",
        ridgeNear: "#090c12",
        pyrLitTop: "#1a202c",
        pyrLitBottom: "#0e121a",
        pyrShadeTop: "#0d1017",
        pyrShadeBottom: "#06080c",
        hatchStroke: "rgba(201, 160, 79, 0.16)",
        glowOpacity: 0.22,
        capstoneFill: "rgba(201, 160, 79, 0.34)",
      }
    : {
        skyTop: "#f2f2ee",
        skyBottom: "#e7e6de",
        groundBottom: "#e1e0d6",
        accent: "#9a7228",
        accentBright: "#b88933",
        secondary: "#1b3b6f",
        lineFaint: "rgba(27, 59, 111, 0.1)",
        lineMid: "rgba(27, 59, 111, 0.34)",
        ridgeFar: "#e9e8e0",
        ridgeNear: "#e2e1d7",
        pyrLitTop: "#f6f5f0",
        pyrLitBottom: "#e4e3da",
        pyrShadeTop: "#d7d8d2",
        pyrShadeBottom: "#c7cad0",
        hatchStroke: "rgba(27, 59, 111, 0.16)",
        glowOpacity: 0.14,
        capstoneFill: "rgba(154, 114, 40, 0.28)",
      };

  const horizonY = 290;

  const radialTicks = Array.from({ length: 37 }, (_, i) => {
    const angleDeg = 180 + i * 5;
    const rad = (angleDeg * Math.PI) / 180;
    const isMajor = i % 6 === 0;
    const r1 = isMajor ? 214 : 220;
    const r2 = 232;
    return {
      x1: 720 + Math.cos(rad) * r1,
      y1: horizonY + Math.sin(rad) * r1,
      x2: 720 + Math.cos(rad) * r2,
      y2: horizonY + Math.sin(rad) * r2,
      isMajor,
    };
  });

  const horizonTicks = Array.from({ length: 45 }, (_, i) => {
    const x = 60 + i * 30;
    const major = i % 4 === 0;
    return { x, major };
  });

  return (
    <div aria-hidden="true" className="relative w-full select-none overflow-hidden">
      <svg
        viewBox="0 0 1440 410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Seamless top-to-bottom atmospheric wash */}
          <linearGradient id="plateSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="70.5%" stopColor={palette.skyBottom} />
            <stop offset="70.7%" stopColor={palette.groundBottom} />
            <stop offset="100%" stopColor={palette.skyTop} />
          </linearGradient>

          {/* Subtle zenith radiance behind Great Pyramid */}
          <radialGradient id="apexRadiance" cx="50%" cy="71%" r="34%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={palette.glowOpacity} />
            <stop
              offset="55%"
              stopColor={palette.secondary}
              stopOpacity={palette.glowOpacity * 0.35}
            />
            <stop offset="100%" stopColor={palette.skyBottom} stopOpacity="0" />
          </radialGradient>

          {/* Lit pyramid facet gradient */}
          <linearGradient id="pyrLitFace" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor={palette.pyrLitTop} />
            <stop offset="100%" stopColor={palette.pyrLitBottom} />
          </linearGradient>

          {/* Shadowed pyramid facet gradient */}
          <linearGradient id="pyrShadeFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.pyrShadeTop} />
            <stop offset="100%" stopColor={palette.pyrShadeBottom} />
          </linearGradient>

          {/* Horizon accent line */}
          <linearGradient id="horizonDatum" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0" />
            <stop offset="14%" stopColor={palette.accent} stopOpacity="0.45" />
            <stop offset="50%" stopColor={palette.accentBright} stopOpacity="0.95" />
            <stop offset="86%" stopColor={palette.accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </linearGradient>

          {/* Architectural reflection fade */}
          <linearGradient id="reflectionFade" x1="0" y1="290" x2="0" y2="386" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={isDark ? "0.42" : "0.35"} />
            <stop offset="75%" stopColor={palette.accent} stopOpacity={isDark ? "0.14" : "0.12"} />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </linearGradient>

          {/* Fine diagonal architectural hatching for shadowed faces */}
          <pattern
            id="architecturalHatch"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke={palette.hatchStroke} strokeWidth="1" />
          </pattern>
        </defs>

        {/* Base atmospheric plate */}
        <rect x="0" y="0" width="1440" height="410" fill="url(#plateSkyGrad)" />
        <rect x="0" y="0" width="1440" height={horizonY} fill="url(#apexRadiance)" />

        {/* Architectural drafting grid & elevation datums */}
        <g stroke={palette.lineFaint} strokeWidth="0.75">
          <line x1="0" y1="108" x2="1440" y2="108" />
          <line x1="0" y1="170" x2="1440" y2="170" />
          <line x1="0" y1="230" x2="1440" y2="230" />
          <line x1="720" y1="28" x2="720" y2={horizonY} />
          <line x1="395" y1="136" x2="395" y2={horizonY} strokeDasharray="2 6" />
          <line x1="1015" y1="104" x2="1015" y2={horizonY} strokeDasharray="2 6" />
        </g>

        {/* Concentric Celestial Astrolabe Rings — fully contained inside viewBox */}
        <g>
          {/* Outer fine framing arc (r=262 -> top at y=28, completely uncropped) */}
          <path
            d={`M ${720 - 262} ${horizonY} A 262 262 0 0 1 ${720 + 262} ${horizonY}`}
            stroke={palette.lineFaint}
            strokeWidth="0.9"
          />
          {/* Main calibrated arc (r=232 -> top at y=58) */}
          <path
            d={`M ${720 - 232} ${horizonY} A 232 232 0 0 1 ${720 + 232} ${horizonY}`}
            stroke={palette.lineMid}
            strokeWidth="1"
          />
          {/* Inner dashed meridian arc (r=188) */}
          <path
            d={`M ${720 - 188} ${horizonY} A 188 188 0 0 1 ${720 + 188} ${horizonY}`}
            stroke={palette.lineFaint}
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* 37 calibrated azimuth ticks along outer arc */}
          {radialTicks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? palette.accent : palette.secondary}
              strokeOpacity={t.isMajor ? 0.72 : 0.34}
              strokeWidth={t.isMajor ? 1.25 : 0.85}
            />
          ))}

          {/* Cardinal zenith diamond above Khufu */}
          <polygon
            points="720,51 725,58 720,65 715,58"
            fill={palette.accent}
            fillOpacity="0.85"
          />
        </g>

        {/* Distant Plateau Ridge Silhouettes */}
        <path
          d={`M 0 ${horizonY} L 0 266 L 140 248 L 265 262 L 350 254 L 1140 260 L 1280 244 L 1440 264 L 1440 ${horizonY} Z`}
          fill={palette.ridgeFar}
        />
        <path
          d={`M 0 ${horizonY} L 0 278 L 190 268 L 310 276 L 1165 274 L 1315 262 L 1440 276 L 1440 ${horizonY} Z`}
          fill={palette.ridgeNear}
        />

        {/* 1. Menkaure (Left) */}
        <g>
          <polygon points={`255,${horizonY} 395,174 535,${horizonY}`} fill="url(#pyrLitFace)" />
          <polygon points={`395,174 535,${horizonY} 434,${horizonY}`} fill="url(#pyrShadeFace)" />
          <polygon points={`395,174 535,${horizonY} 434,${horizonY}`} fill="url(#architecturalHatch)" />
          <polyline
            points={`255,${horizonY} 395,174 535,${horizonY}`}
            stroke={palette.secondary}
            strokeOpacity={isDark ? "0.6" : "0.55"}
            strokeWidth="1.1"
          />
          <line
            x1="395"
            y1="174"
            x2="434"
            y2={horizonY}
            stroke={palette.accent}
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
        </g>

        {/* 2. Khafre (Right) */}
        <g>
          <polygon points={`845,${horizonY} 1015,132 1185,${horizonY}`} fill="url(#pyrLitFace)" />
          <polygon points={`1015,132 1185,${horizonY} 1066,${horizonY}`} fill="url(#pyrShadeFace)" />
          <polygon
            points={`1015,132 1185,${horizonY} 1066,${horizonY}`}
            fill="url(#architecturalHatch)"
          />
          {/* Smooth limestone cap detail */}
          <polygon
            points="978,166 1015,132 1052,166 1026,166"
            fill={palette.accent}
            fillOpacity={isDark ? "0.14" : "0.12"}
          />
          <polyline
            points={`845,${horizonY} 1015,132 1185,${horizonY}`}
            stroke={palette.secondary}
            strokeOpacity={isDark ? "0.68" : "0.62"}
            strokeWidth="1.15"
          />
          <line
            x1="1015"
            y1="132"
            x2="1066"
            y2={horizonY}
            stroke={palette.accent}
            strokeOpacity="0.52"
            strokeWidth="0.95"
          />
        </g>

        {/* 3. Great Pyramid of Khufu (Centerpiece) */}
        <g>
          <polygon points={`480,${horizonY} 720,92 960,${horizonY}`} fill="url(#pyrLitFace)" />
          <polygon points={`720,92 960,${horizonY} 792,${horizonY}`} fill="url(#pyrShadeFace)" />
          <polygon
            points={`720,92 960,${horizonY} 792,${horizonY}`}
            fill="url(#architecturalHatch)"
          />

          {/* Subtle stepped masonry elevation courses on lit face */}
          {[138, 174, 210, 246].map((y) => {
            const t = (y - 92) / (horizonY - 92);
            const leftX = 720 - t * 240;
            const ridgeX = 720 + t * 72;
            return (
              <line
                key={y}
                x1={leftX}
                y1={y}
                x2={ridgeX}
                y2={y}
                stroke={palette.accent}
                strokeOpacity={isDark ? "0.18" : "0.16"}
                strokeWidth="0.85"
              />
            );
          })}

          {/* Crisp outer contour & central ridge */}
          <polyline
            points={`480,${horizonY} 720,92 960,${horizonY}`}
            stroke={palette.accentBright}
            strokeOpacity={isDark ? "0.88" : "0.8"}
            strokeWidth="1.4"
          />
          <line
            x1="720"
            y1="92"
            x2="792"
            y2={horizonY}
            stroke={palette.accent}
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />

          {/* Sculpted Pyramidion Capstone */}
          <polygon
            points="690,116.75 720,92 750,116.75 729,116.75"
            fill={palette.capstoneFill}
            stroke={palette.accentBright}
            strokeWidth="1.2"
          />
        </g>

        {/* Subtle Grounded Architectural Plinth & Strata Below Horizon */}
        <g>
          {/* Soft horizon ground shadow */}
          <rect
            x="0"
            y={horizonY}
            width="1440"
            height="120"
            fill="url(#reflectionFade)"
            opacity="0.22"
          />
          {/* Clean horizontal architectural ground strata fading out cleanly */}
          <line
            x1="120"
            y1={horizonY + 24}
            x2="1320"
            y2={horizonY + 24}
            stroke={palette.lineFaint}
            strokeWidth="0.85"
          />
          <line
            x1="240"
            y1={horizonY + 48}
            x2="1200"
            y2={horizonY + 48}
            stroke={palette.lineFaint}
            strokeWidth="0.7"
            opacity="0.65"
          />
          <line
            x1="400"
            y1={horizonY + 72}
            x2="1040"
            y2={horizonY + 72}
            stroke={palette.lineFaint}
            strokeWidth="0.6"
            opacity="0.35"
          />
        </g>

        {/* Primary Horizon Baseline */}
        <line
          x1="0"
          y1={horizonY}
          x2="1440"
          y2={horizonY}
          stroke="url(#horizonDatum)"
          strokeWidth="1.35"
        />

        {/* Calibrated Drafting Scale Ticks along Horizon */}
        <g>
          {horizonTicks.map((t) => (
            <line
              key={t.x}
              x1={t.x}
              y1={horizonY}
              x2={t.x}
              y2={t.major ? horizonY + 9 : horizonY + 4}
              stroke={t.major ? palette.accent : palette.secondary}
              strokeOpacity={t.major ? 0.65 : 0.3}
              strokeWidth="1"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
