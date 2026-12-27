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
    <section id="contact" className="py-24 sm:py-32 lab-grid-bg">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: Direct Dispatch */}
          <div className="lg:col-span-5">
            <p className="font-mono2 text-xs text-[#8a6828] dark:text-[#d4af63]">
              Available for 2026 roles · Replies within 24h
            </p>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#09090b] dark:text-[#fafafa]">
              Get in touch
            </h2>

            <p className="mt-4 max-w-[44ch] text-base text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
              Available for full-time engineering roles and technical freelance work across
              robotics, embedded systems, data engineering, and applied ML.
            </p>

            {/* Primary CV download card */}
            <div className="mt-8 surface-panel rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#12141a] dark:text-[#f1efe9]">
                    Flagship Engineering CV
                  </p>
                  <p className="mt-0.5 font-mono2 text-[11px] text-[#525866] dark:text-[#8d96a8]">
                    {cv.detail}
                  </p>
                </div>
                <a
                  href={cv.href}
                  download={cv.fileName}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] text-xs font-medium hover:opacity-85 transition-opacity"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>

              <button
                type="button"
                aria-expanded={showRoleCvs}
                onClick={() => setShowRoleCvs((v) => !v)}
                className="mt-4 pt-3.5 w-full border-t border-black/10 dark:border-white/10 flex items-center justify-between font-mono2 text-[11px] text-[#b36b00] dark:text-[#e5a93c] hover:opacity-80 transition-opacity"
              >
                <span>
                  {showRoleCvs
                    ? "Hide role-tailored CVs"
                    : "Need a specialized track? (6 role-tailored CVs)"}
                </span>
                <ChevronDown
                  size={14}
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
                      className="rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] px-3 py-2 flex items-center justify-between gap-2 text-xs font-medium text-[#12141a] dark:text-[#f1efe9] hover:border-[#b36b00] dark:hover:border-[#e5a93c] transition-colors"
                    >
                      <span className="truncate">{item.role}</span>
                      <Download size={12} aria-hidden="true" className="shrink-0 opacity-70" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right column: Email Terminal & Profile Directory */}
          <div className="lg:col-span-7 space-y-5">
            <div className="surface-panel rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono2 text-[11px] text-[#525866] dark:text-[#8d96a8]">
                  PRIMARY DISPATCH ADDRESS
                </p>
                <p className="mt-1.5 font-mono2 text-sm sm:text-base font-medium text-[#12141a] dark:text-[#f1efe9] truncate">
                  {primaryEmail.address}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copy(primaryEmail.address)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-black/15 dark:border-white/15 text-xs font-medium text-[#12141a] dark:text-[#f1efe9] hover:border-[#b36b00] dark:hover:border-[#e5a93c] transition-colors"
                >
                  {copied === primaryEmail.address ? (
                    <>
                      <Check size={14} className="text-[#22d3ee]" aria-hidden="true" />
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
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#09090b] dark:bg-[#fafafa] text-[#fafafa] dark:text-[#09090b] text-xs font-medium hover:opacity-85 transition-opacity"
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
                  className="inline-flex items-center gap-1.5 font-mono2 text-xs text-[#525866] dark:text-[#8d96a8] hover:text-[#12141a] dark:hover:text-[#f1efe9] transition-colors"
                >
                  <span>
                    {showAltEmails
                      ? "Hide backup addresses"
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
                        className="surface-panel rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:border-[#b36b00] dark:hover:border-[#e5a93c] transition-colors"
                      >
                        <span className="font-mono2 text-xs text-[#3d424d] dark:text-[#b4bccb] truncate">
                          {e.address}
                        </span>
                        {copied === e.address ? (
                          <Check size={13} className="text-[#22d3ee] shrink-0" aria-hidden="true" />
                        ) : (
                          <Copy size={13} className="shrink-0 opacity-60" aria-hidden="true" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Profile Directory */}
            <div className="surface-panel rounded-xl divide-y divide-black/10 dark:divide-white/10 overflow-hidden">
              {profiles.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-3.5 text-[#12141a] dark:text-[#f1efe9] group-hover:text-[#b36b00] dark:group-hover:text-[#e5a93c] transition-colors">
                    <p.icon size={17} />
                    <span className="font-display text-sm font-semibold">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono2 text-xs text-[#525866] dark:text-[#8d96a8] group-hover:text-[#b36b00] dark:group-hover:text-[#e5a93c] transition-colors">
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
