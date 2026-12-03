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
} from "lucide-react";
import aboutImg from "@/assets/about.webp";
import { education, links, cv } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const facts = [
  { icon: MapPin, label: "Based in", value: "Giza, Egypt" },
  { icon: GraduationCap, label: "Studying at", value: "KSIU · GPA 3.513" },
  { icon: Languages, label: "Languages", value: "Arabic (native) · English (C1)" },
  { icon: Trophy, label: "Competitions", value: "ICPC & Kaggle Medalist" },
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
        {/* Scroll-Revealed Intro Strip (Availability, CTAs, Socials & Key Metrics) */}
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

        {/* Main About Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[0.82fr_1.18fr] gap-14 items-center"
        >
          {/* 3D Tilt Photo Cartouche */}
          <div className="relative order-2 lg:order-1">
            <Tilt3DCard maxTilt={7} className="rounded-2xl max-w-md mx-auto">
              <div className="card-dark rounded-2xl p-2.5 border border-amber-500/30">
                <div className="flex items-center justify-between px-2 pb-2 font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-amber-300/75">
                  <span>01 // PROFILE ARCHIVE</span>
                  <span>KSIU · 2026</span>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-amber-500/20">
                  <img
                    src={aboutImg}
                    alt="Bassel Elbahnasy at KSIU"
                    className="w-full object-cover h-[480px] object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080c]/55 via-transparent to-transparent" />
                </div>
              </div>
            </Tilt3DCard>
          </div>

          <div className="order-1 lg:order-2">
            <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
              01 // Origin & Discipline
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
              The future is data-driven.
              <br />
              <span className="text-gradient">I'm building it.</span>
            </h2>

            <div className="mt-6 space-y-4 text-stone-600 dark:text-stone-300 leading-relaxed">
              <p>
                I'm a Computer Engineering student at{" "}
                <span className="text-stone-900 dark:text-amber-100 font-semibold">
                  King Salman International University
                </span>
                , graduating in 2026, working across data science, robotics, and cybersecurity.
                I'm driven by a simple habit: find a hard problem, learn the tools, and build
                something that makes the process smarter.
              </p>
              <p>
                As a{" "}
                <span className="text-stone-900 dark:text-amber-100 font-semibold">
                  Google-certified Data Analyst
                </span>{" "}
                and{" "}
                <span className="text-stone-900 dark:text-amber-100 font-semibold">
                  Microsoft-track Data Engineer
                </span>
                , I turn raw data into actionable insight with SQL, Python, R, Tableau, and Azure.
                On the hardware side, my graduation project{" "}
                <a
                  href="#phoenix"
                  className="text-amber-700 dark:text-amber-300 hover:text-orange-600 underline decoration-amber-500/50 underline-offset-4 font-semibold transition-colors"
                >
                  Phoenix
                </a>{" "}
                — an autonomous fire-detection and suppression robot — brought together ROS 2,
                computer vision, and embedded systems into one real, working machine.
              </p>
              <p>
                Since 2023 I've also contributed to large-scale AI model training as a freelance
                data trainer and annotator, and I compete in ICPC-style competitive programming.
                Numbers don't lie — and neither does well-engineered work.
              </p>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-3.5">
              {facts.map((f) => (
                <Tilt3DCard
                  key={f.label}
                  maxTilt={6}
                  reticles={false}
                  className="card-dark card-dark-hover rounded-xl px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                      <f.icon size={17} className="text-amber-700 dark:text-amber-400" />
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
                </Tilt3DCard>
              ))}
            </div>

            <p className="mt-6 font-mono2 text-xs text-stone-500 dark:text-stone-400">
              {education.degree} · {education.school} · {education.detail}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
