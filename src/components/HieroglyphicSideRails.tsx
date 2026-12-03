import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const sectionWaypoints = [
  { id: "top", code: "00", label: "Origin", glyph: "𓇳" },
  { id: "about", code: "01", label: "About", glyph: "𓋹" },
  { id: "phoenix", code: "02", label: "Phoenix", glyph: "𓆣" },
  { id: "projects", code: "03", label: "Projects", glyph: "𓁹" },
  { id: "experience", code: "04", label: "Career", glyph: "𓊽" },
  { id: "credentials", code: "05", label: "Credentials", glyph: "𓏛" },
  { id: "contact", code: "06", label: "Contact", glyph: "𓆃" },
];

const rightHieroglyphs = ["𓇳", "𓆃", "𓊹", "𓋹", "𓌃", "𓏏", "𓁹", "𓊖"];

export function HieroglyphicSideRails() {
  const [activeId, setActiveId] = useState("top");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const yRight = useTransform(smoothProgress, [0, 1], ["-12%", "16%"]);

  useEffect(() => {
    const elements = sectionWaypoints
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section telemetry navigation"
      className="hidden xl:block pointer-events-none fixed inset-y-0 inset-x-0 z-30 select-none"
    >
      {/* LEFT RAIL: Scroll-Synced Interactive Cartouche Waypoints */}
      <div className="absolute left-3 2xl:left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 pointer-events-auto">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-amber-600/40 dark:to-amber-400/40" />

        <nav className="flex flex-col items-center gap-2 py-2.5 px-1.5 rounded-full border border-amber-600/20 dark:border-amber-400/20 bg-[#fcf9f2]/75 dark:bg-[#0a0c12]/75 backdrop-blur-md shadow-lg">
          {sectionWaypoints.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={`Jump to ${item.label}`}
                className="group relative flex items-center justify-center w-8 h-8 rounded-full transition-all"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-cartouche-ring"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-amber-500/20 border border-amber-500/70 dark:border-amber-400/70 shadow-[0_0_12px_rgba(212,168,67,0.45)]"
                  />
                )}
                <span
                  style={{
                    fontFamily: "'Segoe UI Historic', 'Noto Sans Egyptian Hieroglyphs', serif",
                  }}
                  className={`relative text-base transition-all duration-200 ${
                    isActive
                      ? "text-amber-700 dark:text-amber-300 scale-110"
                      : "text-amber-700/40 dark:text-amber-400/35 group-hover:text-amber-700 dark:group-hover:text-amber-300 group-hover:scale-110"
                  }`}
                >
                  {item.glyph}
                </span>

                {/* Hover telemetry tooltip */}
                <span className="pointer-events-none absolute left-11 px-2.5 py-1 rounded-md border border-amber-500/30 bg-[#fcf9f2]/95 dark:bg-[#0b0e16]/95 text-[10px] font-mono2 uppercase tracking-widest text-stone-800 dark:text-amber-200 whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-md">
                  <span className="text-amber-600 dark:text-amber-400 mr-1.5">{item.code}</span>
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="w-px h-10 bg-gradient-to-t from-transparent to-amber-600/40 dark:to-amber-400/40" />
      </div>

      {/* RIGHT RAIL: Parallax Hieroglyphs + Scroll Progress Bar + Giza Coords */}
      <div className="absolute right-3 2xl:right-6 top-0 bottom-0 w-10 flex flex-col items-center justify-center">
        {/* Live vertical scroll progress bar */}
        <div className="absolute top-24 bottom-24 right-1/2 translate-x-1/2 w-[2px] bg-amber-600/10 dark:bg-amber-400/10 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleY: smoothProgress, transformOrigin: "top" }}
            className="w-full h-full bg-gradient-to-b from-amber-500 via-orange-500 to-cyan-400"
          />
        </div>

        <motion.div
          style={{ y: yRight }}
          className="relative flex flex-col items-center gap-9 py-20"
        >
          {rightHieroglyphs.map((char, idx) => (
            <span
              key={`right-${idx}-${char}`}
              style={{
                fontFamily: "'Segoe UI Historic', 'Noto Sans Egyptian Hieroglyphs', serif",
              }}
              className="text-xl 2xl:text-2xl text-amber-700/20 dark:text-amber-400/20"
            >
              {char}
            </span>
          ))}
        </motion.div>

        <div
          className="absolute bottom-6 font-mono2 text-[9px] tracking-[0.22em] text-stone-500/70 dark:text-amber-400/45 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          30.0131°N · 31.2089°E
        </div>
      </div>
    </aside>
  );
}
