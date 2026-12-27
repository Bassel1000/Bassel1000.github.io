import { motion } from "framer-motion";
import portraitImg from "@/assets/hero.webp";

const pillars = [
  {
    title: "Robotics & Embedded",
    text: "ROS 2, Nav2, SLAM, and STM32/RTOS systems built for physical reliability — led by Phoenix, 8th Place at Egypt AI & IoT Challenge 2026.",
  },
  {
    title: "AI & Data Systems",
    text: "Azure Data Factory pipelines, PyTorch vision models, and Kaggle Bronze-medal gradient boosting ensembles.",
  },
  {
    title: "Hardware & Security",
    text: "Post-quantum CRYSTALS-Kyber accelerators in Verilog RTL and NIST FIPS 203/204 desktop security software in Rust.",
  },
];

const credentials = [
  { label: "GPA", value: "3.513 / 4.0" },
  { label: "National", value: "8th · Egypt AI & IoT" },
  { label: "Competitive", value: "ICPC Finalist · Kaggle Bronze" },
  { label: "Location", value: "Giza, Egypt" },
];

export function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 border-b border-black/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Clean Frameless Portrait */}
          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="overflow-hidden rounded-2xl bg-[#f3f3f0] dark:bg-[#111114] aspect-[4/5]">
              <img
                src={portraitImg}
                alt="Portrait of Bassel Elbahnasy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3.5 flex items-center justify-between text-xs text-[#52525b] dark:text-[#71717a]">
              <span>Bassel Elbahnasy</span>
              <span className="font-mono2">KSIU · Class of 2026</span>
            </figcaption>
          </motion.figure>

          {/* Right: Calm Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="lg:col-span-8"
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#09090b] dark:text-[#fafafa]">
              Engineering across silicon, autonomous machines, and production AI.
            </h2>

            <div className="mt-6 space-y-4 max-w-[60ch] text-base text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
              <p>
                I&apos;m a Computer Engineering student (Cyber Security Track) at{" "}
                <span className="text-[#09090b] dark:text-[#fafafa] font-medium">
                  King Salman International University
                </span>
                , graduating in 2026. I work where physical hardware meets software — from
                autonomous fire-suppression robots and FPGA cryptography to cloud data pipelines.
              </p>
              <p>
                Trained across the Microsoft DEPI Data Engineering track, Commercial International
                Bank (CIB), and the Egyptian Space Agency (EgSA) embedded systems program, while
                contributing to large-scale AI model evaluation since 2023.
              </p>
            </div>

            {/* Clean 3-Column Focus Pillars (No Boxes, No Tag Clouds) */}
            <div className="mt-12 pt-10 border-t border-black/10 dark:border-white/10 grid sm:grid-cols-3 gap-8">
              {pillars.map((p) => (
                <div key={p.title}>
                  <h3 className="font-display text-base font-semibold text-[#09090b] dark:text-[#fafafa]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525b] dark:text-[#a1a1aa] leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet Horizontal Credential Line */}
            <dl className="mt-12 pt-8 border-t border-black/10 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {credentials.map((c) => (
                <div key={c.label}>
                  <dt className="font-mono2 text-[11px] text-[#71717a]">{c.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-[#09090b] dark:text-[#fafafa]">
                    {c.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
