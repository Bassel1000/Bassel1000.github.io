import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { links, cv } from "@/data/content";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { code: "01", label: "About", href: "#about" },
  { code: "02", label: "Phoenix", href: "#phoenix" },
  { code: "03", label: "Projects", href: "#projects" },
  { code: "04", label: "Experience", href: "#experience" },
  { code: "05", label: "Museum", href: "#credentials" },
  { code: "06", label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f6f1e7]/90 dark:bg-[#07080c]/85 backdrop-blur-xl border-b border-amber-600/20 dark:border-amber-400/20 shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          : "bg-[#f6f1e7]/90 dark:bg-transparent backdrop-blur-xl dark:backdrop-blur-none border-b border-amber-600/20 dark:border-transparent"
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
                scale: isLogoHovered ? [1.08, 1.22, 1.08] : [1, 1.05, 1],
                opacity: isLogoHovered ? [0.7, 0.95, 0.7] : [0.25, 0.4, 0.25],
              }}
              transition={{
                repeat: Infinity,
                duration: isLogoHovered ? 1.8 : 4,
                ease: "easeInOut",
              }}
              className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-amber-500 via-yellow-300 to-orange-500 blur-sm pointer-events-none"
            />
            <div className="relative w-full h-full rounded-xl bg-[#fcf9f2] dark:bg-[#0e1118] border border-amber-500/50 flex items-center justify-center overflow-hidden">
              <span className="font-pharaoh font-bold text-sm tracking-tight bg-gradient-to-br from-amber-600 via-amber-500 to-orange-600 dark:from-amber-200 dark:via-amber-400 dark:to-orange-500 bg-clip-text text-transparent">
                BE
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-display text-[15px] font-bold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors leading-tight">
              Bassel Elbahnasy
            </span>
            <span className="font-mono2 text-[10px] text-stone-500 dark:text-stone-400 tracking-wider flex items-center gap-1.5 leading-none mt-0.5 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Computer Engineer
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors flex items-center gap-1.5 ${
                item.label === "Phoenix"
                  ? "text-amber-700 dark:text-amber-300 hover:text-orange-600 dark:hover:text-amber-200 font-semibold"
                  : "text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300"
              }`}
            >
              <span className="font-mono2 text-[10px] text-amber-600/70 dark:text-amber-400/60">
                {item.code}
              </span>
              {item.label === "Phoenix" && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              )}
              {item.label}
            </a>
          ))}

          <a
            href={cv.href}
            download={cv.fileName}
            title={cv.label}
            className="text-sm text-stone-700 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 font-medium"
          >
            <Download size={14} />
            CV
          </a>

          <a
            href={links.upwork}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 font-semibold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-md shadow-amber-500/20"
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
            className="p-2 rounded-lg border border-amber-500/30 text-stone-700 dark:text-stone-200 bg-[#fcf9f2]/80 dark:bg-[#0e1118]/80"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-b border-amber-500/25 bg-[#f6f1e7]/95 dark:bg-[#07080c]/95 backdrop-blur-xl"
          >
            <div className="px-5 py-4 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-2 text-sm font-medium text-stone-800 dark:text-stone-200 hover:text-amber-600 dark:hover:text-amber-300 border-b border-amber-500/10"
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
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-stone-950 text-xs font-semibold uppercase tracking-wider"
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
