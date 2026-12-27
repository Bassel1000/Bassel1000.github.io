import { motion } from "framer-motion";
import { PhoenixFlameLogo } from "@/components/PhoenixFlameLogo";

interface PhoenixPortalProps {
  onLaunch: () => void;
}

export function PhoenixPortal({ onLaunch }: PhoenixPortalProps) {
  return (
    <section
      id="phoenix"
      style={{ colorScheme: "dark" }}
      className="relative py-28 sm:py-36 bg-[#06080c] text-[#f1efe9] border-b border-white/10 overflow-hidden"
    >
      {/* Ambient Thermal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[560px] h-[560px] rounded-full bg-[#f05a28]/[0.08] blur-[130px]" />
      </div>

      {/* Concentric Telemetry Target Rings Centered Behind Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#f05a28]/15" />
        <div className="absolute w-[480px] h-[480px] sm:w-[600px] sm:h-[600px] rounded-full border border-dashed border-white/[0.07]" />
        <div className="absolute w-[640px] h-[640px] sm:w-[780px] sm:h-[780px] rounded-full border border-white/[0.04]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 flex flex-col items-center text-center">
        {/* Monumental Centered Interactive Phoenix Logo Button */}
        <motion.button
          type="button"
          onClick={onLaunch}
          aria-label="Open Phoenix Mission Control"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="group relative mb-5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f05a28] focus-visible:ring-offset-4 focus-visible:ring-offset-[#06080c] cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full border border-[#f05a28]/0 group-hover:border-[#f05a28]/50 group-hover:scale-105 transition-all duration-500"
          />
          <PhoenixFlameLogo size="xl" interactive={true} showParticles={true} />
        </motion.button>

        {/* Clean Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex flex-col items-center"
        >
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-[#f1efe9]">
            Phoenix
          </h2>
          <p className="mt-3 max-w-[46ch] text-sm sm:text-base text-[#a8b0bf] leading-relaxed">
            Autonomous fire-detection, casualty assessment, and precision suppression robot
            running ROS 2, 360° LiDAR SLAM, and a 2-DOF turret.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
