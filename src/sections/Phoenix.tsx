import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  ArrowUpRight,
  Flame,
  Navigation,
  Droplets,
  MonitorSmartphone,
  Play,
  Camera,
  Trophy,
} from "lucide-react";
import { phoenix } from "@/data/content";
import { PhoenixFlameLogo } from "@/components/PhoenixFlameLogo";

const coreHighlights = [
  {
    icon: Flame,
    title: "AI Fire & Casualty Vision",
    text: "PyTorch flame detection paired with real-time fallen-person recognition.",
  },
  {
    icon: Navigation,
    title: "Autonomous ROS 2 Navigation",
    text: "Nav2, SLAM Toolbox & rf2o laser odometry with a 30 cm thermal standoff.",
  },
  {
    icon: Droplets,
    title: "2-DOF Suppression Turret",
    text: "Precision pan-tilt gimbal driving a 24V pump with safety interlock.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web Command Center HUD",
    text: "Local MQTT telemetry, dual camera feeds, and instant manual override.",
  },
];

const coreStack = [
  "ROS 2",
  "Nav2 & SLAM",
  "PyTorch",
  "OpenCV",
  "MQTT",
  "Raspberry Pi 4",
  "LD06 LiDAR",
  "Gazebo",
];

export function Phoenix() {
  const [mediaTab, setMediaTab] = useState<"video" | "hardware">("video");

  return (
    <section id="phoenix" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[56rem] h-[24rem] bg-gradient-to-b from-orange-500/12 via-amber-500/8 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <PhoenixFlameLogo size="sm" interactive={false} showParticles={false} />
              <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase">
                02 // Graduation Capstone · KSIU
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
              Meet <span className="text-gradient-fire">Phoenix</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
              An autonomous AI fire-detection, casualty assessment, and precision suppression robot
              built with ROS 2, LiDAR SLAM, and a real-time web command center.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/12 border border-amber-500/30 font-mono2 text-[11px] text-amber-800 dark:text-amber-300 font-semibold">
              <Trophy size={13} />
              8th Place · Egypt AI & IoT 2026
            </span>
          </div>
        </motion.div>

        {/* Single Unified Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-10 card-dark rounded-2xl p-5 sm:p-7 border border-amber-500/30"
        >
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            {/* Left: Clean Tabbed Media Frame */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="inline-flex p-1 rounded-lg bg-stone-200/70 dark:bg-stone-900/90 border border-amber-500/20">
                  <button
                    type="button"
                    onClick={() => setMediaTab("video")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono2 text-[11px] uppercase tracking-wider transition-all ${
                      mediaTab === "video"
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-semibold shadow-sm"
                        : "text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300"
                    }`}
                  >
                    <Play size={12} fill={mediaTab === "video" ? "currentColor" : "none"} />
                    Mission Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab("hardware")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono2 text-[11px] uppercase tracking-wider transition-all ${
                      mediaTab === "hardware"
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-semibold shadow-sm"
                        : "text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300"
                    }`}
                  >
                    <Camera size={12} />
                    Physical Robot
                  </button>
                </div>

                <span className="font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-400 hidden sm:inline">
                  {mediaTab === "video" ? "Gazebo & Command HUD" : "Hardware Prototype"}
                </span>
              </div>

              <div className="rounded-xl overflow-hidden bg-stone-950 border border-amber-500/20 aspect-video shadow-lg">
                {mediaTab === "video" ? (
                  <video
                    src={phoenix.videoSrc || "/Phoenix_Demo.mp4"}
                    poster={phoenix.videoPoster || "/Phoenix_Overview.png"}
                    playsInline
                    controls
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src="/phoenix_robot_physical.png"
                    alt="Phoenix physical autonomous firefighting robot"
                    className="w-full h-full object-contain bg-stone-950"
                  />
                )}
              </div>
            </div>

            {/* Right: 4 Key Points + Core Stack + GitHub CTA */}
            <div className="flex flex-col justify-between h-full">
              <div className="space-y-4">
                {coreHighlights.map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon size={17} className="text-amber-700 dark:text-amber-400" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-sm sm:text-base text-stone-900 dark:text-stone-100 leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Core Stack */}
              <div className="mt-6 pt-5 border-t border-amber-500/15 flex flex-wrap gap-1.5">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono2 bg-stone-200/70 dark:bg-stone-900/90 border border-amber-500/20 text-stone-700 dark:text-stone-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Primary GitHub Button for Full Technical Details */}
              <div className="mt-6">
                <a
                  href={phoenix.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full rounded-xl inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-stone-950 font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-lg shadow-amber-500/20"
                >
                  <Github size={17} />
                  <span>Full Architecture & Source on GitHub</span>
                  <ArrowUpRight size={16} />
                </a>
                <p className="mt-2 text-center font-mono2 text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  System diagrams, ROS 2 packages, firmware & full documentation
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
