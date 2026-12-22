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
    <footer className="relative w-full overflow-hidden bg-[#f2f2ee] dark:bg-[#0b0d11] border-t border-black/10 dark:border-white/10">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left: Identity & Direct Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="inline-block font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#141517] dark:text-[#efece6] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
              >
                Bassel Elbahnasy
              </a>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5a5d64] dark:text-[#9aa1ae]">
                Computer Engineer working across autonomous robotics, FPGA post-quantum hardware,
                and production data systems in Giza, Egypt.
              </p>

              <p className="mt-4 font-mono2 text-xs text-[#1b3b6f] dark:text-[#c9a04f]">
                {emails[0].address}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-1.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={item.label}
                  className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded border border-black/10 dark:border-white/10 bg-[#eaeae3] dark:bg-[#13161d] text-[#5a5d64] dark:text-[#9aa1ae] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                >
                  <item.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: 3-Column Directory */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            <div>
              <h3 className="font-mono2 text-[11px] text-[#5a5d64] dark:text-[#8e95a2] mb-4">
                Sections
              </h3>
              <ul className="space-y-2.5">
                {sectionLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-[#3f4248] dark:text-[#c7cbd4] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono2 text-[11px] text-[#5a5d64] dark:text-[#8e95a2] mb-4">
                Resumes
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={cv.href}
                    download={cv.fileName}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b3b6f] dark:text-[#c9a04f] hover:underline underline-offset-4"
                  >
                    <span>Flagship CV</span>
                    <Download size={13} aria-hidden="true" />
                  </a>
                </li>
                {roleCvs.slice(0, 5).map((item) => (
                  <li key={item.role}>
                    <a
                      href={item.href}
                      download={item.fileName}
                      className="text-sm text-[#3f4248] dark:text-[#c7cbd4] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
                    >
                      {item.role}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono2 text-[11px] text-[#5a5d64] dark:text-[#8e95a2] mb-4">
                Connect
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
                      className="inline-flex items-center gap-1 text-sm text-[#3f4248] dark:text-[#c7cbd4] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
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
        <div className="mt-14 pt-6 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5a5d64] dark:text-[#8e95a2]">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#141517] dark:text-[#efece6] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors font-medium"
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>

            {onOpenAgentInterface && (
              <button
                type="button"
                onClick={onOpenAgentInterface}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-black/15 dark:border-white/15 font-mono2 text-[11px] text-[#141517] dark:text-[#efece6] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
              >
                <Bot size={12} aria-hidden="true" />
                <span>Agent Interface</span>
              </button>
            )}
          </div>

          <p className="font-mono2">Bassel Elbahnasy © {year}</p>
        </div>
      </div>

      {/* Textless Architectural Giza Horizon Artwork */}
      <FooterHorizonArtwork />
    </footer>
  );
}
