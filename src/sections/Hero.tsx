import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PharaonicTelemetryScene } from "@/components/PharaonicTelemetryScene";

export function Hero() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const shiftX = useTransform(smoothX, [0, 1], [-14, 14]);
  const shiftY = useTransform(smoothY, [0, 1], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#07080c] text-stone-50"
    >
      {/* Interactive 3D WebGL Pharaonic Telemetry Backdrop */}
      <PharaonicTelemetryScene />

      {/* Radial vignette so the 3D Pharaonic Avatar & monumental name own the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.12)_0%,rgba(7,8,12,0.55)_52%,rgba(7,8,12,0.96)_100%)]"
      />

      {/* Minimalist Centerpiece Stage: 3D Pharaonic Bassel + Monumental Name */}
      <div className="relative z-10 mx-auto max-w-5xl w-full px-5 pt-20 pb-16 flex flex-col items-center text-center">
        {/* Floating 3D Pharaonic Character Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative [perspective:1200px]"
        >
          {/* Warm Golden Aura Behind Avatar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-amber-500/35 via-yellow-300/20 to-orange-500/30 blur-3xl animate-pulse"
          />

          <motion.div
            style={{
              rotateX,
              rotateY,
              x: shiftX,
              y: shiftY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-[270px] sm:w-[320px] md:w-[355px] aspect-[3/4] flex items-center justify-center"
          >
            <img
              src="/bassel-pharaoh-3d.webp"
              alt="Bassel Elbahnasy — 3D Pharaonic Portrait"
              className="w-full h-full object-contain select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
              style={{
                maskImage:
                  "radial-gradient(ellipse 74% 78% at 50% 46%, black 58%, transparent 98%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 74% 78% at 50% 46%, black 58%, transparent 98%)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Monumental Engraved Name */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
          className="-mt-6 sm:-mt-8 relative z-20"
        >
          <h1 className="font-pharaoh text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold tracking-[0.14em] uppercase leading-none">
            <span className="bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(212,168,67,0.38)]">
              Bassel Elbahnasy
            </span>
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-amber-400/70" />
            <span className="font-mono2 text-[11px] sm:text-xs uppercase tracking-[0.32em] text-amber-200/80">
              Computer Engineer
            </span>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-400/70" />
          </div>
        </motion.div>
      </div>

      {/* Scroll-to-Reveal Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to reveal portfolio"
        className="relative z-20 absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-amber-300/75 hover:text-amber-200 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
      >
        <span className="font-mono2 text-[10px] uppercase tracking-[0.28em]">
          Scroll to reveal
        </span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
