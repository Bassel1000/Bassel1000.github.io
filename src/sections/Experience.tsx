import { experience } from "@/data/content";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#141517] dark:text-[#efece6]">
            Experience
          </h2>
          <p className="mt-4 max-w-[60ch] text-base text-[#3f4248] dark:text-[#b5bac4] leading-relaxed">
            Industry internships, national engineering programs, and freelance AI work across
            banking, cloud data engineering, technical support, and model evaluation.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
          {experience.map((item) => (
            <li
              key={`${item.role}-${item.period}`}
              className="py-8 grid lg:grid-cols-12 gap-4 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4">
                <p className="font-mono2 text-xs text-[#1b3b6f] dark:text-[#c9a04f]">
                  {item.period}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#5a5d64] dark:text-[#8e95a2]">
                  {item.org}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#141517] dark:text-[#efece6]">
                  {item.role}
                </h3>
                <ul className="mt-3 space-y-2 max-w-[65ch]">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-sm text-[#3f4248] dark:text-[#b5bac4] leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-px before:bg-[#1b3b6f] dark:before:bg-[#c9a04f]"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
