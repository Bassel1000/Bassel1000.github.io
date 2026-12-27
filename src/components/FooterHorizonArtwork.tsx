import { useTheme } from "@/context/ThemeContext";

/**
 * Architectural Giza Plateau elevation & telemetry plate.
 * Seamlessly matched to both themes with zero background seam:
 * - Dark mode (#07090d): Deep obsidian plate with brushed brass (#e5a93c) contours,
 *   luminous pyramidion apex, and calibrated LiDAR cyan (#22d3ee) astrolabe arcs.
 * - Light mode (#f4f3ee): Drafting vellum with architectural lapis (#183563) and
 *   burnished bronze (#b36b00) elevation contours, crisp hatched shadow facets, and warm horizon datum.
 */
export function FooterHorizonArtwork() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const palette = isDark
    ? {
        skyTop: "#09090b",
        skyBottom: "#0c0c10",
        groundBottom: "#070709",
        accent: "#d4af63",
        accentBright: "#ecd293",
        secondary: "#71717a",
        lineFaint: "rgba(250, 250, 250, 0.07)",
        lineMid: "rgba(212, 175, 99, 0.34)",
        ridgeFar: "#111115",
        ridgeNear: "#0c0c0f",
        pyrLitTop: "#1f1f24",
        pyrLitBottom: "#111115",
        pyrShadeTop: "#0e0e12",
        pyrShadeBottom: "#08080a",
        hatchStroke: "rgba(212, 175, 99, 0.18)",
        glowOpacity: 0.2,
        capstoneFill: "rgba(212, 175, 99, 0.38)",
        starOpacity: 0.45,
      }
    : {
        skyTop: "#fafaf9",
        skyBottom: "#f0efe9",
        groundBottom: "#e7e5dd",
        accent: "#8a6828",
        accentBright: "#a87e32",
        secondary: "#52525b",
        lineFaint: "rgba(9, 9, 11, 0.08)",
        lineMid: "rgba(138, 104, 40, 0.34)",
        ridgeFar: "#eceae2",
        ridgeNear: "#e2dfd5",
        pyrLitTop: "#fcfbf8",
        pyrLitBottom: "#eae7dd",
        pyrShadeTop: "#d4d4d8",
        pyrShadeBottom: "#c4c4ca",
        hatchStroke: "rgba(9, 9, 11, 0.14)",
        glowOpacity: 0.14,
        capstoneFill: "rgba(138, 104, 40, 0.28)",
        starOpacity: 0.0,
      };

  const horizonY = 286;

  const radialTicks = Array.from({ length: 37 }, (_, i) => {
    const angleDeg = 180 + i * 5;
    const rad = (angleDeg * Math.PI) / 180;
    const isMajor = i % 6 === 0;
    const r1 = isMajor ? 210 : 218;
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

  const calibrationStars = [
    [180, 62, 1.3],
    [310, 94, 1.1],
    [460, 48, 1.4],
    [590, 72, 1.0],
    [855, 68, 1.1],
    [985, 50, 1.4],
    [1140, 88, 1.2],
    [1275, 58, 1.3],
  ];

  return (
    <div aria-hidden="true" className="relative w-full select-none overflow-hidden">
      <svg
        viewBox="0 0 1440 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Seamless top-to-bottom atmospheric wash */}
          <linearGradient id="plateSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="72%" stopColor={palette.skyBottom} />
            <stop offset="73.5%" stopColor={palette.groundBottom} />
            <stop offset="100%" stopColor={palette.skyTop} />
          </linearGradient>

          {/* Zenith radiance behind Great Pyramid */}
          <radialGradient id="apexRadiance" cx="50%" cy="72%" r="36%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={palette.glowOpacity} />
            <stop
              offset="52%"
              stopColor={palette.secondary}
              stopOpacity={palette.glowOpacity * 0.4}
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

          {/* Horizon accent datum line */}
          <linearGradient id="horizonDatum" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0" />
            <stop offset="12%" stopColor={palette.secondary} stopOpacity="0.45" />
            <stop offset="50%" stopColor={palette.accentBright} stopOpacity="0.95" />
            <stop offset="88%" stopColor={palette.secondary} stopOpacity="0.45" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </linearGradient>

          {/* Architectural reflection fade */}
          <linearGradient id="reflectionFade" x1="0" y1="286" x2="0" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={isDark ? "0.35" : "0.28"} />
            <stop offset="70%" stopColor={palette.secondary} stopOpacity={isDark ? "0.1" : "0.08"} />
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
        <rect x="0" y="0" width="1440" height="390" fill="url(#plateSkyGrad)" />
        <rect x="0" y="0" width="1440" height={horizonY} fill="url(#apexRadiance)" />

        {/* Subtle Dark-Mode Celestial Calibration Points */}
        {isDark && (
          <g fill={palette.secondary} fillOpacity={palette.starOpacity}>
            {calibrationStars.map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        )}

        {/* Architectural drafting grid & elevation datums */}
        <g stroke={palette.lineFaint} strokeWidth="0.75">
          <line x1="0" y1="104" x2="1440" y2="104" />
          <line x1="0" y1="166" x2="1440" y2="166" />
          <line x1="0" y1="226" x2="1440" y2="226" />
          <line x1="720" y1="22" x2="720" y2={horizonY} />
          <line x1="395" y1="132" x2="395" y2={horizonY} strokeDasharray="2 6" />
          <line x1="1015" y1="100" x2="1015" y2={horizonY} strokeDasharray="2 6" />
        </g>

        {/* Concentric Celestial Astrolabe Rings */}
        <g>
          <path
            d={`M ${720 - 262} ${horizonY} A 262 262 0 0 1 ${720 + 262} ${horizonY}`}
            stroke={palette.lineFaint}
            strokeWidth="0.9"
          />
          <path
            d={`M ${720 - 232} ${horizonY} A 232 232 0 0 1 ${720 + 232} ${horizonY}`}
            stroke={palette.lineMid}
            strokeWidth="1.05"
          />
          <path
            d={`M ${720 - 188} ${horizonY} A 188 188 0 0 1 ${720 + 188} ${horizonY}`}
            stroke={palette.secondary}
            strokeOpacity={isDark ? "0.24" : "0.22"}
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />

          {radialTicks.map((t, idx) => (
            <line
              key={idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? palette.accent : palette.secondary}
              strokeOpacity={t.isMajor ? 0.8 : 0.42}
              strokeWidth={t.isMajor ? 1.3 : 0.85}
            />
          ))}

          {/* Cardinal zenith diamond above Khufu */}
          <polygon
            points="720,47 725,54 720,61 715,54"
            fill={palette.accent}
            fillOpacity="0.92"
          />
        </g>

        {/* Distant Plateau Ridge Silhouettes */}
        <path
          d={`M 0 ${horizonY} L 0 262 L 140 244 L 265 258 L 350 250 L 1140 256 L 1280 240 L 1440 260 L 1440 ${horizonY} Z`}
          fill={palette.ridgeFar}
        />
        <path
          d={`M 0 ${horizonY} L 0 274 L 190 264 L 310 272 L 1165 270 L 1315 258 L 1440 272 L 1440 ${horizonY} Z`}
          fill={palette.ridgeNear}
        />

        {/* 1. Menkaure (Left) */}
        <g>
          <polygon points={`255,${horizonY} 395,170 535,${horizonY}`} fill="url(#pyrLitFace)" />
          <polygon points={`395,170 535,${horizonY} 434,${horizonY}`} fill="url(#pyrShadeFace)" />
          <polygon points={`395,170 535,${horizonY} 434,${horizonY}`} fill="url(#architecturalHatch)" />
          <polyline
            points={`255,${horizonY} 395,170 535,${horizonY}`}
            stroke={palette.secondary}
            strokeOpacity={isDark ? "0.68" : "0.65"}
            strokeWidth="1.2"
          />
          <line
            x1="395"
            y1="170"
            x2="434"
            y2={horizonY}
            stroke={palette.accent}
            strokeOpacity="0.55"
            strokeWidth="0.95"
          />
        </g>

        {/* 2. Khafre (Right) */}
        <g>
          <polygon points={`845,${horizonY} 1015,128 1185,${horizonY}`} fill="url(#pyrLitFace)" />
          <polygon points={`1015,128 1185,${horizonY} 1066,${horizonY}`} fill="url(#pyrShadeFace)" />
          <polygon
            points={`1015,128 1185,${horizonY} 1066,${horizonY}`}
            fill="url(#architecturalHatch)"
          />
          <polygon
            points="978,162 1015,128 1052,162 1026,162"
            fill={palette.accent}
            fillOpacity={isDark ? "0.18" : "0.16"}
          />
          <polyline
            points={`845,${horizonY} 1015,128 1185,${horizonY}`}
            stroke={palette.secondary}
            strokeOpacity={isDark ? "0.75" : "0.72"}
            strokeWidth="1.25"
          />
          <line
            x1="1015"
            y1="128"
            x2="1066"
            y2={horizonY}
            stroke={palette.accent}
            strokeOpacity="0.6"
            strokeWidth="1"
          />
        </g>

        {/* 3. Great Pyramid of Khufu (Centerpiece) */}
        <g>
          <polygon points={`480,${horizonY} 720,88 960,${horizonY}`} fill="url(#pyrLitFace)" />
          <polygon points={`720,88 960,${horizonY} 792,${horizonY}`} fill="url(#pyrShadeFace)" />
          <polygon
            points={`720,88 960,${horizonY} 792,${horizonY}`}
            fill="url(#architecturalHatch)"
          />

          {[134, 170, 206, 242].map((y) => {
            const t = (y - 88) / (horizonY - 88);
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
                strokeOpacity={isDark ? "0.22" : "0.22"}
                strokeWidth="0.9"
              />
            );
          })}

          <polyline
            points={`480,${horizonY} 720,88 960,${horizonY}`}
            stroke={palette.accentBright}
            strokeOpacity={isDark ? "0.94" : "0.9"}
            strokeWidth="1.5"
          />
          <line
            x1="720"
            y1="88"
            x2="792"
            y2={horizonY}
            stroke={palette.accent}
            strokeOpacity="0.72"
            strokeWidth="1.15"
          />

          {/* Sculpted Pyramidion Capstone */}
          <polygon
            points="690,112.75 720,88 750,112.75 729,112.75"
            fill={palette.capstoneFill}
            stroke={palette.accentBright}
            strokeWidth="1.3"
          />
        </g>

        {/* Grounded Architectural Plinth & Strata Below Horizon */}
        <g>
          <rect
            x="0"
            y={horizonY}
            width="1440"
            height="104"
            fill="url(#reflectionFade)"
            opacity="0.28"
          />
          <line
            x1="120"
            y1={horizonY + 24}
            x2="1320"
            y2={horizonY + 24}
            stroke={palette.lineFaint}
            strokeWidth="0.9"
          />
          <line
            x1="240"
            y1={horizonY + 48}
            x2="1200"
            y2={horizonY + 48}
            stroke={palette.lineFaint}
            strokeWidth="0.75"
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
          strokeWidth="1.5"
        />

        {/* Calibrated Drafting Scale Ticks along Horizon */}
        <g>
          {horizonTicks.map((t) => (
            <line
              key={t.x}
              x1={t.x}
              y1={horizonY}
              x2={t.x}
              y2={t.major ? horizonY + 10 : horizonY + 5}
              stroke={t.major ? palette.accent : palette.secondary}
              strokeOpacity={t.major ? 0.78 : 0.36}
              strokeWidth="1.05"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
