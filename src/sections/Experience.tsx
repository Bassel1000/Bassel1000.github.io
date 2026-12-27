import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/content";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 sm:py-32 border-b border-black/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#09090b] dark:text-[#fafafa]">
            Experience
          </h2>
          <p className="mt-4 max-w-[58ch] text-base text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
            Industry internships, national engineering programs, and freelance AI work across
            banking, cloud data engineering, technical support, and model evaluation.
          </p>
        </div>

        {/* Illuminated Telemetry Timeline */}
        <div className="mt-14 relative">
          {/* Vertical Rail */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-[#8a6828] dark:from-[#d4af63] via-black/15 dark:via-white/15 to-transparent"
          />

          <ol className="space-y-6">
            {experience.map((item, idx) => {
              const isCurrent = item.period.toLowerCase().includes("present");
              return (
                <motion.li
                  key={`${item.role}-${item.period}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative md:pl-12"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:flex items-center justify-center absolute left-0 top-6 w-8 h-8 rounded-full border ${
                      isCurrent
                        ? "bg-[#fafaf9] dark:bg-[#111114] border-[#8a6828] dark:border-[#d4af63] text-[#8a6828] dark:text-[#d4af63]"
                        : "bg-[#fafaf9] dark:bg-[#111114] border-black/15 dark:border-white/15 text-[#71717a]"
                    }`}
                  >
                    <Briefcase size={13} />
                  </span>

                  <div className="surface-panel rounded-xl p-6 sm:p-7 hover:border-[#b36b00]/45 dark:hover:border-[#e5a93c]/40 transition-colors">
                    <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                      <div className="lg:col-span-4 space-y-2">
                        <div className="inline-flex items-center gap-2">
                          {isCurrent && (
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8a6828] dark:bg-[#d4af63] opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8a6828] dark:bg-[#d4af63]" />
                            </span>
                          )}
                          <span className="font-mono2 text-xs font-medium text-[#8a6828] dark:text-[#d4af63]">
                            {item.period}
                          </span>
                        </div>

                        <p className="text-sm font-medium text-[#525866] dark:text-[#949dae] leading-snug">
                          {item.org}
                        </p>
                      </div>

                      <div className="lg:col-span-8">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#12141a] dark:text-[#f1efe9]">
                          {item.role}
                        </h3>
                        <ul className="mt-3.5 space-y-2.5 max-w-[65ch]">
                          {item.points.map((pt) => (
                            <li
                              key={pt}
                              className="text-sm text-[#3d424d] dark:text-[#aeb6c4] leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-[2px] before:bg-[#b36b00] dark:before:bg-[#e5a93c]"
                            >
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
