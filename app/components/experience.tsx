import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-structure"
    >
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink/80">
              Where I&apos;ve worked
            </p>
            <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
              Experience
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-[1.6] text-ink/80">
            Research, engineering, and leadership roles across AI, space, and
            campus.
          </p>
        </div>

        <ol className="mt-8 flex flex-col gap-6">
          {experience.map((item) => (
            <li
              key={item.id}
              className="rounded-2xl border border-structure bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-ink/5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="text-[18px] leading-[1.6] font-semibold tracking-tight text-ink">
                    {item.role}{" "}
                    <span className="text-ink/80">· {item.company}</span>
                  </h3>
                  <p className="max-w-2xl text-[18px] leading-[1.6] text-ink/80">
                    {item.detail}
                  </p>
                </div>

                <div className="flex shrink-0 flex-row flex-wrap items-center gap-4 md:flex-col md:items-end md:gap-2">
                  <span className="text-[14px] leading-[1.4] font-semibold text-ink/80">
                    {item.period}
                  </span>
                  <span className="text-[14px] leading-[1.4] text-ink/80">
                    {item.location}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
