import portraitImg from "@/assets/hero.webp";

const disciplines = [
  {
    title: "AI, machine learning, and data engineering",
    detail:
      "Google-certified Data Analyst, Microsoft DEPI Data Engineer, and Kaggle Bronze Medalist turning raw datasets into Azure pipelines and PyTorch ensembles.",
  },
  {
    title: "Robotics and embedded systems",
    detail:
      "Architect of Phoenix (ROS 2, Nav2, SLAM, LiDAR — 8th Place at Egypt AI & IoT Challenge 2026), EgSA STM32/RTOS trainee, and Siemens PLC programmer.",
  },
  {
    title: "Cybersecurity and digital hardware",
    detail:
      "Cyber Security Track Computer Engineer implementing FPGA Post-Quantum Cryptography (CRYSTALS-Kyber in Verilog) with ISC2 and UMD hardware security credentials.",
  },
];

const facts = [
  { label: "Location", value: "Giza, Egypt" },
  { label: "Education", value: "King Salman International University (GPA 3.513)" },
  { label: "Languages", value: "Arabic, English (C1)" },
  { label: "Recognition", value: "ICPC finalist, Kaggle Bronze Medalist" },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait column */}
          <figure className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded border border-black/10 dark:border-white/10 bg-[#eaeae3] dark:bg-[#13161d] aspect-[4/5]">
              <img
                src={portraitImg}
                alt="Portrait of Bassel Elbahnasy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs text-[#5a5d64] dark:text-[#8e95a2]">
              <span>Bassel Elbahnasy</span>
              <span className="font-mono2">KSIU, Class of 2026</span>
            </figcaption>
          </figure>

          {/* Narrative and disciplines column */}
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141517] dark:text-[#efece6]">
              Engineering across hardware, data, and security
            </h2>

            <p className="mt-5 max-w-[65ch] text-base text-[#3f4248] dark:text-[#b5bac4] leading-relaxed">
              I am a Computer Engineering student (Cyber Security Track) at{" "}
              <strong className="font-semibold text-[#141517] dark:text-[#efece6]">
                King Salman International University
              </strong>
              , graduating in 2026 with a 3.513 GPA. My work sits where physical systems meet
              software — from autonomous robots like{" "}
              <a
                href="#phoenix"
                className="text-[#1b3b6f] dark:text-[#c9a04f] underline underline-offset-4 hover:opacity-80"
              >
                Phoenix
              </a>{" "}
              and Verilog post-quantum accelerators to cloud data pipelines and large-scale AI
              training since 2023.
            </p>

            {/* Hairline-separated discipline list */}
            <div className="mt-10 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
              {disciplines.map((item) => (
                <div key={item.title} className="py-5 grid sm:grid-cols-12 gap-2 sm:gap-6">
                  <h3 className="sm:col-span-4 font-display text-sm sm:text-base font-semibold text-[#141517] dark:text-[#efece6]">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-8 text-sm text-[#5a5d64] dark:text-[#9aa1ae] leading-relaxed max-w-[60ch]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Concise facts definition list */}
            <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-[#5a5d64] dark:text-[#8e95a2]">{fact.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#141517] dark:text-[#efece6]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
