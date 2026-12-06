import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { links, cv } from "@/data/content";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { id: "about", code: "01", label: "About", href: "#about" },
  { id: "phoenix", code: "02", label: "Phoenix", href: "#phoenix" },
  { id: "projects", code: "03", label: "Projects", href: "#projects" },
  { id: "experience", code: "04", label: "Experience", href: "#experience" },
  { id: "credentials", code: "05", label: "Museum", href: "#credentials" },
  { id: "contact", code: "06", label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Over the dark Hero (before scrolling), keep text crisp light even in Light Mode
  const onHero = !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f6f1e7]/88 dark:bg-[#07080c]/85 backdrop-blur-xl border-b border-stone-900/10 dark:border-white/[0.08] shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Top-Left Brand Monogram */}
        <a
          href="#top"
          onMouseEnter={() => setIsLogoHovered(true)}
          onMouseLeave={() => setIsLogoHovered(false)}
          className="flex items-center gap-3 group select-none py-1"
        >
          <div className="relative w-9 h-9 flex items-center justify-center">
            <motion.div
              animate={{
                scale: isLogoHovered ? [1.08, 1.2, 1.08] : [1, 1.05, 1],
                opacity: isLogoHovered ? [0.65, 0.9, 0.65] : [0.22, 0.38, 0.22],
              }}
              transition={{
                repeat: Infinity,
                duration: isLogoHovered ? 1.8 : 4,
                ease: "easeInOut",
              }}
              className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-amber-500 via-yellow-200 to-amber-600 blur-sm pointer-events-none"
            />
            <div
              className={`relative w-full h-full rounded-xl border flex items-center justify-center overflow-hidden transition-colors ${
                onHero
                  ? "bg-[#0e1118]/90 border-amber-400/45"
                  : "bg-[#fcf9f2] dark:bg-[#0e1118] border-amber-600/40 dark:border-amber-400/45"
              }`}
            >
              <span
                className={`font-pharaoh font-bold text-sm tracking-tight bg-clip-text text-transparent ${
                  onHero
                    ? "bg-gradient-to-br from-amber-100 via-amber-300 to-amber-500"
                    : "bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800 dark:from-amber-100 dark:via-amber-300 dark:to-amber-500"
                }`}
              >
                BE
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <span
              className={`font-display text-[15px] font-bold tracking-tight transition-colors leading-tight ${
                onHero
                  ? "text-stone-100 group-hover:text-amber-300"
                  : "text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-300"
              }`}
            >
              Bassel Elbahnasy
            </span>
            <span
              className={`font-mono2 text-[10px] tracking-wider flex items-center gap-1.5 leading-none mt-0.5 uppercase ${
                onHero ? "text-stone-400" : "text-stone-500 dark:text-stone-400"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Computer Engineer
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5">
          {navItems.map((item) => {
            const isActive = scrolled && activeId === item.id;
            const isPhoenix = item.label === "Phoenix";
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-sm transition-colors flex items-center gap-1.5 py-1 ${
                  isActive
                    ? "text-amber-700 dark:text-amber-300 font-semibold"
                    : onHero
                    ? isPhoenix
                      ? "text-amber-300 hover:text-amber-200 font-medium"
                      : "text-stone-300 hover:text-amber-200"
                    : isPhoenix
                    ? "text-amber-700 dark:text-amber-300 hover:text-orange-600 dark:hover:text-amber-200 font-medium"
                    : "text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300"
                }`}
              >
                <span
                  className={`font-mono2 text-[10px] ${
                    isActive
                      ? "text-amber-600 dark:text-amber-300"
                      : onHero
                      ? "text-amber-300/60"
                      : "text-amber-700/60 dark:text-amber-400/55"
                  }`}
                >
                  {item.code}
                </span>
                {isPhoenix && (
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                )}
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute -bottom-0.5 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent"
                  />
                )}
              </a>
            );
          })}

          <a
            href={cv.href}
            download={cv.fileName}
            title={cv.label}
            className={`text-sm transition-colors inline-flex items-center gap-1.5 font-medium ${
              onHero
                ? "text-stone-200 hover:text-amber-300"
                : "text-stone-700 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300"
            }`}
          >
            <Download size={14} />
            CV
          </a>

          <a
            href={links.upwork}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-4 py-1.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-stone-950 font-semibold text-xs uppercase tracking-wider hover:brightness-105 transition-all shadow-md shadow-amber-500/15"
          >
            Hire Me
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className={`p-2 rounded-lg border transition-colors ${
              onHero
                ? "border-white/15 text-stone-100 bg-black/40 backdrop-blur-md"
                : "border-stone-900/15 dark:border-white/15 text-stone-700 dark:text-stone-200 bg-[#fcf9f2]/80 dark:bg-[#0e1118]/80"
            }`}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Subtle top-bar reading progress indicator */}
      <motion.div
        style={{ scaleX, transformOrigin: "left" }}
        className="h-[1.5px] w-full bg-gradient-to-r from-amber-500/80 via-amber-300 to-amber-500/80 opacity-80"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-b border-stone-900/10 dark:border-white/10 bg-[#f6f1e7]/95 dark:bg-[#07080c]/95 backdrop-blur-xl"
          >
            <div className="px-5 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-2 text-sm font-medium text-stone-800 dark:text-stone-200 hover:text-amber-600 dark:hover:text-amber-300 border-b border-stone-900/10 dark:border-white/10"
                >
                  <span>{item.label}</span>
                  <span className="font-mono2 text-xs text-amber-600/70 dark:text-amber-400/70">
                    //{item.code}
                  </span>
                </a>
              ))}
              <div className="pt-3 flex items-center gap-3">
                <a
                  href={cv.href}
                  download={cv.fileName}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider"
                >
                  <Download size={14} /> {cv.label}
                </a>
                <a
                  href={links.upwork}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-stone-950 text-xs font-semibold uppercase tracking-wider"
                >
                  Hire on Upwork
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
