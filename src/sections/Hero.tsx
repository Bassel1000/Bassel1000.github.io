import { useState } from "react";
import { Download, Github, Linkedin, Mail, Move, Pause, Play } from "lucide-react";
import {
  PharaonicTelemetryScene,
  type SculptureMode,
} from "@/components/PharaonicTelemetryScene";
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

const renderModes: { id: SculptureMode; label: string }[] = [
  { id: "basalt", label: "Basalt" },
  { id: "cad", label: "CAD" },
  { id: "lidar", label: "LiDAR" },
];

export function Hero() {
  const [motionPaused, setMotionPaused] = useState(false);
  const [sculptureMode, setSculptureMode] = useState<SculptureMode>("basalt");

  return (
    <section
      id="top"
      className="relative min-h-[94svh] flex flex-col justify-between overflow-hidden border-b border-black/10 dark:border-white/10"
    >
      {/* Interactive drag-to-orbit Three.js stepped monolith */}
      <PharaonicTelemetryScene paused={motionPaused} mode={sculptureMode} />

      {/* Mobile-only subtle legibility gradient; desktop stays completely clear so the 3D sculpture shines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f2f2ee]/88 via-[#f2f2ee]/55 to-transparent dark:from-[#0b0d11]/88 dark:via-[#0b0d11]/55 dark:to-transparent lg:hidden"
      />

      {/* Main Hero Copy Stage */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-32 sm:pt-36 pb-12 my-auto">
        <div className="max-w-xl pointer-events-auto">
          <p className="font-mono2 text-xs text-[#1b3b6f] dark:text-[#c9a04f]">
            Computer Engineer — Giza, Egypt
          </p>

          <h1 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-[0.95] text-[#141517] dark:text-[#efece6]">
            Bassel
            <br />
            Elbahnasy
          </h1>

          <p className="mt-6 max-w-[46ch] text-base sm:text-lg text-[#3f4248] dark:text-[#b5bac4] leading-relaxed">
            I design autonomous robotics, FPGA post-quantum hardware, and production data systems.
            Creator of Phoenix, an autonomous fire-detection and suppression robot running ROS 2
            on embedded Linux.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] text-sm font-medium hover:bg-[#1b3b6f] dark:hover:bg-[#c9a04f] transition-colors"
            >
              View selected work
            </a>
            <a
              href={cv.href}
              download={cv.fileName}
              className="px-5 py-2.5 rounded border border-black/15 dark:border-white/15 bg-[#f2f2ee]/80 dark:bg-[#0b0d11]/80 backdrop-blur-sm text-[#141517] dark:text-[#efece6] text-sm font-medium hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors inline-flex items-center gap-2"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap items-center gap-1" aria-label="Profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={s.label}
                  className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded text-[#5a5d64] dark:text-[#8e95a2] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
                >
                  <s.icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Interactive 3D Viewport Control Strip */}
      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 pb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="3D monolith render mode"
            className="inline-flex rounded border border-black/15 dark:border-white/15 bg-[#f2f2ee]/85 dark:bg-[#0b0d11]/85 backdrop-blur-md p-0.5"
          >
            {renderModes.map((m) => {
              const active = sculptureMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSculptureMode(m.id)}
                  className={`px-3 py-1 rounded-sm text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11]"
                      : "text-[#5a5d64] dark:text-[#8e95a2] hover:text-[#141517] dark:hover:text-[#efece6]"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#5a5d64] dark:text-[#8e95a2]">
            <Move size={13} aria-hidden="true" />
            <span>Drag sculpture to orbit</span>
          </span>
        </div>

        {/* WCAG 2.2.2 Pause / Resume control */}
        <button
          type="button"
          onClick={() => setMotionPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-black/15 dark:border-white/15 bg-[#f2f2ee]/85 dark:bg-[#0b0d11]/85 backdrop-blur-md text-xs text-[#5a5d64] dark:text-[#8e95a2] hover:text-[#141517] dark:hover:text-[#efece6] transition-colors"
        >
          {motionPaused ? (
            <>
              <Play size={12} aria-hidden="true" />
              <span>Resume motion</span>
            </>
          ) : (
            <>
              <Pause size={12} aria-hidden="true" />
              <span>Pause motion</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
