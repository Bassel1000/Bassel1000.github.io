import { useEffect, useRef, useState } from "react";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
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

function useCairoTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const cairoTime = useCairoTime();

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const offset = scrollY + 160;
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

  // Fallback for browsers without native CSS scroll-driven animations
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
      {/* Top-edge native CSS scroll-driven progress hairline */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 inset-x-0 z-[60] h-[2px] bg-[#1b3b6f] dark:bg-[#c9a04f] pointer-events-none"
      />

      <header className="fixed top-3.5 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full border transition-all duration-200 ${
            scrolled ? "nav-dock-scrolled" : "nav-dock"
          }`}
        >
          <div className="px-4 sm:px-5 h-13 py-2 flex items-center justify-between gap-4">
            {/* Left: Wordmark + Live Giza Clock */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#top"
                className="font-display text-sm sm:text-[15px] font-bold tracking-tight whitespace-nowrap text-[#141517] dark:text-[#efece6] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
              >
                Bassel Elbahnasy
              </a>
              {cairoTime && (
                <span className="hidden xl:inline-flex items-center gap-1.5 pl-3 border-l border-black/10 dark:border-white/10 font-mono2 text-[11px] text-[#5a5d64] dark:text-[#8e95a2] whitespace-nowrap">
                  <span>Giza</span>
                  <span>{cairoTime}</span>
                </span>
              )}
            </div>

            {/* Center: Pill Track Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center">
              <ul className="flex items-center gap-0.5 p-1 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06]">
                {navItems.map((item) => {
                  const isActive = scrolled && activeId === item.id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setActiveId(item.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`block px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? "bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11]"
                            : "text-[#5a5d64] dark:text-[#9aa1ae] hover:text-[#141517] dark:hover:text-[#efece6]"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right: Actions + Theme */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a
                href={cv.href}
                download={cv.fileName}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#141517] dark:text-[#efece6] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap"
              >
                <Download size={13} aria-hidden="true" />
                <span>CV</span>
              </a>

              <a
                href={links.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] text-xs font-medium hover:bg-[#1b3b6f] dark:hover:bg-[#c9a04f] transition-colors whitespace-nowrap"
              >
                <span>Hire</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <ThemeToggle />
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
                className="p-2 rounded-full border border-black/15 dark:border-white/15 text-[#141517] dark:text-[#efece6]"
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
            className="pointer-events-auto lg:hidden mt-2 mx-auto max-w-6xl rounded-2xl border border-black/15 dark:border-white/15 bg-[#f2f2ee]/95 dark:bg-[#0e1118]/95 backdrop-blur-xl shadow-xl overflow-hidden"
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
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#141517] dark:text-[#efece6] hover:bg-black/[0.05] dark:hover:bg-white/[0.06]"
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
                  className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] text-xs font-medium"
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
