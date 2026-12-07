import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Star, Cpu } from "lucide-react";
import { projects, moreProjects, links, type Project } from "@/data/content";
import { SpotlightCard } from "@/components/SpotlightCard";

const categories: Array<"All" | Project["category"]> = [
  "All",
  "Machine Learning",
  "Hardware",
  "Data Engineering",
  "Systems",
  "Software",
];

const categoryColors: Record<string, string> = {
  "Machine Learning":
    "text-cyan-800 bg-cyan-500/12 border-cyan-600/25 dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-400/25",
  Hardware:
    "text-orange-800 bg-orange-500/12 border-orange-600/25 dark:text-orange-300 dark:bg-orange-500/10 dark:border-orange-400/25",
  "Data Engineering":
    "text-violet-800 bg-violet-500/12 border-violet-600/25 dark:text-violet-300 dark:bg-violet-500/10 dark:border-violet-400/25",
  Systems:
    "text-emerald-800 bg-emerald-500/12 border-emerald-600/25 dark:text-emerald-300 dark:bg-emerald-500/10 dark:border-emerald-400/25",
  Software:
    "text-amber-800 bg-amber-500/12 border-amber-600/30 dark:text-amber-200 dark:bg-amber-500/10 dark:border-amber-400/25",
};

function KyberVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full min-h-[168px] rounded-xl bg-stone-950/90 border border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden"
    >
      <div className="flex items-center justify-between font-mono2 text-[10px] uppercase tracking-widest text-amber-300/80">
        <span>NTT Butterfly · RTL</span>
        <span className="text-emerald-400">ML-KEM</span>
      </div>
      <svg viewBox="0 0 220 96" className="w-full h-24 my-1">
        <defs>
          <linearGradient id="kyberGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* Butterfly cross connections */}
        <g stroke="url(#kyberGold)" strokeWidth="1.2" strokeOpacity="0.55" fill="none">
          <path d="M24 20 L84 20 M24 76 L84 76 M24 20 L84 76 M24 76 L84 20" />
          <path d="M84 20 L144 48 M84 76 L144 48 M144 48 L196 24 M144 48 L196 72" />
        </g>
        {/* Nodes */}
        {[
          [24, 20, "a₀"],
          [24, 76, "a₁"],
          [84, 20, "ω"],
          [84, 76, "mod q"],
          [144, 48, "ALU"],
          [196, 24, "y₀"],
          [196, 72, "y₁"],
        ].map(([cx, cy, label]) => (
          <g key={String(label)}>
            <circle
              cx={Number(cx)}
              cy={Number(cy)}
              r="11"
              fill="#0c0e15"
              stroke="#e2be6d"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <text
              x={Number(cx)}
              y={Number(cy) + 3}
              textAnchor="middle"
              fill="#fef3c7"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex items-center justify-between font-mono2 text-[9px] text-stone-400 uppercase tracking-wider">
        <span>Dual-Port RAM</span>
        <span>FSM Verified</span>
      </div>
    </div>
  );
}

function AnkhvaultVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full min-h-[168px] rounded-xl bg-stone-950/90 border border-white/[0.08] p-4 flex flex-col justify-between overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400/75" />
          <span className="w-2 h-2 rounded-full bg-stone-600" />
          <span className="w-2 h-2 rounded-full bg-stone-700" />
        </div>
        <span className="font-mono2 text-[10px] uppercase tracking-widest text-amber-300/80">
          ML-KEM-768 · ML-DSA-65
        </span>
      </div>

      <div className="my-2 space-y-2">
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] border border-white/[0.07] px-3 py-2">
          <span className="font-mono2 text-[10px] text-stone-300">RUST + TAURI 2.0</span>
          <span className="font-mono2 text-[10px] text-emerald-400">95% REV SPLIT</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-amber-500/10 border border-amber-400/20 px-2.5 py-2">
            <div className="font-mono2 text-[9px] text-amber-300/80 uppercase">PQC Vault</div>
            <div className="font-display text-xs font-semibold text-stone-100 mt-0.5">
              FIPS 203 · 204
            </div>
          </div>
          <div className="rounded-lg bg-cyan-500/10 border border-cyan-400/20 px-2.5 py-2">
            <div className="font-mono2 text-[9px] text-cyan-300/80 uppercase">Cipher / KDF</div>
            <div className="font-display text-xs font-semibold text-stone-100 mt-0.5">
              ChaCha20 · SHAKE
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono2 text-[9px] text-stone-400 uppercase tracking-wider">
        <span>x402 Web3 Demo</span>
        <span>Neo-Egyptian UI</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | Project["category"]>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
              03 // Engineered Systems
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
              Projects that solve <span className="text-gradient">real problems</span>
            </h2>
            <p className="mt-4 text-stone-600 dark:text-stone-400 leading-relaxed">
              From post-quantum cryptography in Verilog to Kaggle machine learning, Rust desktop
              software, and high-performance computing — every build is public on GitHub.
            </p>
          </div>

          <div className="font-mono2 text-xs text-stone-500 dark:text-amber-300/70 uppercase tracking-widest flex items-center gap-2 shrink-0">
            <Cpu size={14} className="text-amber-600 dark:text-amber-400" />
            <span>
              {filtered.length} / {projects.length} ACTIVE MODULES
            </span>
          </div>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 font-mono2 text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                  active
                    ? "bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-stone-950 font-semibold shadow-sm"
                    : "card-dark text-stone-600 dark:text-stone-300 hover:border-amber-500/45 hover:text-amber-700 dark:hover:text-amber-300"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded ${
                    active
                      ? "bg-stone-950/15 text-stone-950"
                      : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bento Spotlight Project Grid */}
        <motion.div layout className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              const isKyber = p.name === "CRYSTALS-Kyber NTT Accelerator";
              const isAnkhvault = p.name === "Ankhvault";
              const isBentoWide = selectedCategory === "All" && (isKyber || isAnkhvault);

              return (
                <motion.div
                  layout
                  key={p.name}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, delay: (i % 3) * 0.04 }}
                  className={isBentoWide ? "md:col-span-2" : ""}
                >
                  <SpotlightCard
                    asLink={{ href: p.repo, target: "_blank", rel: "noreferrer" }}
                    className={`card-dark card-dark-hover rounded-2xl p-6 h-full ${
                      isBentoWide
                        ? "border-amber-600/25 dark:border-amber-300/20"
                        : ""
                    }`}
                  >
                    <div
                      className={
                        isBentoWide
                          ? "grid sm:grid-cols-[1.15fr_0.85fr] gap-6 h-full items-stretch"
                          : "flex flex-col h-full"
                      }
                    >
                      <div className="flex flex-col h-full">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`font-mono2 text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-md border ${
                                categoryColors[p.category] ||
                                "text-stone-700 bg-stone-100 border-stone-300 dark:text-stone-300 dark:bg-stone-800 dark:border-stone-700"
                              }`}
                            >
                              {p.category}
                            </span>
                            <span className="font-mono2 text-[10px] text-stone-400 dark:text-stone-500">
                              {p.language}
                            </span>
                          </div>
                          <ArrowUpRight
                            size={18}
                            className="text-stone-400 dark:text-stone-500 group-hover:text-amber-600 dark:group-hover:text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                          />
                        </div>

                        <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-200 transition-colors">
                          {p.name}
                        </h3>
                        <p className="font-mono2 text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                          {p.tagline}
                        </p>
                        <p className="mt-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed flex-1">
                          {p.description}
                        </p>

                        {p.highlight && (
                          <div className="mt-4 inline-flex items-center gap-1.5 font-mono2 text-xs text-amber-700 dark:text-amber-300 font-semibold">
                            <Star
                              size={13}
                              className="fill-amber-500 text-amber-500 dark:fill-amber-300 dark:text-amber-300"
                            />
                            {p.highlight}
                          </div>
                        )}

                        <div className="mt-4 pt-4 border-t border-stone-900/10 dark:border-white/[0.08] flex flex-wrap gap-1.5">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="font-mono2 text-[10px] px-2 py-1 rounded bg-stone-200/70 dark:bg-white/[0.04] text-stone-700 dark:text-stone-300 border border-stone-900/10 dark:border-white/[0.08]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {isBentoWide && (
                        <div className="hidden sm:block">
                          {isKyber ? <KyberVisual /> : <AnkhvaultVisual />}
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Archive / More on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 card-dark rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-bold text-stone-900 dark:text-stone-100">
              Additional Repositories & Archives
            </h3>
            <span className="font-mono2 text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
              GITHUB // OPEN SOURCE
            </span>
          </div>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
            {moreProjects.map((m) => (
              <a
                key={m.name}
                href={m.repo}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors flex items-center gap-2"
              >
                <span className="text-amber-600 dark:text-amber-400">▸</span> {m.name}
              </a>
            ))}
          </div>
          <a
            href={`${links.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-mono2 text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-300 hover:text-amber-600 dark:hover:text-amber-200 transition-colors"
          >
            <Github size={15} /> Browse all repositories
          </a>
        </motion.div>
      </div>
    </section>
  );
}
