import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Terminal } from "lucide-react";
import { projects, type ProjectSlug } from "@/data/content";
import { projectDetails } from "@/data/projectDetails";
import { LineTrendChart, MetricBarChart, ProjectSimulator } from "@/components/ProjectVisuals";
import {
  EnvedaCasmiLab,
  Gemma4AgentLab,
  KaggricultureLab,
  RsnaKneeLab,
} from "@/components/labs/FlagshipLabs";
import {
  ChainOfThoughtsLab,
  ComputerCompanyDbLab,
  MazeSolverLab,
  NorthwindSqlLab,
  PasswordManagerLab,
} from "@/components/labs/ArchiveLabs";
import { ThemeToggle } from "@/components/ThemeToggle";

interface ProjectDetailPageProps {
  slug: ProjectSlug;
  onBack: () => void;
  onSelectProject: (slug: ProjectSlug) => void;
  onOpenConsole?: () => void;
}

type CoreSlug =
  | "kyber"
  | "ankhvault"
  | "animalclef"
  | "ecommerce-de"
  | "melting-point"
  | "heart-disease"
  | "parallel-conv"
  | "mario-rl"
  | "automaton";

function isCoreSlug(s: ProjectSlug): s is CoreSlug {
  return s in projectDetails;
}

export function ProjectDetailPage({
  slug,
  onBack,
  onSelectProject,
  onOpenConsole,
}: ProjectDetailPageProps) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index] ?? projects[0];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const renderExperience = () => {
    switch (project.slug) {
      case "gemma4-agent":
        return <Gemma4AgentLab />;
      case "enveda-casmi26":
        return <EnvedaCasmiLab />;
      case "rsna-knee":
        return <RsnaKneeLab />;
      case "kaggriculture":
        return <KaggricultureLab />;
      case "chain-of-thoughts":
        return <ChainOfThoughtsLab />;
      case "northwind-sql":
        return <NorthwindSqlLab />;
      case "password-manager":
        return <PasswordManagerLab />;
      case "maze-solver":
        return <MazeSolverLab />;
      case "computer-company-db":
        return <ComputerCompanyDbLab />;
      default: {
        if (!isCoreSlug(project.slug)) return null;
        const detail = projectDetails[project.slug];
        // Vary visual presentation per project rather than repeating identical chart grids
        const showTrendOnly =
          project.slug === "melting-point" ||
          project.slug === "mario-rl" ||
          project.slug === "heart-disease";
        return (
          <div className="space-y-8">
            <section className="surface-panel rounded-2xl p-5 sm:p-7">
              <div className="mb-6">
                <p className="font-mono2 text-[11px] text-[#8a6828] dark:text-[#d4af63]">
                  Interactive Lab
                </p>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-semibold">
                  {detail.simTitle}
                </h2>
                <p className="mt-1 text-sm text-[#52525b] dark:text-[#a1a1aa] max-w-[68ch]">
                  {detail.simSubtitle}
                </p>
              </div>
              <ProjectSimulator slug={project.slug} />
            </section>

            <section className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6">
                {showTrendOnly ? (
                  <LineTrendChart {...detail.lineChart} />
                ) : (
                  <MetricBarChart {...detail.barChart} />
                )}
              </div>
              <div className="lg:col-span-6 surface-panel rounded-xl p-6 flex flex-col justify-between gap-5">
                {detail.explanations.map((ex, i) => (
                  <div
                    key={ex.title}
                    className={i > 0 ? "pt-4 border-t border-black/10 dark:border-white/10" : ""}
                  >
                    <h3 className="font-display text-sm font-semibold">{ex.title}</h3>
                    <p className="mt-1 text-xs text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
                      {ex.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] dark:bg-[#09090b] text-[#09090b] dark:text-[#fafafa]">
      {/* Sticky Project Tab Header */}
      <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-[#fafaf9]/85 dark:bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-black/12 dark:border-white/12 bg-black/[0.02] dark:bg-white/[0.03] text-xs font-medium hover:border-[#8a6828] dark:hover:border-[#d4af63] transition-colors shrink-0"
            >
              <ArrowLeft
                size={14}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-0.5"
              />
              <span>Back to Portfolio</span>
            </button>

            <span className="hidden md:inline font-mono2 text-xs text-[#71717a] truncate pl-3 border-l border-black/10 dark:border-white/10">
              {project.category} · {project.language}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenConsole && (
              <button
                type="button"
                onClick={onOpenConsole}
                aria-label="Open lab console"
                className="p-2 rounded-lg text-[#71717a] hover:text-[#09090b] dark:hover:text-[#fafafa] transition-colors"
              >
                <Terminal size={15} aria-hidden="true" />
              </button>
            )}
            <ThemeToggle />
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] text-xs font-medium hover:opacity-85 transition-opacity"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16 pb-20">
        {/* Clean Minimal Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl mb-10"
        >
          <p className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
            {project.category} · {project.language}
            {project.highlight ? ` · ${project.highlight}` : ""}
          </p>

          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06]">
            {project.name}
          </h1>

          <p className="mt-4 text-base text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="font-mono2 text-[11px] px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.05] text-[#52525b] dark:text-[#a1a1aa]"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Bespoke Project Experience */}
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {renderExperience()}
        </motion.div>

        {/* Previous / Next Project Switcher */}
        <nav
          aria-label="Adjacent projects"
          className="mt-14 pt-8 border-t border-black/10 dark:border-white/10 grid sm:grid-cols-2 gap-4"
        >
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.slug)}
            className="surface-panel rounded-xl p-5 text-left hover:border-[#8a6828] dark:hover:border-[#d4af63] transition-colors flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-mono2 text-[11px] text-[#71717a]">Previous project</p>
              <p className="mt-1 font-display text-base font-semibold">{prevProject.name}</p>
            </div>
            <ArrowLeft size={16} className="text-[#71717a] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.slug)}
            className="surface-panel rounded-xl p-5 text-right hover:border-[#8a6828] dark:hover:border-[#d4af63] transition-colors flex items-center justify-between gap-4"
          >
            <ArrowRight size={16} className="text-[#71717a] shrink-0" />
            <div>
              <p className="font-mono2 text-[11px] text-[#71717a]">Next project</p>
              <p className="mt-1 font-display text-base font-semibold">{nextProject.name}</p>
            </div>
          </button>
        </nav>
      </main>
    </div>
  );
}
