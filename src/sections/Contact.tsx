import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Download,
  ChevronDown,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { links, emails, cv, roleCvs } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";
import { SpotlightCard } from "@/components/SpotlightCard";

const profiles: {
  name: string;
  handle: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
  color: string;
}[] = [
  { name: "GitHub", handle: "@Bassel1000", href: links.github, icon: Github, color: "hover:border-amber-400/50" },
  { name: "LinkedIn", handle: "bassel-elbahnasy", href: links.linkedin, icon: Linkedin, color: "hover:border-sky-400/50" },
  { name: "Kaggle", handle: "basselashraf", href: links.kaggle, icon: KaggleIcon, color: "hover:border-cyan-400/50" },
  { name: "Credly", handle: "bassel-el-bahnasy", href: links.credly, icon: CredlyIcon, color: "hover:border-orange-400/50" },
  { name: "Upwork", handle: "Freelance services", href: links.upwork, icon: UpworkIcon, color: "hover:border-emerald-400/50" },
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
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[64rem] h-[20rem] bg-gradient-to-t from-amber-500/12 dark:from-amber-400/10 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
            06 // Establish Uplink
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
            Let&apos;s engineer something{" "}
            <span className="text-gradient">remarkable.</span>
          </h2>
          <p className="mt-5 text-stone-600 dark:text-stone-400 leading-relaxed">
            Whether it&apos;s a data pipeline, an ML model, a robotics build, or a full-time role —
            my inbox is open and I typically reply within a day.
          </p>
        </motion.div>

        {/* Streamlined Primary Email + CV Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <div className="card-dark rounded-2xl p-4 sm:p-5 border border-amber-500/35 dark:border-amber-300/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-500/12 border border-amber-500/25 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-amber-700 dark:text-amber-300" />
              </div>
              <div className="min-w-0">
                <div className="font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                  Primary Email
                </div>
                <div className="font-mono2 text-xs sm:text-sm font-medium text-stone-900 dark:text-stone-100 truncate">
                  {primaryEmail.address}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copy(primaryEmail.address)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-900/10 dark:border-white/10 text-xs font-mono2 uppercase tracking-wider text-stone-700 dark:text-stone-200 hover:border-amber-500/45 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
              >
                {copied === primaryEmail.address ? (
                  <>
                    <Check size={14} className="text-emerald-500" /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy
                  </>
                )}
              </button>
              <a
                href={`mailto:${primaryEmail.address}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-stone-950 font-semibold text-xs uppercase tracking-wider hover:brightness-105 transition-all shadow-sm"
              >
                Email Me <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Optional Alternative Addresses Toggle */}
          {altEmails.length > 0 && (
            <div className="mt-3 text-center">
              <button
                type="button"
                onClick={() => setShowAltEmails((v) => !v)}
                className="inline-flex items-center gap-1.5 font-mono2 text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
              >
                <span>
                  {showAltEmails
                    ? "Hide alternative addresses"
                    : `${altEmails.length} alternative addresses`}
                </span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${showAltEmails ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {showAltEmails && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 grid sm:grid-cols-3 gap-2">
                      {altEmails.map((e) => (
                        <button
                          key={e.address}
                          type="button"
                          onClick={() => copy(e.address)}
                          className="card-dark rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 text-left hover:border-amber-500/40 transition-colors"
                        >
                          <span className="font-mono2 text-[11px] text-stone-700 dark:text-stone-300 truncate">
                            {e.address}
                          </span>
                          {copied === e.address ? (
                            <Check size={13} className="text-emerald-500 shrink-0" />
                          ) : (
                            <Copy size={13} className="text-stone-400 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* CV Download + Role-Tailored CV Picker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-8 max-w-2xl mx-auto flex flex-col items-center gap-2.5"
        >
          <a
            href={cv.href}
            download={cv.fileName}
            className="rounded-xl inline-flex items-center gap-2.5 px-6 py-3 border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/15 text-amber-800 dark:text-amber-200 font-semibold text-sm tracking-wide transition-all"
          >
            <Download size={16} />
            Download Flagship CV
          </a>
          <p className="font-mono2 text-[11px] text-stone-500 dark:text-stone-400 tracking-wider uppercase">
            {cv.detail}
          </p>

          <button
            type="button"
            onClick={() => setShowRoleCvs((v) => !v)}
            className="mt-1 inline-flex items-center gap-1.5 font-mono2 text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
          >
            <span>
              {showRoleCvs ? "Hide role-tailored CVs" : "Or download a role-tailored CV (6 tracks)"}
            </span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${showRoleCvs ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {showRoleCvs && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="w-full overflow-hidden"
              >
                <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {roleCvs.map((item) => (
                    <a
                      key={item.role}
                      href={item.href}
                      download={item.fileName}
                      className="card-dark card-dark-hover rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-medium text-stone-700 dark:text-stone-200 hover:text-amber-700 dark:hover:text-amber-200 transition-colors"
                    >
                      <span className="truncate">{item.role}</span>
                      <Download size={13} className="text-amber-600 dark:text-amber-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Spotlight Profile Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 max-w-4xl mx-auto"
        >
          {profiles.map((p) => (
            <SpotlightCard
              key={p.name}
              asLink={{ href: p.href, target: "_blank", rel: "noreferrer" }}
              className={`card-dark card-dark-hover rounded-2xl px-4 py-5 text-center ${p.color}`}
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-stone-700 dark:text-stone-200 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                <p.icon size={18} />
              </div>
              <div className="mt-3 font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                {p.name}
              </div>
              <div className="mt-0.5 font-mono2 text-[10px] text-stone-500 dark:text-stone-400 truncate">
                {p.handle}
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative mt-20 border-t border-stone-900/10 dark:border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#fcf9f2] dark:bg-[#0e1118] border border-amber-500/40 flex items-center justify-center">
              <span className="font-pharaoh font-bold text-xs bg-gradient-to-br from-amber-600 to-amber-800 dark:from-amber-200 dark:to-amber-400 bg-clip-text text-transparent">
                BE
              </span>
            </div>
            <span className="font-mono2 text-xs text-stone-500 dark:text-stone-400">
              © {new Date().getFullYear()} Bassel Elbahnasy · Built with React & Three.js
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[
              { icon: Github, href: links.github, label: "GitHub" },
              { icon: Linkedin, href: links.linkedin, label: "LinkedIn" },
              { icon: KaggleIcon, href: links.kaggle, label: "Kaggle" },
              { icon: CredlyIcon, href: links.credly, label: "Credly" },
              { icon: UpworkIcon, href: links.upwork, label: "Upwork" },
              { icon: Mail, href: "mailto:basselashraftmd@gmail.com", label: "Email" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="p-2 rounded-lg text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
              >
                <item.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}
