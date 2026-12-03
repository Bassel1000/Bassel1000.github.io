import { motion } from "framer-motion";
import { GraduationCap, BadgeCheck, Wrench, ArrowUpRight, Linkedin } from "lucide-react";
import {
  education,
  specializations,
  certifications,
  training,
  skillGroups,
  links,
} from "@/data/content";
import { CredlyIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function Credentials() {
  return (
    <section id="credentials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
            05 // Verified Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Education, skills & <span className="text-gradient">certifications</span>
          </h2>
        </motion.div>

        {/* Education + Technical Skills */}
        <div className="mt-12 grid lg:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55 }}
          >
            <Tilt3DCard maxTilt={5} className="card-dark rounded-xl p-7 h-full relative overflow-hidden">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 chamfer-sm bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/35 flex items-center justify-center">
                  <GraduationCap size={19} className="text-amber-700 dark:text-amber-400" />
                </div>
                <h3 className="font-display font-bold text-stone-900 dark:text-stone-100">
                  Education
                </h3>
              </div>
              <div className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
                {education.degree}
              </div>
              <div className="mt-1 text-stone-700 dark:text-stone-300 font-medium">
                {education.school}
              </div>
              <div className="mt-1 font-mono2 text-xs text-amber-700 dark:text-amber-300 font-semibold uppercase tracking-wider">
                {education.detail}
              </div>
              <div className="mt-1 text-sm text-stone-500">{education.location}</div>

              <div className="mt-6 pt-5 border-t border-amber-500/20">
                <div className="font-mono2 text-[11px] uppercase tracking-widest text-stone-500 dark:text-amber-400/70 mb-3 font-semibold">
                  Specializations
                </div>
                <div className="space-y-3">
                  {specializations.map((s) => (
                    <div key={s.name}>
                      <div className="text-sm font-semibold text-stone-900 dark:text-stone-200">
                        {s.name}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400">
                        {s.issuer} — {s.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <Tilt3DCard maxTilt={5} className="card-dark rounded-xl p-7 h-full">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 chamfer-sm bg-gradient-to-br from-cyan-500/20 to-teal-600/20 border border-cyan-500/35 flex items-center justify-center">
                  <Wrench size={18} className="text-cyan-700 dark:text-cyan-300" />
                </div>
                <h3 className="font-display font-bold text-stone-900 dark:text-stone-100">
                  Technical Stack
                </h3>
              </div>
              <div className="space-y-5">
                {skillGroups.map((g) => (
                  <div key={g.title}>
                    <div className="font-mono2 text-[11px] uppercase tracking-widest text-stone-500 dark:text-amber-400/70 mb-2 font-semibold">
                      {g.title}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {g.skills.map((s) => (
                        <span
                          key={s}
                          className="font-mono2 text-[11px] px-2.5 py-1 chamfer-sm bg-stone-200/70 dark:bg-[#0e121b] border border-amber-500/20 text-stone-800 dark:text-stone-200 font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>

        {/* Certifications Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-5 card-dark rounded-xl p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 chamfer-sm bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/35 flex items-center justify-center">
                <BadgeCheck size={19} className="text-amber-700 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-display font-bold text-stone-900 dark:text-stone-100">
                  Certifications
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  A selection — 25+ in total, verified on Credly & LinkedIn
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={links.credly}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono2 text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 hover:text-orange-600 dark:hover:text-amber-300 transition-colors"
              >
                <CredlyIcon size={15} />
                <span>Credly</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono2 text-xs uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 hover:text-orange-600 dark:hover:text-amber-300 transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="rounded-lg border border-amber-500/20 bg-[#fcf9f2]/75 dark:bg-[#0c0f17]/75 px-4 py-3 hover:border-amber-500/55 hover:-translate-y-0.5 transition-all"
              >
                <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                  {c.name}
                </div>
                <div className="mt-1 font-mono2 text-[11px] text-stone-500 dark:text-amber-300/70">
                  {c.issuer} · {c.date}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Practical Workshops & Training */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-5 grid sm:grid-cols-2 gap-4"
        >
          {training.map((t) => (
            <Tilt3DCard
              key={t.name}
              maxTilt={5}
              reticles={false}
              className="card-dark card-dark-hover rounded-xl px-5 py-4"
            >
              <div className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                {t.name}
              </div>
              <div className="mt-1 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {t.detail}
              </div>
            </Tilt3DCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
