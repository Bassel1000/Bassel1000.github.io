import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { PharaonicTelemetryScene } from "@/components/PharaonicTelemetryScene";
import { links, cv } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";

const socials = [
  { icon: Github, href: links.github, label: "GitHub" },
  { icon: Linkedin, href: links.linkedin, label: "LinkedIn" },
  { icon: KaggleIcon, href: links.kaggle, label: "Kaggle" },
  { icon: CredlyIcon, href: links.credly, label: "Credly" },
  { icon: UpworkIcon, href: links.upwork, label: "Upwork" },
  { icon: Mail, href: "mailto:basselashraftmd@gmail.com", label: "Email" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#07080c] text-stone-50"
    >
      {/* Interactive 3D WebGL Pharaonic Telemetry Backdrop */}
      <PharaonicTelemetryScene />

      {/* Radial vignette so typography and CTAs stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.12)_0%,rgba(7,8,12,0.58)_54%,rgba(7,8,12,0.96)_100%)]"
      />

      {/* Centerpiece Stage */}
      <div className="relative z-10 mx-auto max-w-4xl w-full px-5 pt-24 pb-20 flex flex-col items-center text-center">
        {/* Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 backdrop-blur-md text-[11px] font-mono2 tracking-wider text-amber-200 uppercase mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for freelance & full-time opportunities
        </motion.div>

        {/* Monumental Engraved Name */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
        >
          <h1 className="font-pharaoh text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold tracking-[0.14em] uppercase leading-[1.06]">
            <span className="bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(212,168,67,0.38)]">
              Bassel Elbahnasy
            </span>
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-amber-400/70" />
            <span className="font-mono2 text-xs sm:text-sm uppercase tracking-[0.32em] text-amber-200/85">
              Computer Engineer
            </span>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-400/70" />
          </div>
        </motion.div>

        {/* Concise Positioning */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-sm sm:text-base text-stone-300/90 leading-relaxed"
        >
          Building intelligent systems across{" "}
          <span className="text-amber-200 font-medium">Data Science</span>,{" "}
          <span className="text-amber-200 font-medium">Autonomous Robotics</span>,{" "}
          <span className="text-amber-200 font-medium">Cybersecurity</span>, and{" "}
          <span className="text-amber-200 font-medium">Cloud Engineering</span>.
        </motion.p>

        {/* Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="rounded-xl px-6 py-3 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 text-stone-950 font-semibold text-sm tracking-wide hover:brightness-105 transition-all shadow-lg shadow-amber-500/15"
          >
            Explore Systems
          </a>
          <a
            href={cv.href}
            download={cv.fileName}
            className="rounded-xl px-5 py-3 border border-amber-300/30 bg-white/[0.04] backdrop-blur-md text-amber-100 font-semibold text-sm hover:bg-amber-400/15 hover:border-amber-300/50 transition-colors inline-flex items-center gap-2"
          >
            <Download size={15} />
            {cv.label}
          </a>
          <a
            href={links.upwork}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl px-5 py-3 border border-white/15 bg-white/[0.03] backdrop-blur-md text-stone-200 font-semibold text-sm hover:border-amber-300/45 hover:text-amber-200 transition-colors"
          >
            Hire on Upwork
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          className="mt-8 flex items-center justify-center gap-1.5"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="p-2.5 rounded-lg border border-transparent hover:border-amber-400/35 text-stone-400 hover:text-amber-300 hover:bg-amber-500/10 transition-all"
            >
              <s.icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Smooth bottom transition into page surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#f6f1e7] dark:to-[#07080c] z-10"
      />

      {/* Scroll-to-Reveal Cue */}
      <div className="pointer-events-none absolute z-20 bottom-6 inset-x-0 flex justify-center">
        <motion.a
          href="#about"
          aria-label="Scroll to reveal portfolio"
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-amber-300/80 hover:text-amber-200 transition-colors"
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
        >
          <span className="font-mono2 text-[10px] uppercase tracking-[0.28em]">
            Scroll to reveal
          </span>
          <ArrowDown size={15} />
        </motion.a>
      </div>
    </section>
  );
}
