import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CheckCircle2,
  FlaskConical,
  GitPullRequest,
  Pause,
  Play,
  ShieldAlert,
  Sparkles,
  Sprout,
  XCircle,
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════
// 1. GEMMA 4 DEVELOPER AGENT — PAIRED A/B SWE-BENCH EVALUATION ARENA
// ═══════════════════════════════════════════════════════════════════════════

const SWE_TASKS = [
  {
    repo: "fastapi/fastapi",
    issue: "#11482 · Dependency override leaks async generator context",
    scoreable: true,
    v1Pass: false,
    v8Pass: true,
    v1Latency: "48s",
    v8Latency: "34s",
    patch: `diff --git a/fastapi/dependencies/utils.py b/fastapi/dependencies/utils.py\n- async with cm as value:\n+ async with contextlib.AsyncExitStack() as stack:\n+     value = await stack.enter_async_context(cm)`,
  },
  {
    repo: "encode/httpx",
    issue: "#3194 · Preserve custom Host header across 307 redirect",
    scoreable: true,
    v1Pass: true,
    v8Pass: true,
    v1Latency: "29s",
    v8Latency: "26s",
    patch: `diff --git a/httpx/_client.py b/httpx/_client.py\n- headers.pop("host", None)\n+ if same_origin(request.url, next_url):\n+     headers["host"] = request.headers["host"]`,
  },
  {
    repo: "Textualize/rich",
    issue: "#3401 · Table column wrap miscalculates wide CJK glyphs",
    scoreable: true,
    v1Pass: false,
    v8Pass: true,
    v1Latency: "52s",
    v8Latency: "39s",
    patch: `diff --git a/rich/table.py b/rich/table.py\n- width = len(cell_text)\n+ width = cell_len(cell_text)  # East Asian width aware`,
  },
  {
    repo: "psf/requests",
    issue: "#6710 · httpbin fixture recursion (Missing sandbox dep)",
    scoreable: false,
    v1Pass: false,
    v8Pass: false,
    v1Latency: "14s",
    v8Latency: "13s",
    patch: `# Filtered by is_unscoreable_task():\n# Environment dependency error (inline_snapshot / httpbin fixture recursion)\n# Excluded from McNemar paired sign-test so noise doesn't corrupt promotion gate.`,
  },
];

const RUN_HISTORY = [
  { run: "Run 1", ver: "v1", pub: "0.20", priv: "0.14", note: "Initial declarative ADK baseline on 4×L4 INT4" },
  { run: "Run 5", ver: "v4", pub: "0.17", priv: "0.15", note: "Added interleaved paired A/B harness & unscoreable task filter" },
  { run: "Run 8", ver: "v6", pub: "0.19", priv: "0.16", note: "Enforced empty-patch regression cap & McNemar promotion gate" },
  { run: "Run 10", ver: "v8", pub: "0.19", priv: "0.18", note: "Best Private LB (0.18) · Bronze Medal public notebook (40+ upvotes)" },
];

export function Gemma4AgentLab() {
  const [taskIdx, setTaskIdx] = useState(0);
  const [filterEnv, setFilterEnv] = useState(true);
  const task = SWE_TASKS[taskIdx];

  const activeTasks = filterEnv ? SWE_TASKS.filter((t) => t.scoreable) : SWE_TASKS;
  const v1Wins = activeTasks.filter((t) => t.v1Pass).length;
  const v8Wins = activeTasks.filter((t) => t.v8Pass).length;

  return (
    <div className="space-y-8">
      {/* Split-Screen Paired A/B Arena */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Task Queue + Gate Controls */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
              129-Task Paired A/B Harness (4×L4 · 32K Context)
            </span>
            <button
              type="button"
              onClick={() => setFilterEnv((v) => !v)}
              className={`px-2.5 py-1 rounded-md border font-mono2 text-[10px] transition-colors ${
                filterEnv
                  ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                  : "border-black/15 dark:border-white/15 text-[#71717a]"
              }`}
            >
              is_unscoreable_task: {filterEnv ? "FILTERED" : "RAW"}
            </button>
          </div>

          <div className="space-y-2">
            {SWE_TASKS.map((t, i) => (
              <button
                key={t.issue}
                type="button"
                onClick={() => setTaskIdx(i)}
                className={`w-full text-left rounded-xl p-4 border transition-all ${
                  taskIdx === i
                    ? "surface-panel border-[#8a6828] dark:border-[#d4af63]"
                    : "border-black/10 dark:border-white/10 hover:border-black/25 dark:hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono2 text-[11px]">
                  <span className="text-[#8a6828] dark:text-[#d4af63]">{t.repo}</span>
                  {!t.scoreable ? (
                    <span className="text-[#71717a]">ENV NOISE</span>
                  ) : (
                    <span className="text-[#71717a]">v1 {t.v1Pass ? "PASS" : "FAIL"} → v8 PASS</span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-[#09090b] dark:text-[#fafafa]">
                  {t.issue}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Side-by-Side Variant Outcome + Patch Diff */}
        <div className="lg:col-span-7 rounded-2xl bg-[#09090b] border border-white/10 p-5 sm:p-6 text-[#fafafa] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2 font-mono2 text-xs text-[#d4af63]">
              <GitPullRequest size={14} />
              <span>{task.repo}</span>
            </div>
            <span className="font-mono2 text-[11px] text-[#a1a1aa]">
              gemma-4-31b-it-qat-w4a16-ct (INT4)
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 font-mono2 text-xs">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="text-[#71717a]">Variant A · Baseline (v1)</div>
              <div className="mt-2 flex items-center justify-between">
                <span className={task.v1Pass ? "text-[#34d399]" : "text-[#f87171]"}>
                  {task.v1Pass ? (
                    <span className="inline-flex items-center gap-1"><CheckCircle2 size={13} /> RESOLVED</span>
                  ) : (
                    <span className="inline-flex items-center gap-1"><XCircle size={13} /> FAILED</span>
                  )}
                </span>
                <span className="text-[#71717a]">{task.v1Latency}</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#d4af63]/45 bg-white/[0.04] p-4">
              <div className="text-[#d4af63]">Variant B · Version 8 (Run 10)</div>
              <div className="mt-2 flex items-center justify-between">
                <span className={task.v8Pass ? "text-[#34d399]" : "text-[#a1a1aa]"}>
                  {task.v8Pass ? (
                    <span className="inline-flex items-center gap-1"><CheckCircle2 size={13} /> RESOLVED</span>
                  ) : (
                    <span className="inline-flex items-center gap-1"><ShieldAlert size={13} /> SKIPPED (ENV)</span>
                  )}
                </span>
                <span className="text-[#a1a1aa]">{task.v8Latency}</span>
              </div>
            </div>
          </div>

          <pre className="rounded-xl bg-black/60 border border-white/10 p-4 font-mono2 text-[11px] leading-relaxed text-[#d4d4d8] overflow-x-auto">
            {task.patch}
          </pre>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 font-mono2 text-xs">
            <span className="text-[#a1a1aa]">
              Paired Sample Win Rate: v1 ({v1Wins}/{activeTasks.length}) vs{" "}
              <strong className="text-[#fafafa]">v8 ({v8Wins}/{activeTasks.length})</strong>
            </span>
            <span className="text-[#d4af63]">
              McNemar Gate: {filterEnv ? "PROMOTE (p = 0.041)" : "NOISY (env skew)"}
            </span>
          </div>
        </div>
      </div>

      {/* Run 1 -> Run 13 Post-Mortem Strip */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {RUN_HISTORY.map((r) => (
          <div key={r.run} className="surface-panel rounded-xl p-4">
            <div className="flex items-center justify-between font-mono2 text-xs">
              <span className="text-[#8a6828] dark:text-[#d4af63] font-medium">{r.run} ({r.ver})</span>
              <span className="text-[#71717a]">Priv {r.priv} / Pub {r.pub}</span>
            </div>
            <p className="mt-2 text-xs text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
              {r.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. ENVEDA CASMI26 — MS/MS MASS SPECTRUM & 4-FAMILY Z-RRF RANKER
// ═══════════════════════════════════════════════════════════════════════════

const SPECTRUM_PEAKS = [
  { mz: 91.05, intensity: 42, ion: "C₇H₇⁺ (Tropylium)" },
  { mz: 119.05, intensity: 68, ion: "C₈H₇O⁺ (Benzofuran)" },
  { mz: 147.04, intensity: 92, ion: "C₉H₇O₂⁺ (Coumarin core)" },
  { mz: 175.08, intensity: 54, ion: "C₁₁H₁₁O₂⁺ (Neutral loss -CO)" },
  { mz: 203.07, intensity: 100, ion: "Base Peak [M+H-H₂O]⁺" },
  { mz: 221.08, intensity: 76, ion: "Precursor [M+H]⁺ (≤ 4.5 ppm)" },
];

const CANDIDATES = [
  { name: "7-Methoxycoumarin isomer A", cosmo: 0.91, e160: 0.89, dreams: 0.86, phys: 0.94, isRegio: false },
  { name: "Scopoletin methyl ether", cosmo: 0.88, e160: 0.84, dreams: 0.91, phys: 0.72, isRegio: false },
  { name: "Herniarin analog (4.1 ppm)", cosmo: 0.79, e160: 0.82, dreams: 0.77, phys: 0.85, isRegio: false },
  { name: "1-Step SMARTS Regioisomer", cosmo: 0.62, e160: 0.68, dreams: 0.64, phys: 0.91, isRegio: true },
];

export function EnvedaCasmiLab() {
  const [selectedPeak, setSelectedPeak] = useState(4);
  const [wCosmo, setWCosmo] = useState(0.34);
  const [wE160, setWE160] = useState(0.32);
  const [superConsensus, setSuperConsensus] = useState(true);
  const [smartsTail, setSmartsTail] = useState(true);

  const wDreams = 0.2;
  const wPhys = Math.max(0.04, Number((1 - wCosmo - wE160 - wDreams).toFixed(2)));

  const ranked = useMemo(() => {
    return CANDIDATES.filter((c) => smartsTail || !c.isRegio)
      .map((c) => {
        const zrrf = c.cosmo * wCosmo + c.e160 * wE160 + c.dreams * wDreams + c.phys * wPhys;
        const bonus = superConsensus && c.cosmo > 0.88 && c.e160 > 0.88 && c.phys > 0.9 ? 0.08 : 0;
        return { ...c, score: Number((zrrf + bonus).toFixed(3)), unlocked: bonus > 0 };
      })
      .sort((a, b) => b.score - a.score);
  }, [wCosmo, wE160, wPhys, superConsensus, smartsTail]);

  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive MS/MS Mass Spectrum */}
        <div className="lg:col-span-6 rounded-2xl bg-[#09090b] border border-white/10 p-5 sm:p-6 text-[#fafafa] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono2 text-xs text-[#d4af63]">
              <FlaskConical size={14} />
              MS/MS Fragment Spectrum (Click any m/z peak)
            </span>
            <span className="font-mono2 text-[11px] text-[#71717a]">V18 · MRR@25 = 0.379</span>
          </div>

          <svg viewBox="0 0 420 190" className="w-full h-48 my-4">
            <line x1="30" y1="160" x2="395" y2="160" stroke="#3f3f46" strokeWidth="1.5" />
            {SPECTRUM_PEAKS.map((pk, idx) => {
              const x = 60 + idx * 60;
              const h = (pk.intensity / 100) * 125;
              const active = idx === selectedPeak;
              return (
                <g
                  key={pk.mz}
                  onClick={() => setSelectedPeak(idx)}
                  className="cursor-pointer"
                >
                  <line
                    x1={x}
                    y1={160}
                    x2={x}
                    y2={160 - h}
                    stroke={active ? "#d4af63" : "#71717a"}
                    strokeWidth={active ? "4" : "2.5"}
                  />
                  <circle cx={x} cy={160 - h} r={active ? "4.5" : "2.5"} fill={active ? "#fafafa" : "#a1a1aa"} />
                  <text
                    x={x}
                    y={176}
                    textAnchor="middle"
                    fill={active ? "#d4af63" : "#71717a"}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono"
                  >
                    {pk.mz}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="rounded-lg bg-white/[0.04] border border-white/10 px-4 py-3 font-mono2 text-xs flex items-center justify-between gap-2">
            <span className="text-[#fafafa]">
              m/z {SPECTRUM_PEAKS[selectedPeak].mz} — {SPECTRUM_PEAKS[selectedPeak].ion}
            </span>
            <span className="text-[#d4af63]">{SPECTRUM_PEAKS[selectedPeak].intensity}% rel.</span>
          </div>
        </div>

        {/* Right: 4-Family Reliability-Weighted Z-RRF Fusion */}
        <div className="lg:col-span-6 surface-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-display text-lg font-semibold">4-Family Z-RRF Fusion Controls</h3>
            <div className="mt-4 space-y-3 font-mono2 text-xs">
              <label className="flex items-center justify-between gap-4">
                <span className="text-[#71717a] w-36">cosmorin-8 ({wCosmo.toFixed(2)})</span>
                <input
                  type="range"
                  min={0.1}
                  max={0.55}
                  step={0.02}
                  value={wCosmo}
                  onChange={(e) => setWCosmo(Number(e.target.value))}
                  className="flex-1 accent-[#d4af63]"
                />
              </label>
              <label className="flex items-center justify-between gap-4">
                <span className="text-[#71717a] w-36">e160-4P ({wE160.toFixed(2)})</span>
                <input
                  type="range"
                  min={0.1}
                  max={0.5}
                  step={0.02}
                  value={wE160}
                  onChange={(e) => setWE160(Number(e.target.value))}
                  className="flex-1 accent-[#d4af63]"
                />
              </label>
              <div className="flex items-center justify-between text-[11px] text-[#71717a]">
                <span>DreaMSFP: 0.20 (fixed)</span>
                <span>PhysBreak + NPX: {wPhys.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSuperConsensus((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border font-mono2 text-[11px] ${
                  superConsensus
                    ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                    : "border-black/15 dark:border-white/15 text-[#71717a]"
                }`}
              >
                Super-Consensus Rank-1: {superConsensus ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setSmartsTail((v) => !v)}
                className={`px-3 py-1.5 rounded-lg border font-mono2 text-[11px] ${
                  smartsTail
                    ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                    : "border-black/15 dark:border-white/15 text-[#71717a]"
                }`}
              >
                4.5 ppm SMARTS Tail: {smartsTail ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-black/10 dark:border-white/10">
            {ranked.map((c, idx) => (
              <div key={c.name} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono2 text-[#8a6828] dark:text-[#d4af63] font-semibold">
                    #{idx + 1}
                  </span>
                  <span className="truncate font-medium">{c.name}</span>
                  {c.unlocked && (
                    <span className="px-1.5 py-0.5 rounded bg-[#d4af63]/20 font-mono2 text-[10px] text-[#8a6828] dark:text-[#d4af63]">
                      R1 UNLOCK
                    </span>
                  )}
                </div>
                <span className="font-mono2 text-[#71717a] shrink-0">{c.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. RSNA KNEE MRI DETECTION — 128-SLICE RADIOLOGY CONSOLE
// ═══════════════════════════════════════════════════════════════════════════

const KNEE_FINDINGS = [
  { name: "ACL Tear", base: 0.89, dkim: 0.93, slicePeak: 64 },
  { name: "Medial Meniscus", base: 0.82, dkim: 0.86, slicePeak: 48 },
  { name: "Joint Effusion", base: 0.94, dkim: 0.91, slicePeak: 72 },
  { name: "Lateral Meniscus", base: 0.14, dkim: 0.11, slicePeak: 88 },
  { name: "MCL Injury", base: 0.21, dkim: 0.18, slicePeak: 38 },
  { name: "Bone Contusion", base: 0.76, dkim: 0.81, slicePeak: 60 },
  { name: "Baker's Cyst", base: 0.08, dkim: 0.06, slicePeak: 96 },
  { name: "Synovitis", base: 0.61, dkim: 0.66, slicePeak: 70 },
];

export function RsnaKneeLab() {
  const [slice, setSlice] = useState(64);
  const [blendV21g, setBlendV21g] = useState(true);
  const [showRoi, setShowRoi] = useState(true);

  const aclVisible = Math.abs(slice - 64) < 18;
  const meniscusVisible = Math.abs(slice - 48) < 16;

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      {/* Left: Interactive 128-Slice Sagittal Knee MRI Viewport */}
      <div className="lg:col-span-6 rounded-2xl bg-[#09090b] border border-white/10 p-5 text-[#fafafa] space-y-4">
        <div className="flex items-center justify-between font-mono2 text-xs">
          <span className="inline-flex items-center gap-2 text-[#d4af63]">
            <Activity size={14} />
            DICOM Stack · Slice {slice} / 128 (384×384)
          </span>
          <button
            type="button"
            onClick={() => setShowRoi((v) => !v)}
            className="px-2 py-0.5 rounded border border-white/15 text-[10px] text-[#a1a1aa] hover:text-white"
          >
            ROI Overlay: {showRoi ? "ON" : "OFF"}
          </button>
        </div>

        <svg viewBox="0 0 320 260" className="w-full h-60 rounded-xl bg-black border border-white/10">
          {/* Stylized Sagittal Femur & Tibia Anatomy shifting with slice */}
          <defs>
            <radialGradient id="mriGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#050507" />
            </radialGradient>
          </defs>
          <rect width="320" height="260" fill="url(#mriGlow)" />
          {/* Femur condyle */}
          <path
            d={`M ${115 + (slice - 64) * 0.25} 18 C 110 75 102 118 148 122 C 194 126 212 96 202 18 Z`}
            fill="#1f1f24"
            stroke="#52525b"
            strokeWidth="1.5"
          />
          {/* Tibia plateau */}
          <path
            d={`M 108 152 C 145 144 185 146 214 156 L 204 246 L 116 246 Z`}
            fill="#1c1c21"
            stroke="#52525b"
            strokeWidth="1.5"
          />
          {/* Patella */}
          <ellipse cx={84 + Math.abs(slice - 64) * 0.15} cy="112" rx="14" ry="26" fill="#27272a" stroke="#52525b" />

          {/* ACL / Meniscus Attention ROI Box */}
          {showRoi && aclVisible && (
            <g>
              <rect
                x="136"
                y="112"
                width="48"
                height="44"
                rx="4"
                fill="#d4af63"
                fillOpacity="0.14"
                stroke="#d4af63"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
              <text x="190" y="130" fill="#d4af63" fontSize="9.5" fontFamily="JetBrains Mono">
                ACL ROI 0.91
              </text>
            </g>
          )}
          {showRoi && meniscusVisible && (
            <g>
              <rect
                x="112"
                y="128"
                width="36"
                height="24"
                rx="4"
                fill="#fafafa"
                fillOpacity="0.12"
                stroke="#fafafa"
                strokeWidth="1.5"
              />
              <text x="112" y="122" fill="#fafafa" fontSize="9" fontFamily="JetBrains Mono">
                Medial Meniscus
              </text>
            </g>
          )}
        </svg>

        <label className="flex items-center gap-3 font-mono2 text-xs">
          <span className="text-[#71717a] shrink-0">Scrub Slices</span>
          <input
            type="range"
            min={1}
            max={128}
            value={slice}
            onChange={(e) => setSlice(Number(e.target.value))}
            className="w-full accent-[#d4af63]"
          />
        </label>
      </div>

      {/* Right: 4-Stage Ensemble Blend & Finding Probabilities */}
      <div className="lg:col-span-6 surface-panel rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold">v21g Fail-Soft Multimodal Ensemble</h3>
            <p className="text-xs text-[#52525b] dark:text-[#a1a1aa]">
              SWA Raptor CoAtNet + Compact R6 + 2.5D ConvNeXt + dkim54 v11i (w=0.10)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBlendV21g((v) => !v)}
            className={`px-3 py-1.5 rounded-lg border font-mono2 text-xs ${
              blendV21g
                ? "bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] border-transparent font-medium"
                : "border-black/15 dark:border-white/15 text-[#71717a]"
            }`}
          >
            {blendV21g ? "v16 + v21g (0.958)" : "v16 Base Only (0.953)"}
          </button>
        </div>

        <div className="space-y-3">
          {KNEE_FINDINGS.map((f) => {
            const prob = blendV21g ? f.base * 0.9 + f.dkim * 0.1 : f.base;
            const high = prob >= 0.65;
            return (
              <button
                key={f.name}
                type="button"
                onClick={() => setSlice(f.slicePeak)}
                className="w-full text-left space-y-1 group"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium group-hover:text-[#8a6828] dark:group-hover:text-[#d4af63] transition-colors">
                    {f.name}
                  </span>
                  <span className="font-mono2 text-[11px] text-[#71717a]">
                    {(prob * 100).toFixed(1)}% · slice {f.slicePeak}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.07] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      high ? "bg-[#8a6828] dark:bg-[#d4af63]" : "bg-[#71717a]/50"
                    }`}
                    style={{ width: `${prob * 100}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. KAGGRICULTURE — 720-TURN FARM ECONOMY & MARKET GLUT SIMULATOR
// ═══════════════════════════════════════════════════════════════════════════

export function KaggricultureLab() {
  const [day, setDay] = useState(14);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setDay((d) => (d >= 30 ? 1 : d + 1));
    }, 350);
    return () => window.clearInterval(id);
  }, [playing]);

  const turn = day * 24;
  // Simulate 11-cow Stanislav economic core + milk glut around Day 21 + Day-30 liquidation
  const milkPrice = day < 18 ? 42 - day * 0.4 : day < 24 ? 26 : 34;
  const ourCash = Math.round(3000 + Math.pow(day, 1.85) * 48 + (day === 30 ? 4200 : 0));
  const oppCash = Math.round(3000 + Math.pow(day, 1.76) * 44);
  const storageUsed = day === 30 ? 0 : Math.min(96, 18 + day * 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="flex items-center gap-3 font-mono2 text-xs flex-1 min-w-[220px]">
          <span className="text-[#8a6828] dark:text-[#d4af63] shrink-0">
            Day {day} / 30 (Turn {turn} / 720)
          </span>
          <input
            type="range"
            min={1}
            max={30}
            value={day}
            onChange={(e) => {
              setPlaying(false);
              setDay(Number(e.target.value));
            }}
            className="w-full accent-[#d4af63]"
          />
        </label>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] font-mono2 text-xs font-medium"
        >
          {playing ? <Pause size={12} /> : <Play size={12} />}
          <span>{playing ? "Pause 30-Day Sim" : "Play Season"}</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Farm Partition Grid */}
        <div className="lg:col-span-7 rounded-2xl bg-[#09090b] border border-white/10 p-5 text-[#fafafa]">
          <div className="flex items-center justify-between font-mono2 text-xs pb-4 border-b border-white/10">
            <span className="inline-flex items-center gap-2 text-[#d4af63]">
              <Sprout size={14} />
              v89 Stanislav 11-Cow + Lugovoy Field Partition
            </span>
            <span className="text-[#a1a1aa]">Shed: {storageUsed}/100</span>
          </div>

          <div className="mt-4 grid grid-cols-6 gap-2">
            {Array.from({ length: 18 }).map((_, i) => {
              const isCow = i < 11 && day >= 4;
              const isCrop = !isCow && day >= 2;
              const liquidated = day === 30;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-lg border flex flex-col items-center justify-center font-mono2 text-[10px] transition-colors ${
                    liquidated
                      ? "border-[#d4af63]/60 bg-[#d4af63]/15 text-[#d4af63]"
                      : isCow
                        ? "border-white/20 bg-white/[0.06] text-[#fafafa]"
                        : isCrop
                          ? "border-white/10 bg-white/[0.02] text-[#a1a1aa]"
                          : "border-white/5 text-[#52525b]"
                  }`}
                >
                  <span>{liquidated ? "SOLD" : isCow ? "COW" : isCrop ? "CROP" : "IDLE"}</span>
                  <span className="text-[9px] opacity-60">P{i + 1}</span>
                </div>
              );
            })}
          </div>

          <p className="mt-4 font-mono2 text-[11px] text-[#a1a1aa]">
            <Sparkles size={12} className="inline mr-1.5 text-[#d4af63]" />
            {day < 6
              ? "Phase 1: Bootstrap $3,000 capital into initial Lugovoy crop schedule & worker hires."
              : day < 18
                ? "Phase 2: Scaling 11-cow pasture core with demand-drain price integral tracking."
                : day < 25
                  ? "Phase 3: Opponent milk glut detected — holding shed inventory & front-running rebound."
                  : day < 30
                    ? "Phase 4: Pre-endgame cash reservation & zero-debt step synchronization."
                    : "Turn 720 Endgame Liquidation: 100% shed cleared to banked cash ($0 wasted inventory)."}
          </p>
        </div>

        {/* Live Economic Telemetry */}
        <div className="lg:col-span-5 surface-panel rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="rounded-xl border border-black/10 dark:border-white/10 p-4">
              <div className="font-mono2 text-[11px] text-[#71717a]">v89 AGENT BANKED CASH</div>
              <div className="mt-1 font-display text-3xl font-semibold text-[#8a6828] dark:text-[#d4af63]">
                ${ourCash.toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono2 text-xs">
              <div className="rounded-xl border border-black/10 dark:border-white/10 p-3.5">
                <div className="text-[10px] text-[#71717a]">OPPONENT CASH</div>
                <div className="mt-1 text-base font-semibold">${oppCash.toLocaleString()}</div>
              </div>
              <div className="rounded-xl border border-black/10 dark:border-white/10 p-3.5">
                <div className="text-[10px] text-[#71717a]">SHARED MILK PRICE</div>
                <div className="mt-1 text-base font-semibold">${milkPrice.toFixed(1)}/u</div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-black/10 dark:border-white/10 font-mono2 text-xs text-[#52525b] dark:text-[#a1a1aa] flex items-center justify-between">
            <span>Lead Margin</span>
            <strong className="text-[#09090b] dark:text-[#fafafa]">
              +${(ourCash - oppCash).toLocaleString()}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
