import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Copy, Check, ArrowUpRight, Download } from "lucide-react";
import { useState, type ComponentType } from "react";
import { links, emails, cv } from "@/data/content";
import { KaggleIcon, CredlyIcon, UpworkIcon } from "@/components/BrandIcons";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const profiles: {
  name: string;
  handle: string;
  href: string;
  icon: ComponentType<{ size?: number }>;
  color: string;
}[] = [
  { name: "GitHub", handle: "@Bassel1000", href: links.github, icon: Github, color: "hover:border-amber-500/60" },
  { name: "LinkedIn", handle: "bassel-elbahnasy", href: links.linkedin, icon: Linkedin, color: "hover:border-sky-500/60" },
  { name: "Kaggle", handle: "basselashraf", href: links.kaggle, icon: KaggleIcon, color: "hover:border-cyan-500/60" },
  { name: "Credly", handle: "bassel-el-bahnasy", href: links.credly, icon: CredlyIcon, color: "hover:border-orange-500/60" },
  { name: "Upwork", handle: "Freelance services", href: links.upwork, icon: UpworkIcon, color: "hover:border-emerald-500/60" },
];

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (addr: string) => {
    navigator.clipboard?.writeText(addr).catch(() => {});
    setCopied(addr);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[70rem] h-[22rem] bg-gradient-to-t from-amber-500/15 dark:from-amber-600/15 to-transparent blur-3xl" />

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
            The future is data-driven.
            <br />
            <span className="text-gradient">And it starts today.</span>
          </h2>
          <p className="mt-5 text-stone-600 dark:text-stone-400 leading-relaxed">
            Whether it's a data project, an ML problem, a robotics build, or a freelance engagement —
            my inbox is open. I usually reply within a day.
          </p>
        </motion.div>

        {/* Emails */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55 }}
          className="mt-12 max-w-2xl mx-auto space-y-3"
        >
          {emails.map((e) => (
            <div
              key={e.address}
              className={`card-dark rounded-xl px-5 py-3.5 flex items-center justify-between gap-3 ${
                e.primary ? "border-amber-500/55 dark:border-amber-400/50 shadow-md shadow-amber-500/10" : ""
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail
                  size={17}
                  className={e.primary ? "text-amber-600 dark:text-amber-400" : "text-stone-400 dark:text-stone-500"}
                />
                <span className="font-mono2 text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-200 truncate">
                  {e.address}
                </span>
                {e.primary && (
                  <span className="font-mono2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35 shrink-0">
                    Primary
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => copy(e.address)}
                  className="p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
                  aria-label={`Copy ${e.address}`}
                >
                  {copied === e.address ? (
                    <Check size={15} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy size={15} />
                  )}
                </button>
                <a
                  href={`mailto:${e.address}`}
                  className="p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
                  aria-label={`Email ${e.address}`}
                >
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CV Download */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <a
            href={cv.href}
            download={cv.fileName}
            className="rounded-lg inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-stone-950 font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-lg shadow-amber-500/25"
          >
            <Download size={17} />
            Download my CV
          </a>
          <p className="font-mono2 text-xs text-stone-500 dark:text-stone-400 tracking-wider uppercase">
            {cv.detail}
          </p>
        </motion.div>

        {/* 3D Tilt Profile Tiles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 max-w-4xl mx-auto"
        >
          {profiles.map((p) => (
            <Tilt3DCard
              key={p.name}
              maxTilt={8}
              reticles={false}
              asLink={{ href: p.href, target: "_blank", rel: "noreferrer" }}
              className={`card-dark card-dark-hover rounded-xl px-4 py-5 text-center ${p.color}`}
            >
              <div className="w-10 h-10 mx-auto rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-stone-700 dark:text-stone-200 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                <p.icon size={18} />
              </div>
              <div className="mt-3 font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                {p.name}
              </div>
              <div className="mt-0.5 font-mono2 text-[10px] text-stone-500 dark:text-stone-400 truncate">
                {p.handle}
              </div>
            </Tilt3DCard>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative mt-20 border-t border-amber-600/20 dark:border-amber-400/15">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#fcf9f2] dark:bg-[#0e1118] border border-amber-500/45 flex items-center justify-center">
              <span className="font-pharaoh font-bold text-xs bg-gradient-to-br from-amber-600 to-orange-600 dark:from-amber-200 dark:to-orange-400 bg-clip-text text-transparent">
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
