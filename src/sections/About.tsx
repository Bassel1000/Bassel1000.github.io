import { motion } from "framer-motion";
import {
  MapPin,
  Languages,
  GraduationCap,
  Trophy,
  BrainCircuit,
  Bot,
  ShieldCheck,
} from "lucide-react";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { SpotlightCard } from "@/components/SpotlightCard";
import portraitImg from "@/assets/hero.webp";

const facts = [
  { icon: MapPin, label: "Based in", value: "Giza, Egypt" },
  { icon: GraduationCap, label: "University", value: "KSIU · GPA 3.513" },
  { icon: Languages, label: "Languages", value: "Arabic · English (C1)" },
  { icon: Trophy, label: "Honors", value: "ICPC & Kaggle Bronze" },
];

const pillars = [
  {
    icon: BrainCircuit,
    title: "AI, ML & Data Engineering",
    detail:
      "Google-certified Data Analyst, Microsoft DEPI Data Engineer & Kaggle Bronze Medalist turning raw datasets into Azure pipelines and PyTorch ensembles.",
  },
  {
    icon: Bot,
    title: "Robotics & Embedded Systems",
    detail:
      "Architect of Phoenix (ROS 2, Nav2, SLAM, LiDAR — 8th Place Egypt AI & IoT Challenge 2026), EgSA STM32/RTOS trainee, and Siemens PLC programmer.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity & Silicon",
    detail:
      "Cyber Security Track Computer Engineer building FPGA Post-Quantum Cryptography (CRYSTALS-Kyber in Verilog) with ISC2 & UMD hardware security credentials.",
  },
];

const stats = [
  { v: "3.513", l: "GPA / 4.0" },
  { v: "58", l: "Museum Exhibits" },
  { v: "18+", l: "Public Systems" },
  { v: "3+ Yrs", l: "AI Data Work" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Key Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 card-dark rounded-2xl p-6 sm:p-7 border border-amber-500/30"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left">
            {stats.map((s) => (
              <div key={s.l}>
                <div className="font-pharaoh text-2xl sm:text-3xl font-bold text-stone-900 dark:text-amber-200">
                  {s.v}
                </div>
                <div className="font-mono2 text-[10px] text-stone-500 dark:text-stone-400 mt-1 tracking-widest uppercase">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Origin & Discipline Main Dossier */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-14 items-start"
        >
          {/* Real Portrait Card */}
          <div className="relative order-2 lg:order-1 lg:sticky lg:top-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-yellow-400/10 to-cyan-400/10 blur-2xl"
            />
            <Tilt3DCard
              maxTilt={4}
              className="relative card-dark rounded-2xl p-2.5 overflow-hidden shadow-xl"
            >
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-stone-950 group/portrait">
                <img
                  src={portraitImg}
                  alt="Bassel Elbahnasy"
                  className="w-full h-full object-cover object-top brightness-[0.94] contrast-[1.06] saturate-[0.86] sepia-[0.08] transition-all duration-500 group-hover/portrait:saturate-[0.98] group-hover/portrait:brightness-100"
                />
                {/* Soft editorial vignette so bright sky blends smoothly into dark obsidian/gold */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080c]/45 via-transparent to-[#07080c]/85" />
                <div className="pointer-events-none absolute inset-0 bg-amber-500/[0.06] mix-blend-soft-light" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between font-mono2 text-[10px] uppercase tracking-widest text-amber-100/95">
                  <span>Bassel Elbahnasy</span>
                  <span className="text-amber-300/85">KSIU · 2026</span>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Column: Narrative + 3 Engineering Pillars + Quick Facts */}
          <div className="order-1 lg:order-2">
            <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
              01 // Origin & Discipline
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50 leading-[1.08]">
              The future is data-driven.
              <br />
              <span className="text-gradient">I'm building it.</span>
            </h2>

            <p className="mt-5 text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              I'm a Computer Engineering student (Cyber Security Track) at{" "}
              <span className="text-stone-900 dark:text-amber-100 font-semibold">
                King Salman International University
              </span>
              , graduating in 2026 with a{" "}
              <strong className="text-stone-900 dark:text-amber-200">3.513 GPA</strong>. My work
              bridges the physical and digital worlds — from autonomous robots like{" "}
              <a
                href="#phoenix"
                className="text-amber-700 dark:text-amber-300 hover:text-orange-600 underline decoration-amber-500/50 underline-offset-4 font-semibold transition-colors"
              >
                Phoenix
              </a>{" "}
              and FPGA cryptography to cloud data pipelines and large-scale AI training since 2023.
            </p>

            {/* 3 Core Engineering Pillar Cards */}
            <div className="mt-7 space-y-3.5">
              {pillars.map((pillar) => (
                <SpotlightCard
                  key={pillar.title}
                  className="card-dark card-dark-hover rounded-xl p-4 sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0 mt-0.5">
                      <pillar.icon size={19} className="text-amber-700 dark:text-amber-300" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-stone-900 dark:text-stone-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* Quick Facts Grid */}
            <div className="mt-7 grid sm:grid-cols-2 gap-3">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="card-dark rounded-xl px-4 py-3 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <f.icon size={16} className="text-amber-700 dark:text-amber-400" />
                  </div>
                  <div>
                    <div className="font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                      {f.label}
                    </div>
                    <div className="text-sm text-stone-900 dark:text-stone-100 font-semibold">
                      {f.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
