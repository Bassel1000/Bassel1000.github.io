import { motion } from "framer-motion";
import {
  MapPin,
  Languages,
  GraduationCap,
  Trophy,
  Download,
  Github,
  Linkedin,
  Mail,
  BrainCircuit,
  Bot,
  ShieldCheck,
} from "lucide-react";
import { education, links, cv } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";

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

const socials = [
  { icon: Github, href: links.github, label: "GitHub" },
  { icon: Linkedin, href: links.linkedin, label: "LinkedIn" },
  { icon: KaggleIcon, href: links.kaggle, label: "Kaggle" },
  { icon: CredlyIcon, href: links.credly, label: "Credly" },
  { icon: UpworkIcon, href: links.upwork, label: "Upwork" },
  { icon: Mail, href: "mailto:basselashraftmd@gmail.com", label: "Email" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Scroll-Revealed Command Strip (Availability, CTAs, Socials & Key Metrics) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="mb-16 card-dark rounded-2xl p-6 sm:p-8 border border-amber-500/30"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-600/35 dark:border-amber-400/35 bg-amber-500/10 text-xs font-mono2 tracking-wider text-amber-800 dark:text-amber-300 font-semibold uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for freelance & full-time opportunities
              </div>
              <p className="font-mono2 text-xs sm:text-sm uppercase tracking-[0.16em] text-stone-700 dark:text-stone-200 font-semibold">
                Data Science · Robotics · Cybersecurity · Cloud Engineering
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="rounded-xl px-5 py-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-stone-950 font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-md shadow-amber-500/20"
              >
                Explore Systems
              </a>
              <a
                href={cv.href}
                download={cv.fileName}
                className="rounded-xl px-4 py-2.5 border border-amber-600/45 dark:border-amber-400/40 text-amber-800 dark:text-amber-200 font-semibold text-sm hover:bg-amber-500/10 transition-colors inline-flex items-center gap-2"
              >
                <Download size={15} />
                {cv.label}
              </a>
              <a
                href={links.upwork}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-4 py-2.5 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-semibold text-sm hover:border-amber-500/60 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
              >
                Hire on Upwork
              </a>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-amber-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
              {[
                { v: "3.513", l: "GPA / 4.0" },
                { v: "58", l: "Museum Exhibits" },
                { v: "18+", l: "Public Systems" },
                { v: "3+ Yrs", l: "AI Data Work" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-pharaoh text-2xl font-bold text-stone-900 dark:text-amber-200">
                    {s.v}
                  </div>
                  <div className="font-mono2 text-[10px] text-stone-500 dark:text-stone-400 mt-0.5 tracking-widest uppercase">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="p-2.5 rounded-lg border border-transparent hover:border-amber-500/35 text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-500/10 transition-all"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Origin & Discipline Main Dossier */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[0.84fr_1.16fr] gap-12 lg:gap-14 items-start"
        >
          {/* 3D Engineer Portrait Showcase */}
          <div className="relative order-2 lg:order-1 lg:sticky lg:top-24">
            <Tilt3DCard maxTilt={7} className="rounded-2xl max-w-md mx-auto">
              <div className="card-dark rounded-2xl p-2.5 border border-amber-500/35 shadow-xl">
                <div className="flex items-center justify-between px-2 pb-2 font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-amber-300/80">
                  <span>01 // 3D ENGINEER PROFILE</span>
                  <span className="text-amber-700 dark:text-amber-400 font-semibold">
                    KSIU · 2026
                  </span>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-amber-500/25">
                  <img
                    src="/bassel-pharaoh-3d.webp"
                    alt="Bassel Elbahnasy — 3D Portrait"
                    className="w-full object-cover aspect-[3/4] object-top bg-[#07080c]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080c]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-[#fcf9f2]/95 dark:bg-[#090c14]/90 backdrop-blur-md border border-amber-500/35 rounded-xl px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
                    <div>
                      <div className="font-mono2 text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400 font-semibold">
                        {education.school}
                      </div>
                      <div className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                        B.Sc. Computer Engineering · Class of 2026
                      </div>
                    </div>
                    <GraduationCap
                      size={20}
                      className="text-amber-600 dark:text-amber-400 shrink-0"
                    />
                  </div>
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
              , graduating in 2026 with a <strong className="text-stone-900 dark:text-amber-200">3.513 GPA</strong>.
              My work bridges the physical and digital worlds — from autonomous robots like{" "}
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
                <Tilt3DCard
                  key={pillar.title}
                  maxTilt={4}
                  reticles={false}
                  className="card-dark card-dark-hover rounded-xl p-4 sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/15 border border-amber-500/35 flex items-center justify-center shrink-0 mt-0.5">
                      <pillar.icon size={19} className="text-amber-700 dark:text-amber-400" />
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
                </Tilt3DCard>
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
