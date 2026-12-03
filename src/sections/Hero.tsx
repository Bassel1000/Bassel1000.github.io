import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, GraduationCap, Compass } from "lucide-react";
import { links, cv } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";
import { PharaonicTelemetryScene } from "@/components/PharaonicTelemetryScene";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import heroImg from "@/assets/hero.webp";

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
      className="relative min-h-screen flex items-center overflow-hidden bg-grid"
    >
      {/* Real-Time Interactive 3D WebGL Pharaonic Telemetry Core */}
      <PharaonicTelemetryScene />

      {/* Subtle atmospheric depth vignette so text stays crisp over 3D */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f6f1e7]/55 via-transparent to-[#f6f1e7] dark:from-[#07080c]/60 dark:via-transparent dark:to-[#07080c]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#f6f1e7]/90 via-[#f6f1e7]/55 to-transparent dark:from-[#07080c]/90 dark:via-[#07080c]/55 dark:to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-28 pb-20 grid lg:grid-cols-[1.18fr_0.82fr] gap-12 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          {/* Telemetry Status Strip */}
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 chamfer-sm border border-amber-600/35 dark:border-amber-400/35 bg-[#fcf9f2]/85 dark:bg-[#0d1018]/80 backdrop-blur-md text-xs font-mono2 tracking-wider mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-amber-800 dark:text-amber-300 font-semibold uppercase">
              SYS ONLINE · AVAILABLE FOR WORK
            </span>
            <span className="hidden sm:inline text-stone-400 dark:text-stone-600">|</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-stone-600 dark:text-cyan-300/85">
              <Compass size={12} /> 30.0131° N, 31.2089° E
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-stone-900 dark:text-stone-50 leading-[1.02]">
            Bassel
            <br />
            <span className="text-gradient">Elbahnasy</span>
          </h1>

          <p className="mt-5 font-mono2 text-xs sm:text-sm uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400 font-semibold">
            Computer Engineer // Data Science · Robotics · Cybersecurity
          </p>

          <p className="mt-4 max-w-xl text-stone-700 dark:text-stone-300 leading-relaxed text-base">
            Computer Engineering student at King Salman International University, Class of 2026.
            I architect systems that turn raw signals into autonomous action — from FPGA post-quantum
            accelerators and Azure ML pipelines to{" "}
            <a
              href="#phoenix"
              className="text-amber-700 dark:text-amber-300 hover:text-orange-600 dark:hover:text-amber-200 underline decoration-amber-500/50 underline-offset-4 transition-colors font-semibold"
            >
              Phoenix
            </a>
            , an autonomous fire-fighting robot.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="chamfer-sm px-6 py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-stone-950 font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-lg shadow-amber-500/25"
            >
              Explore Systems
            </a>
            <a
              href={cv.href}
              download={cv.fileName}
              className="chamfer-sm px-5 py-3 border border-amber-600/45 dark:border-amber-400/40 text-amber-800 dark:text-amber-200 font-semibold text-sm hover:bg-amber-500/10 transition-colors bg-[#fcf9f2]/75 dark:bg-[#0e1119]/75 backdrop-blur-md inline-flex items-center gap-2"
            >
              <Download size={15} />
              {cv.label}
            </a>
            <a
              href={links.upwork}
              target="_blank"
              rel="noreferrer"
              className="chamfer-sm px-5 py-3 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-semibold text-sm hover:border-amber-500/60 hover:text-amber-700 dark:hover:text-amber-300 transition-colors bg-[#fcf9f2]/70 dark:bg-[#0e1119]/70 backdrop-blur-md"
            >
              Hire on Upwork
            </a>
          </div>

          {/* Social Rail */}
          <div className="mt-6 flex items-center gap-1.5">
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

          {/* Telemetry Metrics Strip */}
          <div className="mt-10 pt-6 border-t border-amber-600/20 dark:border-amber-400/15 grid grid-cols-2 sm:grid-cols-4 gap-5">
            {[
              { v: "3.513", l: "GPA / 4.0" },
              { v: "25+", l: "Certifications" },
              { v: "18+", l: "Public Systems" },
              { v: "3+ Yrs", l: "AI Data Work" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-pharaoh text-2xl font-bold text-stone-900 dark:text-amber-100">
                  {s.v}
                </div>
                <div className="font-mono2 text-[10px] text-stone-500 dark:text-stone-400 mt-0.5 tracking-widest uppercase">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3D Tilt Telemetry Cartouche Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <Tilt3DCard maxTilt={9} className="rounded-2xl">
            <div className="relative p-2.5 card-dark rounded-2xl border border-amber-500/35 shadow-2xl">
              {/* Top telemetry header */}
              <div className="flex items-center justify-between px-2 pb-2 font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-amber-300/75">
                <span>ID // BASSEL-01</span>
                <span className="flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                  GIZA · EGYPT
                </span>
              </div>

              {/* Portrait Frame */}
              <div className="relative rounded-xl overflow-hidden border border-amber-500/25">
                <img
                  src={heroImg}
                  alt="Bassel Elbahnasy"
                  className="w-full h-[470px] object-cover object-top"
                />
                {/* Subtle animated telemetry scanline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-amber-400/15 to-transparent animate-scanline"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080c]/85 via-transparent to-transparent" />

                {/* Floating HUD footer card */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#fcf9f2]/90 dark:bg-[#090c14]/88 backdrop-blur-md border border-amber-500/35 rounded-xl px-4 py-3 flex items-center justify-between shadow-lg">
                  <div>
                    <div className="text-xs font-mono2 uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      King Salman International Univ.
                    </div>
                    <div className="text-sm font-display font-semibold text-stone-900 dark:text-stone-100">
                      B.Sc. Computer Engineering · 2026
                    </div>
                  </div>
                  <GraduationCap size={21} className="text-amber-600 dark:text-amber-400 shrink-0" />
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="relative z-10 absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-stone-500 dark:text-amber-400/70 hover:text-amber-600 dark:hover:text-amber-300 transition-colors"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
      >
        <span className="font-mono2 text-[9px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
