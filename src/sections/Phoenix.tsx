import { useState } from "react";
import { Github, ArrowUpRight, Play, Network } from "lucide-react";
import { phoenix } from "@/data/content";
import { PhoenixFlameLogo } from "@/components/PhoenixFlameLogo";
import { PhoenixSystemArchitecture } from "@/components/PhoenixSystemArchitecture";

type MediaTab = "video" | "architecture";

const subsystems = [
  {
    title: "Fire and casualty vision",
    text: "PyTorch flame detection paired with real-time fallen-person recognition.",
  },
  {
    title: "Autonomous ROS 2 navigation",
    text: "Nav2, SLAM Toolbox, and rf2o laser odometry holding a 30 cm thermal standoff.",
  },
  {
    title: "2-DOF suppression turret",
    text: "Pan-tilt gimbal driving a 24V pump with a hardware safety interlock.",
  },
  {
    title: "Web command center",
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

const tabs: { id: MediaTab; label: string; icon: typeof Play }[] = [
  { id: "video", label: "Mission demo", icon: Play },
  { id: "architecture", label: "System architecture", icon: Network },
];

export function Phoenix() {
  const [mediaTab, setMediaTab] = useState<MediaTab>("video");

  return (
    <section
      id="phoenix"
      style={{ colorScheme: "dark" }}
      className="relative py-24 sm:py-32 bg-[#0d1016] text-[#efece6] border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <PhoenixFlameLogo size="sm" interactive={false} showParticles={false} />
              <p className="font-mono2 text-xs text-[#e06b3b]">
                Flagship capstone — 8th Place, Egypt AI &amp; IoT Challenge 2026
              </p>
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#efece6]">
              Phoenix
            </h2>
            <p className="mt-4 max-w-[58ch] text-base text-[#b5bac4] leading-relaxed">
              An autonomous fire-detection, casualty assessment, and precision suppression robot
              built with ROS 2, LiDAR SLAM, and a real-time web command center.
            </p>
          </div>

          <a
            href={phoenix.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-white/15 bg-white/[0.04] text-sm font-medium text-[#efece6] hover:border-[#e06b3b] hover:text-white transition-colors shrink-0 self-start lg:self-end"
          >
            <Github size={16} aria-hidden="true" />
            <span>View source on GitHub</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Clean 2-tab showcase switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Phoenix showcase view"
            className="inline-flex rounded border border-white/15 p-1 bg-[#141821] gap-1"
          >
            {tabs.map((tab) => {
              const active = mediaTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMediaTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#e06b3b] text-[#0b0d11] font-semibold"
                      : "text-[#9aa1ae] hover:text-[#efece6]"
                  }`}
                >
                  <tab.icon size={13} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono2 text-xs text-[#8e95a2] hidden md:inline">
            {mediaTab === "video"
              ? "Gazebo simulation, physical build & command HUD"
              : "Distributed 3-node ROS 2 & MQTT topology"}
          </span>
        </div>

        {mediaTab === "architecture" ? (
          <div className="mt-6">
            <PhoenixSystemArchitecture />
          </div>
        ) : (
          <div className="mt-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="rounded overflow-hidden bg-[#07090d] border border-white/15 aspect-video">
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

            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="divide-y divide-white/10 border-t border-white/10">
                {subsystems.map((item) => (
                  <div key={item.title} className="py-4">
                    <h3 className="font-display text-sm sm:text-base font-semibold text-[#efece6]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#9aa1ae] leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs font-medium text-[#8e95a2] mb-2.5">
                  Hardware and software stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {coreStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded text-xs font-mono2 bg-white/[0.05] border border-white/10 text-[#d4d8e0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
