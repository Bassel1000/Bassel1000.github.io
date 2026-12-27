import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Download, ArrowUpRight, Terminal } from "lucide-react";
import { links, cv } from "@/data/content";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { id: "about", label: "About", href: "#about" },
  { id: "phoenix", label: "Phoenix", href: "#phoenix" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "credentials", label: "Museum", href: "#credentials" },
  { id: "contact", label: "Contact", href: "#contact" },
];

interface NavProps {
  onOpenConsole?: () => void;
}

export function Nav({ onOpenConsole }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const offset = scrollY + 180;
      let current = "";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 inset-x-0 z-[60] h-[2px] bg-[#8a6828] dark:bg-[#d4af63] pointer-events-none"
      />

      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-5xl rounded-full border transition-all duration-300 ${
            scrolled ? "nav-dock-scrolled" : "nav-dock"
          }`}
        >
          <div className="px-4 sm:px-5 py-2 flex items-center justify-between gap-3">
            {/* Left: Clean Wordmark */}
            <a
              href="#top"
              className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap text-[#09090b] dark:text-[#fafafa] hover:text-[#8a6828] dark:hover:text-[#d4af63] transition-colors shrink-0"
            >
              Bassel Elbahnasy
            </a>

            {/* Center: Pill Track Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center">
              <ul className="flex items-center gap-0.5">
                {navItems.map((item) => {
                  const isActive = scrolled && activeId === item.id;
                  return (
                    <li key={item.href} className="relative">
                      <a
                        href={item.href}
                        onClick={() => setActiveId(item.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`relative z-10 block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? "text-[#fafafa] dark:text-[#09090b]"
                            : "text-[#52525b] dark:text-[#a1a1aa] hover:text-[#09090b] dark:hover:text-[#fafafa]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-0 -z-10 rounded-full bg-[#09090b] dark:bg-[#fafafa]"
                          />
                        )}
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right: Minimal Actions */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {onOpenConsole && (
                <button
                  type="button"
                  onClick={onOpenConsole}
                  aria-label="Open lab command console (Ctrl+K)"
                  title="Command Console (⌘K)"
                  className="p-2 rounded-full text-[#525866] dark:text-[#949dae] hover:text-[#12141a] dark:hover:text-[#e5a93c] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-colors"
                >
                  <Terminal size={15} aria-hidden="true" />
                </button>
              )}

              <ThemeToggle />

              <a
                href={links.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] text-xs font-medium hover:opacity-85 transition-opacity whitespace-nowrap"
              >
                <span>Hire</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                className="p-2 rounded-full border border-black/15 dark:border-white/15 text-[#12141a] dark:text-[#f1efe9]"
              >
                {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Floating Menu Card */}
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="pointer-events-auto lg:hidden mt-2 mx-auto max-w-5xl rounded-2xl border border-black/15 dark:border-white/15 bg-[#f4f3ee]/95 dark:bg-[#0c1017]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <div className="p-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setOpen(false);
                  }}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#12141a] dark:text-[#f1efe9] hover:bg-black/[0.05] dark:hover:bg-white/[0.06]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" className="opacity-45" />
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-black/10 dark:border-white/10 flex items-center gap-2.5">
                <a
                  href={cv.href}
                  download={cv.fileName}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/15 text-xs font-medium"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a
                  href={links.upwork}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#12141a] dark:bg-[#e5a93c] text-[#f4f3ee] dark:text-[#07090d] text-xs font-semibold"
                >
                  Hire on Upwork
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
