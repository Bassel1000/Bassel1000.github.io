import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { projects, moreProjects, links, type Project } from "@/data/content";

const categories: Array<"All" | Project["category"]> = [
  "All",
  "Machine Learning",
  "Hardware",
  "Data Engineering",
  "Systems",
  "Software",
];

function KyberDiagram() {
  return (
    <div
      aria-hidden="true"
      className="h-full min-h-[168px] rounded bg-[#0e1118] border border-white/10 p-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between font-mono2 text-[11px] text-[#8e95a2]">
        <span>NTT Butterfly RTL</span>
        <span className="text-[#c9a04f]">ML-KEM</span>
      </div>
      <svg viewBox="0 0 220 96" className="w-full h-24 my-1">
        <g stroke="#c9a04f" strokeWidth="1.2" strokeOpacity="0.6" fill="none">
          <path d="M24 20 L84 20 M24 76 L84 76 M24 20 L84 76 M24 76 L84 20" />
          <path d="M84 20 L144 48 M84 76 L144 48 M144 48 L196 24 M144 48 L196 72" />
        </g>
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
              fill="#0b0d11"
              stroke="#c9a04f"
              strokeOpacity="0.8"
              strokeWidth="1.2"
            />
            <text
              x={Number(cx)}
              y={Number(cy) + 3}
              textAnchor="middle"
              fill="#efece6"
              fontSize="7.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
      <div className="flex items-center justify-between font-mono2 text-[10px] text-[#8e95a2]">
        <span>Dual-Port RAM</span>
        <span>FSM Verified</span>
      </div>
    </div>
  );
}

function AnkhvaultDiagram() {
  return (
    <div
      aria-hidden="true"
      className="h-full min-h-[168px] rounded bg-[#0e1118] border border-white/10 p-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between font-mono2 text-[11px] text-[#8e95a2]">
        <span>Rust + Tauri 2.0</span>
        <span className="text-[#c9a04f]">FIPS 203 / 204</span>
      </div>

      <div className="my-2 grid grid-cols-2 gap-2.5">
        <div className="rounded bg-white/[0.03] border border-white/10 px-3 py-2.5">
          <div className="font-mono2 text-[10px] text-[#8e95a2]">Key encapsulation</div>
          <div className="font-display text-xs font-semibold text-[#efece6] mt-1">
            ML-KEM-768
          </div>
        </div>
        <div className="rounded bg-white/[0.03] border border-white/10 px-3 py-2.5">
          <div className="font-mono2 text-[10px] text-[#8e95a2]">Signatures</div>
          <div className="font-display text-xs font-semibold text-[#efece6] mt-1">
            ML-DSA-65
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono2 text-[10px] text-[#8e95a2]">
        <span>ChaCha20-Poly1305</span>
        <span>x402 Web3 Demo</span>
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
    <section
      id="projects"
      className="py-20 sm:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#141517] dark:text-[#efece6]">
              Selected projects
            </h2>
            <p className="mt-4 max-w-[60ch] text-base text-[#3f4248] dark:text-[#b5bac4] leading-relaxed">
              Post-quantum cryptography in Verilog, Kaggle machine learning, Rust desktop software,
              and high-performance computing — all published on GitHub.
            </p>
          </div>

          <p className="font-mono2 text-xs text-[#5a5d64] dark:text-[#8e95a2]">
            Showing {filtered.length} of {projects.length}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const count =
              cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors inline-flex items-center gap-2 border ${
                  active
                    ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] border-transparent"
                    : "bg-transparent border-black/15 dark:border-white/15 text-[#5a5d64] dark:text-[#8e95a2] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] hover:text-[#141517] dark:hover:text-[#efece6]"
                }`}
              >
                <span>{cat}</span>
                <span className="font-mono2 text-[11px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {filtered.map((p) => {
            const isKyber = p.name === "CRYSTALS-Kyber NTT Accelerator";
            const isAnkhvault = p.name === "Ankhvault";
            const isFeatured = selectedCategory === "All" && (isKyber || isAnkhvault);

            return (
              <a
                key={p.name}
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className={`group block surface-panel rounded p-6 transition-colors hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] ${
                  isFeatured ? "md:col-span-2" : ""
                }`}
              >
                <div
                  className={
                    isFeatured
                      ? "grid lg:grid-cols-[1.2fr_0.8fr] gap-6 items-stretch"
                      : "flex flex-col h-full"
                  }
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-xs text-[#5a5d64] dark:text-[#8e95a2]">
                        <span className="font-medium text-[#1b3b6f] dark:text-[#c9a04f]">
                          {p.category}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span className="font-mono2">{p.language}</span>
                      </div>
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="text-[#5a5d64] dark:text-[#8e95a2] group-hover:text-[#1b3b6f] dark:group-hover:text-[#c9a04f] transition-colors shrink-0"
                      />
                    </div>

                    <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#141517] dark:text-[#efece6] group-hover:text-[#1b3b6f] dark:group-hover:text-[#c9a04f] transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs font-mono2 text-[#5a5d64] dark:text-[#8e95a2]">
                      {p.tagline}
                    </p>
                    <p className="mt-3 text-sm text-[#3f4248] dark:text-[#b5bac4] leading-relaxed flex-1 max-w-[65ch]">
                      {p.description}
                    </p>

                    {p.highlight && (
                      <p className="mt-4 text-xs font-medium text-[#1b3b6f] dark:text-[#c9a04f]">
                        {p.highlight}
                      </p>
                    )}

                    <div className="mt-4 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono2 text-[11px] px-2 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.05] text-[#5a5d64] dark:text-[#9aa1ae]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {isFeatured && (
                    <div className="hidden lg:block">
                      {isKyber ? <KyberDiagram /> : <AnkhvaultDiagram />}
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </div>

        {/* Additional Repositories */}
        <div className="mt-12 pt-8 border-t border-black/10 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-semibold text-[#141517] dark:text-[#efece6]">
              More repositories
            </h3>
            <a
              href={`${links.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1b3b6f] dark:text-[#c9a04f] hover:underline underline-offset-4"
            >
              <Github size={15} aria-hidden="true" />
              <span>Browse all on GitHub</span>
            </a>
          </div>
          <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
            {moreProjects.map((m) => (
              <li key={m.name}>
                <a
                  href={m.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-[#3f4248] dark:text-[#b5bac4] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{m.name}</span>
                  <ArrowUpRight size={13} aria-hidden="true" className="opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
