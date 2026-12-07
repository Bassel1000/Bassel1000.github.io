import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { cv, emails, links, roleCvs } from "@/data/content";
import { CredlyIcon, KaggleIcon, UpworkIcon } from "@/components/BrandIcons";
import { FooterHorizonArtwork } from "@/components/FooterHorizonArtwork";

const sectionLinks = [
  { label: "About", href: "#about" },
  { label: "Project Phoenix", href: "#phoenix" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Museum", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: links.github, icon: Github },
  { label: "LinkedIn", href: links.linkedin, icon: Linkedin },
  { label: "Kaggle", href: links.kaggle, icon: KaggleIcon },
  { label: "Credly", href: links.credly, icon: CredlyIcon },
  { label: "Upwork", href: links.upwork, icon: UpworkIcon },
  { label: "Email", href: `mailto:${emails[0].address}`, icon: Mail },
];

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#f6f1e7] dark:bg-[#07080c] border-t border-stone-900/10 dark:border-white/[0.08] transition-colors duration-300">
      {/* Upper Editorial Navigation & Brand Band */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-10 sm:pb-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left: Brand Identity, Editorial Tagline & Monochrome Social Row */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="inline-flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#fcf9f2] dark:bg-[#0e1118] border border-amber-600/40 dark:border-amber-400/40 flex items-center justify-center shadow-sm">
                  <span className="font-pharaoh font-bold text-sm tracking-tight bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800 dark:from-amber-100 dark:via-amber-300 dark:to-amber-500 bg-clip-text text-transparent">
                    BE
                  </span>
                </div>
                <span className="font-pharaoh text-lg font-bold tracking-wide text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                  Bassel Elbahnasy
                </span>
              </a>

              <p className="mt-4 max-w-sm text-[13px] sm:text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                Computer Engineer building autonomous robotics, resilient data
                pipelines, and production AI systems — engineered with craft in
                Cairo, Egypt.
              </p>

              {/* Subtle availability pill */}
              <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-mono2 uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for engineering roles &amp; advisory
              </div>
            </div>

            {/* Clean monochrome social icon row */}
            <div className="mt-7 flex items-center gap-1">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={item.label}
                  title={item.label}
                  className="p-2 rounded-lg text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
                >
                  <item.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: 3-Column Editorial Directory (mirrors Aboard / Vesper rhythm) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            {/* Column 1: Explore */}
            <div>
              <h3 className="text-xs font-medium tracking-wide text-stone-900/85 dark:text-stone-200/90 mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5">
                {sectionLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[13px] text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Curated CVs */}
            <div>
              <h3 className="text-xs font-medium tracking-wide text-stone-900/85 dark:text-stone-200/90 mb-4">
                Resumes
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={cv.href}
                    download={cv.fileName}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-amber-800 dark:text-amber-300/90 hover:text-amber-600 dark:hover:text-amber-200 transition-colors"
                  >
                    <span>Flagship CV</span>
                    <Download size={12} className="opacity-80" />
                  </a>
                </li>
                {roleCvs.slice(0, 5).map((item) => (
                  <li key={item.role}>
                    <a
                      href={item.href}
                      download={item.fileName}
                      className="text-[13px] text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
                    >
                      {item.role}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Profiles & Direct */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-medium tracking-wide text-stone-900/85 dark:text-stone-200/90 mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5">
                {[
                  { label: "GitHub", href: links.github },
                  { label: "LinkedIn", href: links.linkedin },
                  { label: "Kaggle", href: links.kaggle },
                  { label: "Credly", href: links.credly },
                  { label: "Hire on Upwork", href: links.upwork },
                  { label: "Send an Email", href: `mailto:${emails[0].address}` },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                      className="group inline-flex items-center gap-1 text-[13px] text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 -translate-x-0.5 group-hover:opacity-75 group-hover:translate-x-0 transition-all"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Hairline Metadata & Copyright Strip (sits right above the horizon artwork) */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-stone-900/10 dark:border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-stone-500 dark:text-stone-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Engineered by Bassel Elbahnasy</span>
            <span aria-hidden="true" className="text-amber-600/60 dark:text-amber-400/50">
              ·
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp size={12} />
            </button>
          </div>

          <div className="font-mono2 text-[11px] tracking-wide text-stone-500 dark:text-stone-400">
            Bassel Elbahnasy ©{year}. All Rights Reserved.
          </div>
        </div>
      </motion.div>

      {/* Full-Bleed Dual Pharaonic Horizon Artwork */}
      <div className="relative -mt-8 sm:-mt-12">
        <FooterHorizonArtwork />
      </div>
    </footer>
  );
}
