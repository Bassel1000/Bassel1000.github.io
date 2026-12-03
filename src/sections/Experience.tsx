import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/content";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function Experience() {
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
            A mix of industry internships, national programs, and freelance AI work —
            spanning banking, cloud data engineering, technical support, and large-scale model training.
          </p>
        </motion.div>

        <div className="mt-12 relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-500/70 via-amber-500/25 to-transparent" />
          <div className="space-y-8">
            {experience.map((e, i) => (
              <motion.div
                key={e.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative pl-14"
              >
                <div className="absolute left-0 top-1.5 w-10 h-10 rounded-lg bg-[#fcf9f2] dark:bg-[#0e1118] border border-amber-500/45 flex items-center justify-center shadow-md shadow-amber-500/10">
                  <Briefcase size={16} className="text-amber-700 dark:text-amber-400" />
                </div>

                <Tilt3DCard maxTilt={4} className="card-dark card-dark-hover rounded-xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
                      {e.role}
                    </h3>
                    <span className="font-mono2 text-xs text-amber-700 dark:text-amber-300 font-semibold px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/25">
                      {e.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-stone-700 dark:text-stone-300 font-semibold">
                    {e.org}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {e.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed flex gap-2.5"
                      >
                        <span className="text-amber-600 dark:text-amber-400 mt-0.5 shrink-0">▸</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
