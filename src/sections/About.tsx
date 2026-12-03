import { motion } from "framer-motion";
import { MapPin, Languages, GraduationCap, Trophy } from "lucide-react";
import aboutImg from "@/assets/about.webp";
import { education } from "@/data/content";
import { Tilt3DCard } from "@/components/Tilt3DCard";

const facts = [
  { icon: MapPin, label: "Based in", value: "Giza, Egypt" },
  { icon: GraduationCap, label: "Studying at", value: "KSIU · GPA 3.513" },
  { icon: Languages, label: "Languages", value: "Arabic (native) · English (C1)" },
  { icon: Trophy, label: "Competitions", value: "ICPC contestant" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[0.82fr_1.18fr] gap-14 items-center"
        >
          {/* 3D Tilt Photo Cartouche */}
          <div className="relative order-2 lg:order-1">
            <Tilt3DCard maxTilt={7} className="rounded-2xl max-w-md mx-auto">
              <div className="card-dark rounded-2xl p-2.5 border border-amber-500/30">
                <div className="flex items-center justify-between px-2 pb-2 font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-amber-300/75">
                  <span>01 // PROFILE ARCHIVE</span>
                  <span>KSIU · 2026</span>
                </div>
                <div className="relative rounded-xl overflow-hidden border border-amber-500/20">
                  <img
                    src={aboutImg}
                    alt="Bassel Elbahnasy at KSIU"
                    className="w-full object-cover h-[480px] object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080c]/55 via-transparent to-transparent" />
                </div>
              </div>
            </Tilt3DCard>
          </div>

          <div className="order-1 lg:order-2">
            <p className="font-mono2 text-xs sm:text-sm text-amber-700 dark:text-amber-400 tracking-[0.2em] uppercase mb-3">
              01 // Origin & Discipline
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
              The future is data-driven.
              <br />
              <span className="text-gradient">I'm building it.</span>
            </h2>

            <div className="mt-6 space-y-4 text-stone-600 dark:text-stone-300 leading-relaxed">
              <p>
                I'm a Computer Engineering student at{" "}
                <span className="text-stone-900 dark:text-amber-100 font-semibold">
                  King Salman International University
                </span>
                , graduating in 2026, working across data science, robotics, and cybersecurity.
                I'm driven by a simple habit: find a hard problem, learn the tools, and build
                something that makes the process smarter.
              </p>
              <p>
                As a{" "}
                <span className="text-stone-900 dark:text-amber-100 font-semibold">
                  Google-certified Data Analyst
                </span>{" "}
                and{" "}
                <span className="text-stone-900 dark:text-amber-100 font-semibold">
                  Microsoft-track Data Engineer
                </span>
                , I turn raw data into actionable insight with SQL, Python, R, Tableau, and Azure.
                On the hardware side, my graduation project{" "}
                <a
                  href="#phoenix"
                  className="text-amber-700 dark:text-amber-300 hover:text-orange-600 underline decoration-amber-500/50 underline-offset-4 font-semibold transition-colors"
                >
                  Phoenix
                </a>{" "}
                — an autonomous fire-detection and suppression robot — brought together ROS 2,
                computer vision, and embedded systems into one real, working machine.
              </p>
              <p>
                Since 2023 I've also contributed to large-scale AI model training as a freelance
                data trainer and annotator, and I compete in ICPC-style competitive programming.
                Numbers don't lie — and neither does well-engineered work.
              </p>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-3.5">
              {facts.map((f) => (
                <Tilt3DCard
                  key={f.label}
                  maxTilt={6}
                  reticles={false}
                  className="card-dark card-dark-hover rounded-xl px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                      <f.icon size={17} className="text-amber-700 dark:text-amber-400" />
                    </div>
                    <div>
                      <div className="font-mono2 text-[10px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
                        {f.label}
                      </div>
                      <div className="text-sm text-stone-900 dark:text-stone-100 font-semibold">
                        {f.value}
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <p className="mt-6 font-mono2 text-xs text-stone-500 dark:text-stone-400">
              {education.degree} · {education.school} · {education.detail}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
