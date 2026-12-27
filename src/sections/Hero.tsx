import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Pause, Play } from "lucide-react";
import {
  PharaonicTelemetryScene,
  type SculptureMode,
} from "@/components/PharaonicTelemetryScene";
import { cv } from "@/data/content";

interface HeroProps {
  onOpenConsole?: () => void;
}

const renderModes: { id: SculptureMode; label: string }[] = [
  { id: "basalt", label: "Basalt" },
  { id: "cad", label: "Wire" },
  { id: "lidar", label: "Cloud" },
];

export function Hero(_props: HeroProps) {
  const [motionPaused, setMotionPaused] = useState(false);
  const [sculptureMode, setSculptureMode] = useState<SculptureMode>("basalt");

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden border-b border-black/10 dark:border-white/10"
    >
      {/* Unobstructed Interactive 3D Stepped Monolith */}
      <PharaonicTelemetryScene paused={motionPaused} mode={sculptureMode} />

      {/* Subtle left-side legibility gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#fafaf9]/92 via-[#fafaf9]/45 to-transparent dark:from-[#09090b]/88 dark:via-[#09090b]/35 to-transparent"
      />

      {/* Clean Editorial Hero Copy Stage */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl w-full px-6 sm:px-8 pt-36 pb-16 my-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md pointer-events-auto"
        >
          <p className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
            Computer Engineer · Giza, Egypt
          </p>

          <h1 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[5.5rem] font-semibold tracking-[-0.04em] leading-[0.95] text-[#09090b] dark:text-[#fafafa]">
            Bassel
            <br />
            Elbahnasy
          </h1>

          <p className="mt-6 max-w-[34ch] text-base sm:text-lg text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
            Autonomous robotics, FPGA post-quantum hardware, and production AI systems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#phoenix"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] text-sm font-medium hover:opacity-85 transition-opacity"
            >
              <span>Explore work</span>
            </a>

            <a
              href={cv.href}
              download={cv.fileName}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/15 dark:border-white/15 bg-[#fafaf9]/60 dark:bg-[#09090b]/50 backdrop-blur-sm text-sm font-medium text-[#09090b] dark:text-[#fafafa] hover:border-[#8a6828] dark:hover:border-[#d4af63] transition-colors"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Whisper-Quiet Bottom Strip */}
      <div className="relative z-10 mx-auto max-w-6xl w-full px-6 sm:px-8 pb-6 flex items-center justify-between gap-4">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono2 text-[11px] text-[#71717a] hover:text-[#09090b] dark:hover:text-[#fafafa] transition-colors"
        >
          <ArrowDown size={13} aria-hidden="true" />
          <span>Scroll</span>
        </a>

        <div className="flex items-center gap-4">
          <div role="group" aria-label="3D monolith style" className="flex items-center gap-3">
            {renderModes.map((m) => {
              const active = sculptureMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSculptureMode(m.id)}
                  className={`font-mono2 text-[11px] transition-colors ${
                    active
                      ? "text-[#8a6828] dark:text-[#d4af63] font-medium"
                      : "text-[#71717a] hover:text-[#09090b] dark:hover:text-[#fafafa]"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMotionPaused((p) => !p)}
            aria-label={motionPaused ? "Resume 3D orbit" : "Pause 3D orbit"}
            className="p-1.5 rounded-md text-[#71717a] hover:text-[#09090b] dark:hover:text-[#fafafa] transition-colors"
          >
            {motionPaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>
    </section>
  );
}
