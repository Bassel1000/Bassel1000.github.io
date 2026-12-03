import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Star, Cpu } from "lucide-react";
import { projects, moreProjects, links, type Project } from "@/data/content";
import { Tilt3DCard } from "@/components/Tilt3DCard";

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
    "text-cyan-800 bg-cyan-500/15 border-cyan-600/30 dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-400/30",
  Hardware:
    "text-orange-800 bg-orange-500/15 border-orange-600/30 dark:text-orange-300 dark:bg-orange-500/10 dark:border-orange-400/30",
  "Data Engineering":
    "text-violet-800 bg-violet-500/15 border-violet-600/30 dark:text-violet-300 dark:bg-violet-500/10 dark:border-violet-400/30",
  Systems:
    "text-emerald-800 bg-emerald-500/15 border-emerald-600/30 dark:text-emerald-300 dark:bg-emerald-500/10 dark:border-emerald-400/30",
  Software:
    "text-amber-800 bg-amber-500/15 border-amber-600/35 dark:text-amber-300 dark:bg-amber-500/10 dark:border-amber-400/30",
};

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
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-semibold shadow-md shadow-amber-500/20"
                    : "card-dark text-stone-600 dark:text-stone-300 hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-300"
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

        {/* 3D Tilt Project Grid */}
        <motion.div layout className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              const isFlagship =
                selectedCategory === "All" &&
                (p.name === "CRYSTALS-Kyber NTT Accelerator" || p.name === "Ankhvault");
              return (
                <motion.div
                  layout
                  key={p.name}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: (i % 3) * 0.05 }}
                  className={isFlagship ? "md:col-span-2 lg:col-span-1" : ""}
                >
                  <Tilt3DCard
                    maxTilt={7}
                    asLink={{ href: p.repo, target: "_blank", rel: "noreferrer" }}
                    className={`card-dark card-dark-hover rounded-xl p-6 h-full flex flex-col ${
                      isFlagship ? "border-amber-500/45 dark:border-amber-400/45" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`font-mono2 text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-lg border ${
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
                        className="text-stone-400 dark:text-stone-500 group-hover:text-amber-600 dark:group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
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
                          className="fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400"
                        />
                        {p.highlight}
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-amber-500/15 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono2 text-[10px] px-2 py-1 rounded bg-stone-200/70 dark:bg-stone-900/90 text-stone-700 dark:text-stone-300 border border-amber-500/15"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Tilt3DCard>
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
          className="mt-10 card-dark rounded-xl p-6 sm:p-8 border border-amber-500/20"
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
            className="mt-6 inline-flex items-center gap-2 font-mono2 text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 hover:text-orange-600 dark:hover:text-amber-300 transition-colors"
          >
            <Github size={15} /> Browse all repositories
          </a>
        </motion.div>
      </div>
    </section>
  );
}
