import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  reticles?: boolean;
  asLink?: {
    href: string;
    target?: string;
    rel?: string;
  };
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 8,
  glare = true,
  reticles = true,
  asLink,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseEnter = () => setHovered(true);
  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const innerContent = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative will-change-transform ${className}`}
    >
      {/* Subtle Neo-Pharaonic corner reticles */}
      {reticles && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-amber-600/45 dark:border-amber-400/45 transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5 group-hover:border-amber-500"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-amber-600/45 dark:border-amber-400/45 transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5 group-hover:border-amber-500"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-amber-600/45 dark:border-amber-400/45 transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5 group-hover:border-amber-500"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-amber-600/45 dark:border-amber-400/45 transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5 group-hover:border-amber-500"
          />
        </>
      )}

      {/* Cursor-tracking gold specular sheen */}
      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          <motion.div
            className="absolute -inset-px"
            style={{
              background:
                "radial-gradient(280px circle at var(--gx) var(--gy), rgba(212, 168, 67, 0.16), transparent 65%)",
              ["--gx" as string]: glareX,
              ["--gy" as string]: glareY,
            }}
          />
        </motion.div>
      )}

      <div style={{ transform: "translateZ(12px)" }} className="relative h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );

  if (asLink) {
    return (
      <a
        href={asLink.href}
        target={asLink.target}
        rel={asLink.rel}
        className="block h-full [perspective:1100px] group"
      >
        {innerContent}
      </a>
    );
  }

  return <div className="h-full [perspective:1100px] group">{innerContent}</div>;
}
