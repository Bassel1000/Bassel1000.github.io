import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Headphones, BrainCircuit, Database, Landmark, Briefcase } from "lucide-react";
import { experience } from "@/data/content";
import { SpotlightCard } from "@/components/SpotlightCard";

function getRoleIcon(role: string) {
  const r = role.toLowerCase();
  if (r.includes("xbox") || r.includes("support")) return Headphones;
  if (r.includes("ai") || r.includes("trainer")) return BrainCircuit;
  if (r.includes("data")) return Database;
  if (r.includes("bank") || r.includes("trainee")) return Landmark;
  return Briefcase;
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
            04 // Operational Log
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Experience
          </h2>
          <p className="mt-4 text-stone-600 dark:text-stone-400 leading-relaxed">
            A mix of industry internships, national programs, and freelance AI work — spanning
            banking, cloud data engineering, technical support, and large-scale model training.
          </p>
        </motion.div>

        <div ref={timelineRef} className="mt-12 relative">
          {/* Base track */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-stone-900/10 dark:bg-white/[0.08]" />
          {/* Progressive scroll-linked gold fill */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-300 via-amber-500 to-amber-600/40"
          />

          <div className="space-y-6">
            {experience.map((e, i) => {
              const Icon = getRoleIcon(e.role);
              return (
                <motion.div
                  key={e.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative pl-14"
                >
                  <div className="absolute left-0 top-1.5 w-10 h-10 rounded-xl bg-[#fcf9f2] dark:bg-[#0e1118] border border-amber-600/35 dark:border-amber-300/30 flex items-center justify-center shadow-md shadow-black/10">
                    <Icon size={17} className="text-amber-700 dark:text-amber-300" />
                  </div>

                  <SpotlightCard className="card-dark card-dark-hover rounded-2xl p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
                        {e.role}
                      </h3>
                      <span className="font-mono2 text-[11px] text-amber-800 dark:text-amber-200 font-semibold px-2.5 py-0.5 rounded-md bg-amber-500/12 border border-amber-500/25">
                        {e.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-stone-700 dark:text-stone-300 font-medium">
                      {e.org}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((pt) => (
                        <li
                          key={pt}
                          className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed flex gap-2.5"
                        >
                          <span className="text-amber-600 dark:text-amber-400 mt-0.5 shrink-0">
                            ▸
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
