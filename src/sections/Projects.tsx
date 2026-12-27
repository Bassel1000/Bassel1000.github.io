import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Pause, Play, SlidersHorizontal } from "lucide-react";
import { projects, type Project, type ProjectCategory, type ProjectSlug } from "@/data/content";

interface ProjectsProps {
  onSelectProject: (slug: ProjectSlug) => void;
}

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Agents",
  "Machine Learning",
  "Hardware & Security",
  "Data & SQL",
  "Systems & Algorithms",
];

function MarqueeProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <article
      onClick={onOpen}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative overflow-hidden surface-panel rounded-xl p-5 w-[320px] sm:w-[360px] shrink-0 cursor-pointer transition-all duration-200 hover:border-[#8a6828]/60 dark:hover:border-[#d4af63]/50 hover:-translate-y-0.5 flex flex-col justify-between text-left"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(212,175,99,0.11), transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs min-w-0">
            <span className="font-mono2 text-[11px] font-medium text-[#8a6828] dark:text-[#d4af63] truncate">
              {project.category}
            </span>
            <span aria-hidden="true" className="text-[#71717a]">
              /
            </span>
            <span className="font-mono2 text-[11px] text-[#71717a] truncate">
              {project.language}
            </span>
          </div>

          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${project.name} source on GitHub`}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-black/10 dark:border-white/10 font-mono2 text-[10px] text-[#71717a] hover:border-[#8a6828] dark:hover:border-[#d4af63] hover:text-[#09090b] dark:hover:text-[#fafafa] transition-colors shrink-0"
          >
            <Github size={11} aria-hidden="true" />
            <span>Code</span>
          </a>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-[#09090b] dark:text-[#fafafa] group-hover:text-[#8a6828] dark:group-hover:text-[#d4af63] transition-colors truncate">
          {project.name}
        </h3>

        <p className="mt-1.5 text-xs text-[#52525b] dark:text-[#a1a1aa] leading-relaxed line-clamp-2 min-h-[2.5rem]">
          {project.description}
        </p>

        <div className="mt-4 pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
          <span className="font-mono2 text-[10px] text-[#71717a] truncate">
            {project.highlight ?? project.tags.slice(0, 2).join(" · ")}
          </span>

          <span className="inline-flex items-center gap-1 font-mono2 text-[11px] text-[#8a6828] dark:text-[#d4af63] shrink-0">
            <SlidersHorizontal size={11} aria-hidden="true" />
            <span>Open Lab</span>
            <ArrowUpRight
              size={12}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [paused, setPaused] = useState(false);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const isAll = selectedCategory === "All";
  const mid = Math.ceil(filtered.length / 2);
  const rowOne = isAll ? filtered.slice(0, mid) : filtered;
  const rowTwo = isAll ? filtered.slice(mid) : [];

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 border-b border-black/10 dark:border-white/10 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#09090b] dark:text-[#fafafa]">
              Selected work
            </h2>
            <p className="mt-3 max-w-[54ch] text-base text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
              Hover to pause, or click any project to open its dedicated interactive lab.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono2 text-xs text-[#71717a]">
              {filtered.length} labs
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/12 dark:border-white/12 font-mono2 text-[11px] text-[#52525b] dark:text-[#a1a1aa] hover:border-[#8a6828] dark:hover:border-[#d4af63] hover:text-[#09090b] dark:hover:text-[#fafafa] transition-colors"
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
              <span>{paused ? "Resume" : "Pause"}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-7 flex flex-wrap gap-2"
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
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors inline-flex items-center gap-2 border ${
                  active
                    ? "text-[#fafafa] dark:text-[#09090b] border-transparent"
                    : "bg-transparent border-black/12 dark:border-white/12 text-[#52525b] dark:text-[#a1a1aa] hover:border-[#8a6828] dark:hover:border-[#d4af63] hover:text-[#09090b] dark:hover:text-[#fafafa]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#09090b] dark:bg-[#fafafa]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span className="relative z-10 font-mono2 text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Bleed Counter-Scrolling Horizontal Marquee Stage */}
      <div className="mt-10 space-y-5 marquee-mask">
        {/* Track 1: Glides Left */}
        <div className="marquee-viewport overflow-hidden py-1">
          <div className={`marquee-track-left gap-4 ${paused ? "marquee-paused" : ""}`}>
            {[...rowOne, ...rowOne].map((p, idx) => (
              <MarqueeProjectCard
                key={`r1-${p.slug}-${idx}`}
                project={p}
                onOpen={() => onSelectProject(p.slug)}
              />
            ))}
          </div>
        </div>

        {/* Track 2 (When All is selected): Glides Right */}
        {rowTwo.length > 0 && (
          <div className="marquee-viewport overflow-hidden py-1">
            <div className={`marquee-track-right gap-4 ${paused ? "marquee-paused" : ""}`}>
              {[...rowTwo, ...rowTwo].map((p, idx) => (
                <MarqueeProjectCard
                  key={`r2-${p.slug}-${idx}`}
                  project={p}
                  onOpen={() => onSelectProject(p.slug)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
