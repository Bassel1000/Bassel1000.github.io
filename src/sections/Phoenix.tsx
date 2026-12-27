import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Github,
  ArrowUpRight,
  Play,
  Network,
  Radar,
  Flame,
  Terminal,
} from "lucide-react";
import { phoenix } from "@/data/content";
import { PhoenixFlameLogo } from "@/components/PhoenixFlameLogo";
import { PhoenixSystemArchitecture } from "@/components/PhoenixSystemArchitecture";
import { PhoenixLidar3D } from "@/components/PhoenixLidar3D";

type ConsoleTab = "lidar" | "video" | "architecture";

interface PhoenixProps {
  onBack?: () => void;
  onOpenConsole?: () => void;
}

const tabs: { id: ConsoleTab; label: string; hint: string; icon: typeof Play }[] = [
  {
    id: "lidar",
    label: "Live 3D LiDAR",
    hint: "Interactive Three.js Datacenter Digital Twin, 360° LD06 raycast & water suppression",
    icon: Radar,
  },
  {
    id: "video",
    label: "Mission Demo",
    hint: "Gazebo simulation, physical rover & command HUD",
    icon: Play,
  },
  {
    id: "architecture",
    label: "System Topology",
    hint: "Distributed 3-node ROS 2 & local MQTT broker",
    icon: Network,
  },
];

export function Phoenix({ onBack, onOpenConsole }: PhoenixProps) {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("lidar");
  const [activeStep, setActiveStep] = useState<number>(0);

  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <div
      id="phoenix"
      style={{ colorScheme: "dark" }}
      className="relative min-h-screen bg-[#06080c] text-[#f1efe9] overflow-x-clip"
    >
      {/* Ambient Thermal & Cyan Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 right-1/4 w-[560px] h-[560px] rounded-full bg-[#f05a28]/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 w-[440px] h-[440px] rounded-full bg-[#22d3ee]/[0.045] blur-[120px]"
      />

      {/* Dedicated Phoenix Tab Top Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06080c]/85 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.04] text-xs font-medium text-[#f1efe9] hover:border-[#f05a28] hover:bg-[#f05a28]/15 transition-colors"
              >
                <ArrowLeft
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                <span>Back to Portfolio</span>
              </button>
            )}

            <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#f05a28] animate-pulse" />
              <span className="font-mono2 text-xs text-[#f1efe9] font-medium">
                PHOENIX // MISSION CONTROL
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenConsole && (
              <button
                type="button"
                onClick={onOpenConsole}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/12 bg-white/[0.04] font-mono2 text-[11px] text-[#cbd2de] hover:border-[#22d3ee] hover:text-white transition-colors"
              >
                <Terminal size={12} className="text-[#22d3ee]" aria-hidden="true" />
                <span>Console</span>
              </button>
            )}

            <a
              href={phoenix.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f05a28] text-[#07090d] text-xs font-semibold hover:bg-[#f57245] transition-colors"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16 pb-20">
        {/* Hero Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full border border-[#f05a28]/35 bg-[#f05a28]/10">
              <PhoenixFlameLogo size="sm" interactive={false} showParticles={false} />
              <span className="font-mono2 text-[11px] text-[#f4845f]">
                Flagship Capstone · 8th Place, Egypt AI &amp; IoT Challenge 2026
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-[#f1efe9]">
              Phoenix Mission Control
            </h1>

            <p className="mt-4 max-w-[60ch] text-base text-[#a8b0bf] leading-relaxed">
              An autonomous fire-detection, casualty assessment, and precision suppression robot
              running ROS 2, slip-compensated LiDAR SLAM, and a zero-latency MQTT web HUD.
            </p>
          </div>

          <a
            href={phoenix.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.04] text-sm font-medium text-[#f1efe9] hover:border-[#f05a28] hover:bg-[#f05a28]/10 transition-colors shrink-0 self-start lg:self-end"
          >
            <Github size={16} aria-hidden="true" />
            <span>Inspect ROS 2 Repository</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>

        {/* Telemetry Stat Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
        >
          {phoenix.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-white/10 bg-[#0c1018]/90 px-3.5 py-3"
            >
              <p className="font-display text-lg sm:text-xl font-bold text-[#f1efe9]">
                {s.value}
              </p>
              <p className="mt-0.5 font-mono2 text-[10px] text-[#8d96a8] leading-snug">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* 3-Tab Mission Console Switcher */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Phoenix mission console view"
            className="inline-flex flex-wrap rounded-xl border border-white/12 p-1 bg-[#0c1018] gap-1"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                    active ? "text-[#07090d] font-semibold" : "text-[#949dae] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="phoenix-console-tab"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#f05a28]"
                    />
                  )}
                  <tab.icon size={14} className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono2 text-[11px] text-[#7c8596]">{currentTab.hint}</span>
        </div>

        {/* Console Stage */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mt-5"
        >
          {activeTab === "lidar" && <PhoenixLidar3D />}

          {activeTab === "architecture" && (
            <div className="rounded-xl border border-white/12 bg-[#0a0d14] p-2 sm:p-4">
              <PhoenixSystemArchitecture />
            </div>
          )}

          {activeTab === "video" && (
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <div className="rounded-xl overflow-hidden bg-[#040609] border border-white/12 flex-1 flex flex-col">
                  <div className="px-4 py-2.5 border-b border-white/10 bg-[#0c1018] flex items-center justify-between font-mono2 text-[11px]">
                    <span className="inline-flex items-center gap-2 text-[#f4845f]">
                      <Flame size={13} aria-hidden="true" />
                      <span>PHOENIX_MISSION_FEED.MP4</span>
                    </span>
                    <span className="text-[#7c8596]">ROS 2 · GAZEBO + HARDWARE</span>
                  </div>
                  <div className="aspect-video bg-black">
                    <video
                      src={phoenix.videoSrc || "/Phoenix_Demo.mp4"}
                      poster={phoenix.videoPoster || "/Phoenix_Overview.png"}
                      playsInline
                      controls
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-white/12 bg-[#0c1018]/90 p-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono2 text-[11px] text-[#7c8596]">
                    <span>CORE SUBSYSTEMS</span>
                    <button
                      type="button"
                      onClick={() => setActiveTab("lidar")}
                      className="text-[#22d3ee] hover:underline"
                    >
                      Open 3D LiDAR Sim →
                    </button>
                  </div>

                  <div className="divide-y divide-white/10 border-t border-white/10">
                    {phoenix.highlights.slice(0, 4).map((item) => (
                      <div key={item.title} className="py-3">
                        <h3 className="font-display text-sm font-semibold text-[#f1efe9]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#949dae] leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {phoenix.stack.slice(0, 10).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded font-mono2 text-[10px] bg-white/[0.05] border border-white/10 text-[#cbd2de]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Interactive 6-Step Autonomous Mission Sequence */}
        <div className="mt-10 rounded-xl border border-white/12 bg-[#0c1018]/90 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[#f1efe9]">
                Autonomous Mission Sequence
              </h2>
              <p className="text-xs text-[#8d96a8]">
                Select any phase to inspect how Phoenix transitions from ignition detection to suppression.
              </p>
            </div>
            <span className="font-mono2 text-xs text-[#f05a28]">
              PHASE {phoenix.mission[activeStep].step} / 06
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {phoenix.mission.map((m, idx) => {
              const selected = idx === activeStep;
              return (
                <button
                  key={m.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left rounded-lg p-3 border transition-all ${
                    selected
                      ? "bg-[#f05a28]/15 border-[#f05a28] text-[#f1efe9]"
                      : "bg-white/[0.02] border-white/10 text-[#949dae] hover:border-white/25 hover:text-[#f1efe9]"
                  }`}
                >
                  <span
                    className={`font-mono2 text-[11px] font-semibold ${
                      selected ? "text-[#f05a28]" : "text-[#6d7789]"
                    }`}
                  >
                    {m.step}
                  </span>
                  <p className="mt-1 font-display text-xs font-semibold leading-snug">
                    {m.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-[#d4dae4] leading-relaxed max-w-[75ch]">
              <strong className="font-display text-[#f1efe9] mr-2">
                {phoenix.mission[activeStep].step} · {phoenix.mission[activeStep].title}:
              </strong>
              {phoenix.mission[activeStep].text}
            </p>
            <button
              type="button"
              onClick={() => setActiveStep((s) => (s + 1) % phoenix.mission.length)}
              className="px-3 py-1.5 rounded-md border border-white/15 bg-white/[0.04] font-mono2 text-[11px] text-[#f1efe9] hover:border-[#f05a28] transition-colors shrink-0 self-start sm:self-center"
            >
              Next phase →
            </button>
          </div>
        </div>

        {/* Bottom Return Bar */}
        {onBack && (
          <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 bg-white/[0.04] text-sm font-medium text-[#f1efe9] hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Return to Main Portfolio</span>
            </button>
            <span className="font-mono2 text-xs text-[#6d7789]">
              PHOENIX ROBOT · KSIU CAPSTONE
            </span>
          </div>
        )}
      </main>
    </div>
  );
}
