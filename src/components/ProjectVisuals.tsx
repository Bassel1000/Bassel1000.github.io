import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Lock,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  StepForward,
  XCircle,
} from "lucide-react";
import type { BarDatum, CoreProjectSlug, LinePoint } from "@/data/projectDetails";

// ═══════════════════════════════════════════════════════════════════════════
// REUSABLE MONOCHROME + CHAMPAGNE GOLD ANALYTICS CHARTS
// ═══════════════════════════════════════════════════════════════════════════

export function MetricBarChart({
  title,
  subtitle,
  max,
  data,
}: {
  title: string;
  subtitle: string;
  max: number;
  data: BarDatum[];
}) {
  return (
    <div className="surface-panel rounded-xl p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <h3 className="font-display text-base font-semibold text-[#09090b] dark:text-[#fafafa]">
          {title}
        </h3>
        <p className="mt-1 text-xs text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="mt-6 space-y-3.5">
        {data.map((d) => {
          const pct = Math.max(4, Math.min(100, (d.value / max) * 100));
          return (
            <div key={d.label} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span
                  className={
                    d.highlight
                      ? "font-medium text-[#09090b] dark:text-[#fafafa]"
                      : "text-[#52525b] dark:text-[#a1a1aa]"
                  }
                >
                  {d.label}
                </span>
                <span
                  className={`font-mono2 text-[11px] ${
                    d.highlight
                      ? "text-[#8a6828] dark:text-[#d4af63] font-medium"
                      : "text-[#71717a]"
                  }`}
                >
                  {d.unit ?? d.value}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.06] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    d.highlight
                      ? "bg-[#8a6828] dark:bg-[#d4af63]"
                      : "bg-[#09090b]/35 dark:bg-white/25"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LineTrendChart({
  title,
  subtitle,
  yLabel,
  yMin,
  yMax,
  points,
}: {
  title: string;
  subtitle: string;
  yLabel: string;
  yMin: number;
  yMax: number;
  points: LinePoint[];
}) {
  const W = 440;
  const H = 190;
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const coords = points.map((pt, i) => {
    const px = padL + (points.length > 1 ? (i / (points.length - 1)) * plotW : plotW / 2);
    const norm = (pt.y - yMin) / Math.max(1e-6, yMax - yMin);
    const py = padT + (1 - Math.max(0, Math.min(1, norm))) * plotH;
    return { px, py, label: pt.x, val: pt.y };
  });

  const lineD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.px.toFixed(1)} ${c.py.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L ${coords[coords.length - 1].px.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].px.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  return (
    <div className="surface-panel rounded-xl p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <h3 className="font-display text-base font-semibold text-[#09090b] dark:text-[#fafafa]">
          {title}
        </h3>
        <p className="mt-1 text-xs text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="mt-5">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4af63" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#d4af63" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal gridlines */}
          {[0, 0.5, 1].map((frac) => {
            const y = padT + frac * plotH;
            const val = yMax - frac * (yMax - yMin);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  className="stroke-black/10 dark:stroke-white/10"
                  strokeDasharray="3 4"
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-[#71717a] text-[9px] font-mono2"
                >
                  {Number.isInteger(val) ? val : val.toFixed(2)}
                </text>
              </g>
            );
          })}

          <text x={padL} y={10} className="fill-[#71717a] text-[9px] font-mono2">
            {yLabel}
          </text>

          <path d={areaD} fill="url(#trendFill)" />
          <path
            d={lineD}
            fill="none"
            className="stroke-[#8a6828] dark:stroke-[#d4af63]"
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {coords.map((c) => (
            <g key={c.label}>
              <circle
                cx={c.px}
                cy={c.py}
                r="3.5"
                className="fill-[#fafaf9] dark:fill-[#09090b] stroke-[#8a6828] dark:stroke-[#d4af63]"
                strokeWidth="2"
              />
              <text
                x={c.px}
                y={H - 8}
                textAnchor="middle"
                className="fill-[#71717a] text-[9px] font-mono2"
              >
                {c.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 1. CRYSTALS-KYBER NTT BUTTERFLY + WAVEFORM SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

function KyberFullSimulator() {
  const [a0, setA0] = useState(1420);
  const [a1, setA1] = useState(819);
  const [omega, setOmega] = useState(17);
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(true);

  const q = 3329;
  const prod = (a1 * omega) % q;
  const y0 = (a0 + prod) % q;
  const y1 = (a0 - prod + q * 4) % q;

  const stages = [
    { label: "FETCH BRAM", detail: `Dual-Port RAM read -> a0=${a0}, a1=${a1}` },
    { label: "TWIDDLE MUL", detail: `t = (${a1} * ${omega}) mod 3329 = ${prod}` },
    { label: "BUTTERFLY ALU", detail: `y0 = (${a0} + ${prod}) mod 3329 = ${y0} | y1 = ${y1}` },
    { label: "WRITEBACK", detail: `Committed y0=${y0}, y1=${y1} to Bank B · FSM READY` },
  ];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setStage((s) => (s + 1) % 4), 1500);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 font-mono2 text-xs">
          <label className="inline-flex items-center gap-1.5">
            <span className="text-[#71717a]">a₀</span>
            <input
              type="number"
              min={0}
              max={3328}
              value={a0}
              onChange={(e) => setA0(Math.max(0, Math.min(3328, Number(e.target.value) || 0)))}
              className="w-20 px-2 py-1 rounded border border-black/15 dark:border-white/15 bg-transparent text-[#09090b] dark:text-[#fafafa]"
            />
          </label>
          <label className="inline-flex items-center gap-1.5">
            <span className="text-[#71717a]">a₁</span>
            <input
              type="number"
              min={0}
              max={3328}
              value={a1}
              onChange={(e) => setA1(Math.max(0, Math.min(3328, Number(e.target.value) || 0)))}
              className="w-20 px-2 py-1 rounded border border-black/15 dark:border-white/15 bg-transparent text-[#09090b] dark:text-[#fafafa]"
            />
          </label>
          <label className="inline-flex items-center gap-1.5">
            <span className="text-[#71717a]">ω</span>
            <input
              type="number"
              min={1}
              max={3328}
              value={omega}
              onChange={(e) => setOmega(Math.max(1, Math.min(3328, Number(e.target.value) || 1)))}
              className="w-16 px-2 py-1 rounded border border-black/15 dark:border-white/15 bg-transparent text-[#09090b] dark:text-[#fafafa]"
            />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 font-mono2 text-xs hover:border-[#8a6828] dark:hover:border-[#d4af63] transition-colors"
          >
            {running ? <Pause size={12} /> : <Play size={12} />}
            <span>{running ? "Pause Clock" : "Run Clock"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setStage((s) => (s + 1) % 4);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] font-mono2 text-xs font-medium"
          >
            <StepForward size={12} />
            <span>Step Cycle</span>
          </button>
        </div>
      </div>

      {/* Butterfly RTL Diagram */}
      <div className="rounded-xl bg-[#09090b] border border-white/10 p-5 text-[#fafafa]">
        <svg viewBox="0 0 560 150" className="w-full h-36">
          <g strokeWidth="1.8" fill="none">
            <path
              d="M70 38 L210 38 M70 112 L210 112 M70 38 L210 112 M70 112 L210 38"
              stroke={stage >= 1 ? "#d4af63" : "#27272a"}
            />
            <path
              d="M210 38 L350 75 M210 112 L350 75"
              stroke={stage >= 2 ? "#d4af63" : "#27272a"}
            />
            <path
              d="M350 75 L490 38 M350 75 L490 112"
              stroke={stage === 3 ? "#fafafa" : "#27272a"}
            />
          </g>
          {[
            [70, 38, `a₀=${a0}`, stage === 0],
            [70, 112, `a₁=${a1}`, stage === 0],
            [210, 38, `ω=${omega}`, stage === 1],
            [210, 112, `t=${prod}`, stage === 1],
            [350, 75, "ALU ±", stage === 2],
            [490, 38, `y₀=${y0}`, stage === 3],
            [490, 112, `y₁=${y1}`, stage === 3],
          ].map(([cx, cy, lbl, hot]) => (
            <g key={String(lbl)}>
              <rect
                x={Number(cx) - 42}
                y={Number(cy) - 16}
                width="84"
                height="32"
                rx="8"
                fill={hot ? "#18181b" : "#09090b"}
                stroke={hot ? "#d4af63" : "#3f3f46"}
                strokeWidth={hot ? "1.8" : "1.1"}
              />
              <text
                x={Number(cx)}
                y={Number(cy) + 4}
                textAnchor="middle"
                fill={hot ? "#fafafa" : "#a1a1aa"}
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {lbl}
              </text>
            </g>
          ))}
        </svg>

        {/* Live Timing Waveform Strip */}
        <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-4 gap-2 font-mono2 text-[11px]">
          {stages.map((st, idx) => (
            <button
              key={st.label}
              type="button"
              onClick={() => {
                setRunning(false);
                setStage(idx);
              }}
              className={`rounded-lg p-2.5 text-left border transition-colors ${
                stage === idx
                  ? "border-[#d4af63] bg-white/[0.06] text-[#fafafa]"
                  : "border-white/10 text-[#71717a] hover:text-[#d4d4d8]"
              }`}
            >
              <div className="text-[10px] text-[#d4af63]">CLK 0{idx + 1}</div>
              <div className="mt-0.5 font-medium">{st.label}</div>
            </button>
          ))}
        </div>

        <p className="mt-3 font-mono2 text-xs text-[#d4af63]">
          <Cpu size={13} className="inline mr-2 -mt-0.5" />
          {stages[stage].detail}
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. ANKHVAULT POST-QUANTUM VAULT SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

function simpleHexHash(input: string, salt: number): string {
  let h1 = 0xdeadbeef ^ salt;
  let h2 = 0x41c6ce57 ^ (salt * 31);
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part = (n: number) => (n >>> 0).toString(16).padStart(8, "0");
  return `${part(h1)}·${part(h2)}·${part(h1 ^ h2)}·${part(h1 + h2 * 7)}`;
}

function AnkhvaultFullSimulator() {
  const [payload, setPayload] = useState("duat://license/game-id-402");
  const [op, setOp] = useState<"kem" | "dsa" | "aead">("kem");
  const [salt, setSalt] = useState(1);

  const meta = {
    kem: { name: "ML-KEM-768", spec: "NIST FIPS 203 Key Encapsulation", bytes: "pk 1,184 B · ct 1,088 B · shared 32 B" },
    dsa: { name: "ML-DSA-65", spec: "NIST FIPS 204 Lattice Signature", bytes: "pk 1,952 B · sig 3,309 B · verified" },
    aead: { name: "ChaCha20-Poly1305", spec: "AEAD Vault Record Encryption", bytes: "256-bit key · 96-bit nonce · 16 B MAC" },
  }[op];

  const digest = useMemo(() => simpleHexHash(`${op}:${payload}`, salt), [op, payload, salt]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          placeholder="Enter payload to seal or sign..."
          className="flex-1 px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 bg-transparent font-mono2 text-xs text-[#09090b] dark:text-[#fafafa]"
        />
        <button
          type="button"
          onClick={() => setSalt((s) => s + 1)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] font-mono2 text-xs font-medium shrink-0"
        >
          <RefreshCw size={13} />
          <span>Rotate Ephemeral Key</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(["kem", "dsa", "aead"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setOp(k)}
            className={`px-3 py-2.5 rounded-lg border font-mono2 text-xs transition-colors ${
              op === k
                ? "border-[#8a6828] dark:border-[#d4af63] bg-black/[0.04] dark:bg-white/[0.06] text-[#09090b] dark:text-[#fafafa] font-medium"
                : "border-black/10 dark:border-white/10 text-[#71717a] hover:text-[#09090b] dark:hover:text-[#fafafa]"
            }`}
          >
            {k === "kem" ? "ML-KEM-768" : k === "dsa" ? "ML-DSA-65" : "ChaCha20 AEAD"}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-5 font-mono2 text-xs text-[#fafafa] space-y-2.5">
        <div className="flex items-center justify-between text-[#d4af63]">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={13} />
            {meta.name} — {meta.spec}
          </span>
          <span className="text-[#71717a]">KEY GEN #{salt}</span>
        </div>
        <p className="text-[#a1a1aa]">{meta.bytes}</p>
        <div className="pt-2 border-t border-white/10 text-[#fafafa] break-all">
          <span className="text-[#71717a]">output_hex: </span>
          {digest}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. ANIMALCLEF 2026 — LIVE DBSCAN & TTA EMBEDDING CLUSTERER
// ═══════════════════════════════════════════════════════════════════════════

const BASE_ANIMALS = [
  // Individual A (Sea Turtle #1)
  { id: 0, x: 90, y: 70, dx: 14, dy: -10, gt: 0 },
  { id: 1, x: 112, y: 82, dx: -12, dy: 14, gt: 0 },
  { id: 2, x: 96, y: 98, dx: 10, dy: 12, gt: 0 },
  { id: 3, x: 124, y: 66, dx: 16, dy: -8, gt: 0 },
  // Individual B (Lynx #2)
  { id: 4, x: 255, y: 62, dx: -15, dy: -12, gt: 1 },
  { id: 5, x: 278, y: 76, dx: 12, dy: 14, gt: 1 },
  { id: 6, x: 262, y: 94, dx: -10, dy: 12, gt: 1 },
  { id: 7, x: 288, y: 58, dx: 14, dy: -10, gt: 1 },
  // Individual C (Salamander #3)
  { id: 8, x: 180, y: 175, dx: -14, dy: 12, gt: 2 },
  { id: 9, x: 204, y: 186, dx: 14, dy: -12, gt: 2 },
  { id: 10, x: 192, y: 158, dx: -10, dy: -14, gt: 2 },
  { id: 11, x: 218, y: 172, dx: 12, dy: 14, gt: 2 },
  // Individual D (Horned Lizard #4)
  { id: 12, x: 375, y: 142, dx: 14, dy: -12, gt: 3 },
  { id: 13, x: 398, y: 158, dx: -12, dy: 14, gt: 3 },
  { id: 14, x: 382, y: 174, dx: 10, dy: 12, gt: 3 },
  { id: 15, x: 408, y: 138, dx: 15, dy: -8, gt: 3 },
];

const CLUSTER_COLORS = ["#d4af63", "#fafafa", "#a1a1aa", "#f59e0b", "#38bdf8", "#34d399"];

function AnimalClefSimulator() {
  const [eps, setEps] = useState(0.36);
  const [tta, setTta] = useState(true);

  const { pts, labels, clusterCount, ari } = useMemo(() => {
    const spread = tta ? 0.25 : 1.0;
    const computed = BASE_ANIMALS.map((p) => ({
      ...p,
      cx: p.x + p.dx * spread,
      cy: p.y + p.dy * spread,
    }));

    // Connected-component DBSCAN (minPts = 2) scaled to SVG pixel space
    const radiusPx = eps * 145;
    const visited = new Array(computed.length).fill(false);
    const lbl = new Array(computed.length).fill(-1);
    let cid = 0;

    for (let i = 0; i < computed.length; i++) {
      if (visited[i]) continue;
      visited[i] = true;
      const queue = [i];
      const members: number[] = [];
      while (queue.length > 0) {
        const cur = queue.shift()!;
        members.push(cur);
        for (let j = 0; j < computed.length; j++) {
          if (visited[j]) continue;
          const dist = Math.hypot(computed[cur].cx - computed[j].cx, computed[cur].cy - computed[j].cy);
          if (dist <= radiusPx) {
            visited[j] = true;
            queue.push(j);
          }
        }
      }
      if (members.length >= 2) {
        members.forEach((m) => (lbl[m] = cid));
        cid++;
      }
    }

    // Compute pairwise agreement score as clean ARI proxy
    let agree = 0;
    let total = 0;
    for (let i = 0; i < computed.length; i++) {
      for (let j = i + 1; j < computed.length; j++) {
        total++;
        const sameGt = computed[i].gt === computed[j].gt;
        const samePred = lbl[i] !== -1 && lbl[i] === lbl[j];
        if (sameGt === samePred) agree++;
      }
    }
    const rawAri = Math.max(0.05, (agree / total - 0.55) / 0.45);
    return {
      pts: computed,
      labels: lbl,
      clusterCount: cid,
      ari: Math.min(0.96, Number(rawAri.toFixed(2))),
    };
  }, [eps, tta]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-3 font-mono2 text-xs flex-1 min-w-[220px]">
          <span className="text-[#71717a] shrink-0">DBSCAN eps: {eps.toFixed(2)}</span>
          <input
            type="range"
            min={0.14}
            max={0.75}
            step={0.02}
            value={eps}
            onChange={(e) => setEps(Number(e.target.value))}
            className="w-full accent-[#d4af63]"
          />
        </label>

        <button
          type="button"
          onClick={() => setTta((v) => !v)}
          className={`px-3.5 py-1.5 rounded-lg border font-mono2 text-xs transition-colors ${
            tta
              ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
              : "border-black/15 dark:border-white/15 text-[#71717a]"
          }`}
        >
          TTA Multi-Crop: {tta ? "ON" : "OFF"}
        </button>
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-4">
        <svg viewBox="0 0 480 230" className="w-full h-52">
          {/* Draw edges between clustered neighbors */}
          {pts.map((a, i) =>
            pts.slice(i + 1).map((b, jIdx) => {
              const j = i + 1 + jIdx;
              const d = Math.hypot(a.cx - b.cx, a.cy - b.cy);
              if (d > eps * 145) return null;
              return (
                <line
                  key={`${i}-${j}`}
                  x1={a.cx}
                  y1={a.cy}
                  x2={b.cx}
                  y2={b.cy}
                  stroke="#d4af63"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
              );
            })
          )}

          {pts.map((p, i) => {
            const c = labels[i];
            const fill = c === -1 ? "#52525b" : CLUSTER_COLORS[c % CLUSTER_COLORS.length];
            return (
              <g key={p.id}>
                <circle cx={p.cx} cy={p.cy} r={eps * 42} fill={fill} fillOpacity="0.06" />
                <circle cx={p.cx} cy={p.cy} r="5.5" fill={fill} stroke="#09090b" strokeWidth="1.5" />
              </g>
            );
          })}
        </svg>

        <div className="mt-2 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono2 text-xs">
          <span className="text-[#a1a1aa]">
            Detected Individuals: <strong className="text-[#fafafa]">{clusterCount}</strong> (Ground Truth: 4)
          </span>
          <span className="text-[#d4af63]">
            Adjusted Rand Index (ARI): <strong>{ari.toFixed(2)}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. E-COMMERCE AZURE DATA ENGINEERING PIPELINE SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

const ETL_STAGES = [
  { name: "Blob Raw", metric: "142,800 rows", detail: "Ingests raw CSV/JSON orders, products, and customer feeds into Azure Data Lake." },
  { name: "ADF Cleanse", metric: "99.4% valid", detail: "Deduplicates order IDs, normalizes ISO timestamps, and isolates malformed rows." },
  { name: "Azure SQL Star", metric: "Fact + 4 Dims", detail: "Bulk-loads FactSales joined to DimCustomer, DimProduct, DimDate, and DimRegion." },
  { name: "ML Forecast", metric: "R² 0.91", detail: "scikit-learn regression projects 30-day category demand and flags pricing drift." },
  { name: "Power BI", metric: "Live KPIs", detail: "DirectQuery executive dashboards track GMV, cohort retention, and margin." },
];

function EcommercePipelineSimulator() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setActive((s) => (s + 1) % ETL_STAGES.length), 1700);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono2 text-xs text-[#71717a]">
          Stage 0{active + 1} / 0{ETL_STAGES.length} · Azure Data Factory Batch Run
        </span>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 font-mono2 text-xs"
        >
          {running ? <Pause size={12} /> : <Play size={12} />}
          <span>{running ? "Pause Flow" : "Run Pipeline"}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {ETL_STAGES.map((st, idx) => {
          const isHot = idx === active;
          const isDone = idx < active;
          return (
            <button
              key={st.name}
              type="button"
              onClick={() => {
                setRunning(false);
                setActive(idx);
              }}
              className={`rounded-xl p-3.5 text-left border transition-all ${
                isHot
                  ? "border-[#8a6828] dark:border-[#d4af63] bg-black/[0.04] dark:bg-white/[0.06]"
                  : "border-black/10 dark:border-white/10"
              }`}
            >
              <div className="flex items-center justify-between font-mono2 text-[10px]">
                <span className={isHot || isDone ? "text-[#8a6828] dark:text-[#d4af63]" : "text-[#71717a]"}>
                  0{idx + 1}
                </span>
                <span className="text-[#71717a]">{isHot ? "ACTIVE" : isDone ? "DONE" : "WAIT"}</span>
              </div>
              <div className="mt-1.5 font-display text-sm font-semibold text-[#09090b] dark:text-[#fafafa]">
                {st.name}
              </div>
              <div className="mt-0.5 font-mono2 text-[11px] text-[#71717a]">{st.metric}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-4 font-mono2 text-xs text-[#fafafa]">
        <span className="text-[#d4af63]">{ETL_STAGES[active].name}: </span>
        <span className="text-[#d4d4d8]">{ETL_STAGES[active].detail}</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. MELTING POINT PREDICTION — STACKING ENSEMBLE & OPTUNA SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

const BASE_MODELS = [
  { id: "lgbm", name: "LightGBM", baseMae: 28.9 },
  { id: "xgb", name: "XGBoost", baseMae: 29.5 },
  { id: "rf", name: "Random Forest", baseMae: 34.4 },
  { id: "ridge", name: "Ridge Linear", baseMae: 44.2 },
];

const MOLECULES = [
  { name: "Aspirin (C₉H₈O₄)", actual: 408 },
  { name: "Caffeine (C₈H₁₀N₄O₂)", actual: 509 },
  { name: "Ibuprofen (C₁₃H₁₈O₂)", actual: 349 },
  { name: "Naphthalene (C₁₀H₈)", actual: 353 },
];

function MeltingPointSimulator() {
  const [selected, setSelected] = useState<string[]>(["lgbm", "xgb", "rf", "ridge"]);
  const [trials, setTrials] = useState(150);

  const toggle = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      return [...prev, id];
    });
  };

  const activeModels = BASE_MODELS.filter((m) => selected.includes(m.id));
  const bestSingle = Math.min(...activeModels.map((m) => m.baseMae));
  const diversityBonus = (activeModels.length - 1) * 0.85;
  const optunaGain = (trials / 200) * 1.6;
  const stackMae = Math.max(25.8, Number((bestSingle - diversityBonus - optunaGain).toFixed(1)));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {BASE_MODELS.map((m) => {
            const on = selected.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggle(m.id)}
                className={`px-3 py-1.5 rounded-lg border font-mono2 text-xs transition-colors ${
                  on
                    ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                    : "border-black/15 dark:border-white/15 text-[#71717a]"
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-3 font-mono2 text-xs min-w-[200px]">
          <span className="text-[#71717a] shrink-0">Optuna Trials: {trials}</span>
          <input
            type="range"
            min={10}
            max={200}
            step={10}
            value={trials}
            onChange={(e) => setTrials(Number(e.target.value))}
            className="w-full accent-[#d4af63]"
          />
        </label>
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-5 text-[#fafafa]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10">
          <span className="font-mono2 text-xs text-[#a1a1aa]">
            Stacked Meta-Learner ({activeModels.length} base models · {trials} Optuna trials)
          </span>
          <span className="font-display text-2xl font-semibold text-[#d4af63]">
            {stackMae} K <span className="font-mono2 text-xs text-[#71717a]">Val MAE</span>
          </span>
        </div>

        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono2 text-xs">
          {MOLECULES.map((mol, i) => {
            const err = Math.round((stackMae - 22) * (i % 2 === 0 ? 1 : -0.8));
            const pred = mol.actual + err;
            return (
              <div key={mol.name} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="text-[#fafafa] font-medium truncate">{mol.name}</div>
                <div className="mt-1.5 text-[#a1a1aa]">Actual: {mol.actual} K</div>
                <div className="text-[#d4af63]">Pred: {pred} K ({err >= 0 ? `+${err}` : err})</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 6. HEART DISEASE — CLINICAL ROC & CONFUSION MATRIX EXPLORER
// ═══════════════════════════════════════════════════════════════════════════

function HeartDiseaseSimulator() {
  const [threshold, setThreshold] = useState(0.5);

  // Calibrated ROC operating point for AUC ~ 0.9555
  const tpr = Math.min(0.995, Math.max(0.42, 1 - Math.pow(threshold, 2.3) * 0.62));
  const fpr = Math.min(0.85, Math.max(0.01, Math.pow(1 - threshold, 2.7) * 0.72));
  const specificity = 1 - fpr;

  // Out of 10,000 validation patients (3,000 positive, 7,000 negative)
  const tp = Math.round(3000 * tpr);
  const fn = 3000 - tp;
  const fp = Math.round(7000 * fpr);
  const tn = 7000 - fp;
  const precision = tp / Math.max(1, tp + fp);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-3 font-mono2 text-xs flex-1 min-w-[240px]">
          <span className="text-[#71717a] shrink-0">Decision Threshold: {threshold.toFixed(2)}</span>
          <input
            type="range"
            min={0.1}
            max={0.9}
            step={0.02}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full accent-[#d4af63]"
          />
        </label>
        <span className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
          ROC AUC: 0.9555 · 25-Model LightGBM
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#09090b] border border-white/10 p-4">
          <svg viewBox="0 0 260 190" className="w-full h-44">
            <line x1="36" y1="160" x2="240" y2="20" stroke="#27272a" strokeDasharray="4 4" />
            <path
              d="M 36 160 Q 48 36 240 20"
              fill="none"
              stroke="#d4af63"
              strokeWidth="2.4"
            />
            <circle
              cx={36 + fpr * 204}
              cy={160 - tpr * 140}
              r="6"
              fill="#fafafa"
              stroke="#d4af63"
              strokeWidth="2.5"
            />
            <text x="138" y="182" textAnchor="middle" fill="#71717a" fontSize="9" fontFamily="JetBrains Mono">
              False Positive Rate ({(fpr * 100).toFixed(1)}%)
            </text>
            <text x="12" y="92" transform="rotate(-90 12 92)" textAnchor="middle" fill="#71717a" fontSize="9" fontFamily="JetBrains Mono">
              TPR ({(tpr * 100).toFixed(1)}%)
            </text>
          </svg>
        </div>

        <div className="rounded-xl bg-[#09090b] border border-white/10 p-5 text-[#fafafa] flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-2.5 font-mono2 text-xs">
            <div className="rounded-lg border border-[#d4af63]/40 bg-white/[0.04] p-3">
              <div className="text-[10px] text-[#d4af63]">TRUE POSITIVE</div>
              <div className="mt-1 text-lg font-semibold">{tp.toLocaleString()}</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <div className="text-[10px] text-[#71717a]">FALSE NEGATIVE</div>
              <div className="mt-1 text-lg font-semibold">{fn.toLocaleString()}</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
              <div className="text-[10px] text-[#71717a]">FALSE POSITIVE</div>
              <div className="mt-1 text-lg font-semibold">{fp.toLocaleString()}</div>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/[0.04] p-3">
              <div className="text-[10px] text-[#a1a1aa]">TRUE NEGATIVE</div>
              <div className="mt-1 text-lg font-semibold">{tn.toLocaleString()}</div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono2 text-[11px] text-[#a1a1aa]">
            <span>Recall: <strong className="text-[#fafafa]">{(tpr * 100).toFixed(1)}%</strong></span>
            <span>Specificity: <strong className="text-[#fafafa]">{(specificity * 100).toFixed(1)}%</strong></span>
            <span>Precision: <strong className="text-[#d4af63]">{(precision * 100).toFixed(1)}%</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 7. PARALLEL IMAGE CONVOLUTION — MPI + OPENMP HALO EXCHANGE SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

function ParallelConvSimulator() {
  const [ranks, setRanks] = useState(4);
  const [threads, setThreads] = useState(2);
  const [haloFlash, setHaloFlash] = useState(false);

  const workers = ranks * threads;
  // Amdahl-calibrated speedup matching 75% faster (4.0x) at 4 ranks × 2 threads on i5-10300H
  const speedup = Math.min(4.0, Number((1 / (0.15 + 0.85 / workers)).toFixed(2)));
  const runtimeMs = Math.round(420 / speedup);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 font-mono2 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[#71717a]">MPI Ranks:</span>
            {[1, 2, 4].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRanks(r)}
                className={`px-2.5 py-1 rounded border ${
                  ranks === r
                    ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                    : "border-black/15 dark:border-white/15 text-[#71717a]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[#71717a]">OpenMP Threads/Rank:</span>
            {[1, 2, 4].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setThreads(t)}
                className={`px-2.5 py-1 rounded border ${
                  threads === t
                    ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                    : "border-black/15 dark:border-white/15 text-[#71717a]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setHaloFlash(true);
            window.setTimeout(() => setHaloFlash(false), 900);
          }}
          className="px-3.5 py-1.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] font-mono2 text-xs font-medium"
        >
          Trigger Halo Exchange
        </button>
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-5 text-[#fafafa] space-y-2.5">
        {Array.from({ length: ranks }).map((_, rIdx) => (
          <div key={rIdx} className="space-y-1">
            {rIdx > 0 && (
              <div
                className={`h-1.5 rounded-full transition-colors duration-300 ${
                  haloFlash ? "bg-[#d4af63]" : "bg-white/10"
                }`}
                title="MPI Ghost Halo Row Exchange"
              />
            )}
            <div className="rounded-lg border border-white/15 bg-white/[0.03] p-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono2 text-xs text-[#d4af63]">MPI Rank {rIdx}</span>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: threads }).map((__, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded bg-white/[0.07] font-mono2 text-[10px] text-[#e4e4e7]"
                  >
                    OMP Thread {tIdx}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono2 text-xs">
          <span className="text-[#a1a1aa]">
            Estimated 4K Gaussian Blur: <strong className="text-[#fafafa]">{runtimeMs} ms</strong> (Serial: 420 ms)
          </span>
          <span className="text-[#d4af63]">
            Speedup: <strong>{speedup}x</strong> ({Math.round((1 - 1 / speedup) * 100)}% faster)
          </span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 8. SUPER MARIO BROS RL — PPO TRAINING EPISODE SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

function MarioRlSimulator() {
  const [stepsK, setStepsK] = useState(1500);
  const progress = stepsK / 2000;
  const reward = Math.round(180 + progress * 2760);
  const marioX = 36 + progress * 390;
  const overPipe1 = marioX > 135 && marioX < 195;
  const overPipe2 = marioX > 285 && marioX < 345;
  const marioY = overPipe1 || overPipe2 ? 78 : 132;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-3 font-mono2 text-xs flex-1 min-w-[220px]">
          <span className="text-[#71717a] shrink-0">
            PPO Timesteps: {stepsK >= 1000 ? `${(stepsK / 1000).toFixed(1)}M` : `${stepsK}k`}
          </span>
          <input
            type="range"
            min={0}
            max={2000}
            step={50}
            value={stepsK}
            onChange={(e) => setStepsK(Number(e.target.value))}
            className="w-full accent-[#d4af63]"
          />
        </label>
        <span className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
          Episode Reward: {reward}
        </span>
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-4">
        <svg viewBox="0 0 480 180" className="w-full h-44">
          {/* Ground */}
          <line x1="16" y1="152" x2="464" y2="152" stroke="#3f3f46" strokeWidth="2" />
          {/* Pipes */}
          <rect x="150" y="114" width="32" height="38" rx="3" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
          <rect x="300" y="102" width="34" height="50" rx="3" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
          {/* Flagpole */}
          <line x1="436" y1="42" x2="436" y2="152" stroke="#d4af63" strokeWidth="2" />
          <polygon points="436,44 456,54 436,64" fill="#d4af63" />

          {/* Trajectory Trail */}
          <path
            d={`M 36 142 Q 166 72 220 142 T 317 72 T ${marioX} ${marioY + 10}`}
            fill="none"
            stroke="#d4af63"
            strokeOpacity="0.45"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />

          {/* Agent Marker */}
          <rect
            x={marioX - 10}
            y={marioY}
            width="20"
            height="20"
            rx="4"
            fill="#fafafa"
            stroke="#d4af63"
            strokeWidth="2"
          />
        </svg>

        <div className="mt-2 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono2 text-xs text-[#a1a1aa]">
          <span>
            Policy Behavior:{" "}
            <strong className="text-[#fafafa]">
              {stepsK < 400
                ? "Random exploration — stalls at Pipe 1"
                : stepsK < 1100
                  ? "Learned timed jump over first pipe"
                  : stepsK < 1800
                    ? "Sprint-jump clearing multi-pipe gaps"
                    : "Converged PPO policy — World 1-1 cleared"}
            </strong>
          </span>
          <span className="text-[#d4af63]">Entropy: {(0.95 - progress * 0.72).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 9. AUTOMATON SIMULATOR — REAL EXECUTABLE DFA ENGINE
// ═══════════════════════════════════════════════════════════════════════════

type DfaPreset = "ends01" | "even1s";

function AutomatonFullSimulator() {
  const [preset, setPreset] = useState<DfaPreset>("ends01");
  const [input, setInput] = useState("10101");
  const [cursor, setCursor] = useState(0);

  // Compute trace deterministically
  const trace = useMemo(() => {
    const clean = input.replace(/[^01]/g, "");
    const states: number[] = [0];
    let cur = 0;
    for (const ch of clean) {
      if (preset === "ends01") {
        if (cur === 0) cur = ch === "0" ? 1 : 0;
        else if (cur === 1) cur = ch === "0" ? 1 : 2;
        else cur = ch === "0" ? 1 : 0;
      } else {
        cur = ch === "1" ? (cur === 0 ? 1 : 0) : cur;
      }
      states.push(cur);
    }
    const accepting = preset === "ends01" ? [2] : [0];
    return { clean, states, accepting };
  }, [preset, input]);

  const clampedCursor = Math.min(cursor, trace.clean.length);
  const activeState = trace.states[clampedCursor] ?? 0;
  const finished = clampedCursor === trace.clean.length;
  const accepted = finished && trace.accepting.includes(activeState);

  const nodes =
    preset === "ends01"
      ? [
          { id: 0, label: "q₀", x: 95, y: 90, accept: false },
          { id: 1, label: "q₁", x: 240, y: 90, accept: false },
          { id: 2, label: "q₂", x: 385, y: 90, accept: true },
        ]
      : [
          { id: 0, label: "q₀", x: 155, y: 90, accept: true },
          { id: 1, label: "q₁", x: 325, y: 90, accept: false },
        ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(
            [
              { id: "ends01", label: "Ends with '01'" },
              { id: "even1s", label: "Even # of 1s" },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPreset(p.id);
                setCursor(0);
              }}
              className={`px-3 py-1.5 rounded-lg border font-mono2 text-xs transition-colors ${
                preset === p.id
                  ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                  : "border-black/15 dark:border-white/15 text-[#71717a]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value.replace(/[^01]/g, "").slice(0, 14));
              setCursor(0);
            }}
            placeholder="Binary string (0/1)"
            className="w-36 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 bg-transparent font-mono2 text-xs text-[#09090b] dark:text-[#fafafa]"
          />
          <button
            type="button"
            onClick={() => setCursor((c) => (c < trace.clean.length ? c + 1 : 0))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] font-mono2 text-xs font-medium"
          >
            <StepForward size={12} />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => setCursor(trace.clean.length)}
            className="px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 font-mono2 text-xs"
          >
            Run All
          </button>
          <button
            type="button"
            onClick={() => setCursor(0)}
            aria-label="Reset DFA"
            className="p-1.5 rounded-lg border border-black/15 dark:border-white/15 text-[#71717a]"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#09090b] border border-white/10 p-4">
        <svg viewBox="0 0 480 175" className="w-full h-44">
          {preset === "ends01" ? (
            <g stroke="#52525b" strokeWidth="1.5" fill="none">
              <line x1="32" y1="90" x2="66" y2="90" stroke="#d4af63" />
              <line x1="122" y1="90" x2="212" y2="90" />
              <line x1="268" y1="90" x2="356" y2="90" />
              <path d="M 372 64 Q 240 10 108 64" strokeDasharray="3 3" />
              <text x="167" y="82" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily="JetBrains Mono">0</text>
              <text x="312" y="82" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily="JetBrains Mono">1</text>
              <text x="240" y="32" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono">1 → q₀ / 0 → q₁</text>
            </g>
          ) : (
            <g stroke="#52525b" strokeWidth="1.5" fill="none">
              <line x1="88" y1="90" x2="126" y2="90" stroke="#d4af63" />
              <path d="M 180 76 Q 240 42 300 76" />
              <path d="M 300 104 Q 240 138 180 104" />
              <text x="240" y="52" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily="JetBrains Mono">1</text>
              <text x="240" y="138" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily="JetBrains Mono">1</text>
            </g>
          )}

          {nodes.map((n) => {
            const hot = activeState === n.id;
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="26"
                  fill={hot ? "#18181b" : "#09090b"}
                  stroke={hot ? "#d4af63" : "#52525b"}
                  strokeWidth={hot ? "2.4" : "1.5"}
                />
                {n.accept && (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="21"
                    fill="none"
                    stroke={hot ? "#d4af63" : "#52525b"}
                    strokeWidth="1.2"
                  />
                )}
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={hot ? "#fafafa" : "#a1a1aa"}
                  fontSize="13"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono2 text-xs">
          <div className="flex items-center gap-1">
            <span className="text-[#71717a] mr-1">Tape:</span>
            {trace.clean.split("").map((ch, idx) => (
              <span
                key={idx}
                className={`px-1.5 py-0.5 rounded ${
                  idx < clampedCursor
                    ? "bg-white/10 text-[#d4af63]"
                    : idx === clampedCursor
                      ? "bg-[#d4af63] text-[#09090b] font-bold"
                      : "text-[#71717a]"
                }`}
              >
                {ch}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5">
            {finished ? (
              accepted ? (
                <span className="inline-flex items-center gap-1 text-[#34d399]">
                  <CheckCircle2 size={13} /> ACCEPTED (q{activeState})
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[#f87171]">
                  <XCircle size={13} /> REJECTED (q{activeState})
                </span>
              )
            ) : (
              <span className="text-[#a1a1aa]">Active State: q{activeState}</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// DISPATCHER
// ═══════════════════════════════════════════════════════════════════════════

export function ProjectSimulator({ slug }: { slug: CoreProjectSlug }) {
  switch (slug) {
    case "kyber":
      return <KyberFullSimulator />;
    case "ankhvault":
      return <AnkhvaultFullSimulator />;
    case "animalclef":
      return <AnimalClefSimulator />;
    case "ecommerce-de":
      return <EcommercePipelineSimulator />;
    case "melting-point":
      return <MeltingPointSimulator />;
    case "heart-disease":
      return <HeartDiseaseSimulator />;
    case "parallel-conv":
      return <ParallelConvSimulator />;
    case "mario-rl":
      return <MarioRlSimulator />;
    case "automaton":
      return <AutomatonFullSimulator />;
  }
}
