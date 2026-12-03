import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PharaonicTelemetryScene } from "@/components/PharaonicTelemetryScene";
import { PharaohModel3D } from "@/components/PharaohModel3D";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#07080c] text-stone-50"
    >
      {/* Interactive 3D WebGL Pharaonic Telemetry Backdrop */}
      <PharaonicTelemetryScene />

      {/* Radial vignette so the real 3D GLB Avatar & monumental name own the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.12)_0%,rgba(7,8,12,0.52)_54%,rgba(7,8,12,0.96)_100%)]"
      />

      {/* Minimalist Centerpiece Stage: Real 3D GLB Pharaonic Bassel + Monumental Name */}
      <div className="relative z-10 mx-auto max-w-5xl w-full px-5 pt-16 pb-16 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-amber-500/25 via-yellow-300/15 to-cyan-400/15 blur-3xl"
          />
          <PharaohModel3D variant="hero" />
        </motion.div>

        {/* Monumental Engraved Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
          className="-mt-3 sm:-mt-4 relative z-20"
        >
          <h1 className="font-pharaoh text-4xl sm:text-6xl md:text-7xl lg:text-[4.75rem] font-bold tracking-[0.14em] uppercase leading-none">
            <span className="bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(212,168,67,0.38)]">
              Bassel Elbahnasy
            </span>
          </h1>

          <div className="mt-3.5 flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-amber-400/70" />
            <span className="font-mono2 text-[11px] sm:text-xs uppercase tracking-[0.32em] text-amber-200/80">
              Computer Engineer
            </span>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-400/70" />
          </div>
        </motion.div>
      </div>

      {/* Scroll-to-Reveal Cue (Dead-Centered) */}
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
