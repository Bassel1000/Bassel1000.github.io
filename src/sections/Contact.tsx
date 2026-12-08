import { useState, type ComponentType } from "react";
import {
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUpRight,
  Download,
  ChevronDown,
} from "lucide-react";
import { links, emails, cv, roleCvs } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";

const profiles: {
  name: string;
  handle: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
}[] = [
  { name: "GitHub", handle: "@Bassel1000", href: links.github, icon: Github },
  { name: "LinkedIn", handle: "bassel-elbahnasy", href: links.linkedin, icon: Linkedin },
  { name: "Kaggle", handle: "basselashraf", href: links.kaggle, icon: KaggleIcon },
  { name: "Credly", handle: "bassel-el-bahnasy", href: links.credly, icon: CredlyIcon },
  { name: "Upwork", handle: "Freelance services", href: links.upwork, icon: UpworkIcon },
];

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [showAltEmails, setShowAltEmails] = useState(false);
  const [showRoleCvs, setShowRoleCvs] = useState(false);

  const primaryEmail = emails.find((e) => e.primary) ?? emails[0];
  const altEmails = emails.filter((e) => e.address !== primaryEmail.address);

  const copy = (addr: string) => {
    navigator.clipboard?.writeText(addr).catch(() => {});
    setCopied(addr);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: direct message */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#141517] dark:text-[#efece6]">
              Get in touch
            </h2>
            <p className="mt-4 max-w-[46ch] text-base text-[#3f4248] dark:text-[#b5bac4] leading-relaxed">
              Available for full-time engineering roles and technical freelance work across data
              engineering, machine learning, and robotics. I reply to email within a day.
            </p>

            {/* Primary CV download */}
            <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10">
              <a
                href={cv.href}
                download={cv.fileName}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] text-sm font-medium hover:bg-[#1b3b6f] dark:hover:bg-[#c9a04f] transition-colors"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download flagship CV</span>
              </a>
              <p className="mt-2 text-xs text-[#5a5d64] dark:text-[#8e95a2]">{cv.detail}</p>

              <button
                type="button"
                aria-expanded={showRoleCvs}
                onClick={() => setShowRoleCvs((v) => !v)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1b3b6f] dark:text-[#c9a04f] hover:underline underline-offset-4"
              >
                <span>
                  {showRoleCvs
                    ? "Hide role-tailored CVs"
                    : "Download a role-tailored CV (6 tracks)"}
                </span>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${showRoleCvs ? "rotate-180" : ""}`}
                />
              </button>

              {showRoleCvs && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {roleCvs.map((item) => (
                    <a
                      key={item.role}
                      href={item.href}
                      download={item.fileName}
                      className="surface-panel rounded px-3 py-2 flex items-center justify-between gap-2 text-xs font-medium text-[#141517] dark:text-[#efece6] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                    >
                      <span className="truncate">{item.role}</span>
                      <Download size={13} aria-hidden="true" className="shrink-0 opacity-70" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right column: email & profiles */}
          <div className="lg:col-span-7 space-y-6">
            <div className="surface-panel rounded p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[#5a5d64] dark:text-[#8e95a2]">Primary email</p>
                <p className="mt-1 font-mono2 text-sm font-medium text-[#141517] dark:text-[#efece6] truncate">
                  {primaryEmail.address}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copy(primaryEmail.address)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-black/15 dark:border-white/15 text-xs font-medium text-[#141517] dark:text-[#efece6] hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                >
                  {copied === primaryEmail.address ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${primaryEmail.address}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#141517] dark:bg-[#efece6] text-[#f2f2ee] dark:text-[#0b0d11] text-xs font-medium hover:bg-[#1b3b6f] dark:hover:bg-[#c9a04f] transition-colors"
                >
                  <span>Send email</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div role="status" aria-live="polite" className="visually-hidden">
              {copied ? `Copied ${copied} to clipboard.` : ""}
            </div>

            {altEmails.length > 0 && (
              <div>
                <button
                  type="button"
                  aria-expanded={showAltEmails}
                  onClick={() => setShowAltEmails((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5a5d64] dark:text-[#8e95a2] hover:text-[#141517] dark:hover:text-[#efece6] transition-colors"
                >
                  <span>
                    {showAltEmails
                      ? "Hide alternative addresses"
                      : `${altEmails.length} alternative email addresses`}
                  </span>
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${showAltEmails ? "rotate-180" : ""}`}
                  />
                </button>

                {showAltEmails && (
                  <div className="mt-3 grid sm:grid-cols-2 gap-2">
                    {altEmails.map((e) => (
                      <button
                        key={e.address}
                        type="button"
                        onClick={() => copy(e.address)}
                        className="surface-panel rounded px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:border-[#1b3b6f] dark:hover:border-[#c9a04f] transition-colors"
                      >
                        <span className="font-mono2 text-xs text-[#3f4248] dark:text-[#b5bac4] truncate">
                          {e.address}
                        </span>
                        {copied === e.address ? (
                          <Check size={13} aria-hidden="true" className="shrink-0" />
                        ) : (
                          <Copy size={13} aria-hidden="true" className="shrink-0 opacity-60" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Profile directory */}
            <div className="divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
              {profiles.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group py-3.5 flex items-center justify-between gap-4 hover:text-[#1b3b6f] dark:hover:text-[#c9a04f] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <p.icon size={16} />
                    <span className="text-sm font-medium">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono2 text-[#5a5d64] dark:text-[#8e95a2] group-hover:text-[#1b3b6f] dark:group-hover:text-[#c9a04f]">
                    <span>{p.handle}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
