import { motion } from "framer-motion";
import {
  Github,
  Flame,
  ShieldAlert,
  Navigation,
  Cpu,
  Droplets,
  MonitorSmartphone,
  Play,
  Layers,
  Radar,
} from "lucide-react";
import { phoenix } from "@/data/content";
import { PhoenixFlameLogo } from "@/components/PhoenixFlameLogo";
import { PhoenixVideoShowcase } from "@/components/PhoenixVideoShowcase";
import { PhoenixSystemArchitecture } from "@/components/PhoenixSystemArchitecture";
import { PhoenixLidar3D } from "@/components/PhoenixLidar3D";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const highlightIcons = [Flame, ShieldAlert, Navigation, Cpu, Droplets, MonitorSmartphone];

export function Phoenix() {
  return (
    <section id="phoenix" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Ambient fire + gold glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[70rem] h-[34rem] bg-gradient-to-b from-orange-500/15 dark:from-orange-600/15 via-amber-500/10 to-transparent blur-3xl animate-flame-pulse" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto flex flex-col items-center"
        >
          <div className="mb-4 relative flex flex-col items-center">
            <PhoenixFlameLogo size="lg" interactive={true} showParticles={true} />
          </div>

          <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
            02 // Senior Graduation Capstone · KSIU
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Meet <span className="text-gradient">Phoenix</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-700 dark:text-stone-300 font-medium">
            {phoenix.title}
          </p>
          <p className="mt-4 text-stone-600 dark:text-stone-400 leading-relaxed text-sm sm:text-base">
            {phoenix.description}
          </p>

          {/* Action CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#phoenix-lidar"
              className="rounded-lg inline-flex items-center gap-2 px-5 py-2.5 border border-cyan-600/40 dark:border-cyan-400/40 bg-cyan-500/10 text-sm font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              <Radar size={15} /> 3D LiDAR Sim
            </a>
            <a
              href="#phoenix-video"
              className="rounded-lg inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-sm font-semibold text-stone-950 hover:brightness-110 transition-all shadow-lg shadow-orange-500/20"
            >
              <Play size={15} fill="currentColor" /> Watch Mission Demo
            </a>
            <a
              href="#phoenix-architecture"
              className="rounded-lg inline-flex items-center gap-2 px-4 py-2.5 border border-amber-500/35 bg-amber-500/10 text-sm font-medium text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition-colors"
            >
              <Layers size={15} /> System Architecture
            </a>
            <a
              href={phoenix.repo}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg inline-flex items-center gap-2 px-5 py-2.5 border border-stone-300 dark:border-stone-700 text-sm font-medium text-stone-700 dark:text-stone-200 hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-300 transition-colors bg-[#fcf9f2]/75 dark:bg-[#0e1118]/75"
            >
              <Github size={16} /> Repository
            </a>
          </div>
        </motion.div>

        {/* Interactive 3D LiDAR Arena & Target-Lock Radar */}
        <motion.div
          id="phoenix-lidar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <PhoenixLidar3D />
        </motion.div>

        {/* Video Showcase Section */}
        <motion.div
          id="phoenix-video"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          <PhoenixVideoShowcase />
        </motion.div>

        {/* System Architecture & Hardware Anatomy Section */}
        <motion.div
          id="phoenix-architecture"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          <PhoenixSystemArchitecture />
        </motion.div>

        {/* Key System Statistics (3D Tilt Telemetry Tiles) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {phoenix.stats.map((s) => (
            <Tilt3DCard
              key={s.label}
              maxTilt={8}
              reticles={false}
              className="card-dark card-dark-hover rounded-xl px-4 py-5 text-center"
            >
              <div className="flex-1 flex flex-col justify-center">
                <div className="font-pharaoh text-2xl sm:text-3xl font-bold text-gradient">
                  {s.value}
                </div>
                <div className="mt-1.5 font-mono2 text-[10px] uppercase tracking-wider text-stone-600 dark:text-stone-400 leading-snug">
                  {s.label}
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </motion.div>

        {/* 6-Stage Mission Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-16"
        >
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="font-mono2 text-xs uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400 font-semibold">
              // Turnkey Autonomous Sequence
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              6-Stage Mission Architecture
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1.5">
              From overhead AI hazard identification to standoff lock and targeted water cannon discharge.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {phoenix.mission.map((m, i) => (
              <Tilt3DCard
                key={m.step}
                maxTilt={6}
                className="card-dark card-dark-hover rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono2 text-amber-800 dark:text-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/35">
                    STAGE {m.step}
                  </span>
                  <span className="text-[11px] font-mono2 text-stone-400 dark:text-stone-500">
                    0{i + 1} / 06
                  </span>
                </div>
                <div className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
                  {m.title}
                </div>
                <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {m.text}
                </p>
              </Tilt3DCard>
            ))}
          </div>
        </motion.div>

        {/* Key Capabilities Highlights */}
        <div className="mt-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="font-mono2 text-xs uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400 font-semibold">
              // Engineering Highlights
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mt-1">
              Key Capabilities & System Innovations
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {phoenix.highlights.map((h, i) => {
              const Icon = highlightIcons[i % highlightIcons.length];
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                >
                  <Tilt3DCard maxTilt={6} className="card-dark card-dark-hover rounded-xl p-6 h-full">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/30 flex items-center justify-center mb-4">
                      <Icon size={19} className="text-amber-700 dark:text-amber-400" />
                    </div>
                    <h4 className="font-display font-semibold text-base text-stone-900 dark:text-stone-100">
                      {h.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      {h.text}
                    </p>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technical Software & Hardware Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <div className="text-xs font-mono2 text-stone-500 dark:text-stone-400 uppercase tracking-[0.2em] mb-3.5">
            Hardware, Firmware & Neural Frameworks
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {phoenix.stack.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-lg text-xs font-mono2 bg-[#fcf9f2]/85 dark:bg-[#0f131d]/85 border border-amber-500/25 text-stone-700 dark:text-stone-300"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
