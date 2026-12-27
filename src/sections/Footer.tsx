import { ArrowUp, ArrowUpRight, Bot, Download, Github, Linkedin, Mail } from "lucide-react";
import { cv, emails, links, roleCvs } from "@/data/content";
import { CredlyIcon, KaggleIcon, UpworkIcon } from "@/components/BrandIcons";
import { FooterHorizonArtwork } from "@/components/FooterHorizonArtwork";

const sectionLinks = [
  { label: "About", href: "#about" },
  { label: "Phoenix", href: "#phoenix" },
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

interface FooterProps {
  onOpenAgentInterface?: () => void;
}

export function Footer({ onOpenAgentInterface }: FooterProps) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#fafaf9] dark:bg-[#09090b] text-[#09090b] dark:text-[#fafafa] border-t border-black/10 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* Left: Identity & Direct Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#09090b] dark:text-[#fafafa] hover:text-[#8a6828] dark:hover:text-[#d4af63] transition-colors"
              >
                <span>Bassel Elbahnasy</span>
              </a>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#525866] dark:text-[#949dae]">
                Computer Engineer building autonomous ROS 2 robotics, FPGA post-quantum hardware,
                and production data &amp; machine learning systems.
              </p>

              <p className="mt-4 font-mono2 text-xs font-medium text-[#8a6828] dark:text-[#d4af63]">
                {emails[0].address}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={item.label}
                  className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-lg border border-black/12 dark:border-white/12 bg-[#eae8df] dark:bg-[#0e1219] text-[#3d424d] dark:text-[#949dae] hover:text-[#b36b00] dark:hover:text-[#e5a93c] hover:border-[#b36b00] dark:hover:border-[#e5a93c] transition-colors"
                >
                  <item.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: 3-Column Directory */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            <div>
              <h3 className="font-mono2 text-[11px] font-medium text-[#525866] dark:text-[#7c8596] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5">
                {sectionLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-[#3d424d] dark:text-[#c7cdd8] hover:text-[#b36b00] dark:hover:text-[#e5a93c] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono2 text-[11px] font-medium text-[#525866] dark:text-[#7c8596] mb-4">
                Role Resumes
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={cv.href}
                    download={cv.fileName}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b36b00] dark:text-[#e5a93c] hover:underline underline-offset-4"
                  >
                    <span>Computer Engineer</span>
                    <Download size={13} aria-hidden="true" />
                  </a>
                </li>
                {roleCvs.slice(0, 5).map((item) => (
                  <li key={item.role}>
                    <a
                      href={item.href}
                      download={item.fileName}
                      className="text-sm text-[#3d424d] dark:text-[#c7cdd8] hover:text-[#b36b00] dark:hover:text-[#e5a93c] transition-colors"
                    >
                      {item.role}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono2 text-[11px] font-medium text-[#525866] dark:text-[#7c8596] mb-4">
                Verified Profiles
              </h3>
              <ul className="space-y-2.5">
                {[
                  { label: "GitHub", href: links.github },
                  { label: "LinkedIn", href: links.linkedin },
                  { label: "Kaggle", href: links.kaggle },
                  { label: "Credly", href: links.credly },
                  { label: "Upwork", href: links.upwork },
                  { label: "Email", href: `mailto:${emails[0].address}` },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                      className="inline-flex items-center gap-1 text-sm text-[#3d424d] dark:text-[#c7cdd8] hover:text-[#b36b00] dark:hover:text-[#e5a93c] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={12} aria-hidden="true" className="opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="mt-12 pt-6 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#525866] dark:text-[#8d96a8]">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/12 dark:border-white/12 bg-black/[0.02] dark:bg-white/[0.03] text-[#12141a] dark:text-[#f1efe9] hover:border-[#b36b00] dark:hover:border-[#e5a93c] hover:text-[#b36b00] dark:hover:text-[#e5a93c] transition-colors font-medium"
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>

            {onOpenAgentInterface && (
              <button
                type="button"
                onClick={onOpenAgentInterface}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/12 dark:border-white/12 bg-black/[0.02] dark:bg-white/[0.03] font-mono2 text-[11px] text-[#12141a] dark:text-[#f1efe9] hover:border-[#0e7490] dark:hover:border-[#22d3ee] hover:text-[#0e7490] dark:hover:text-[#22d3ee] transition-colors"
              >
                <Bot size={13} aria-hidden="true" />
                <span>Agent Interface</span>
              </button>
            )}
          </div>

          <p className="font-mono2">Bassel Elbahnasy © {year} · Giza, Egypt</p>
        </div>
      </div>

      {/* Seamless Theme-Adaptive Architectural Giza Horizon Artwork */}
      <FooterHorizonArtwork />
    </footer>
  );
}
