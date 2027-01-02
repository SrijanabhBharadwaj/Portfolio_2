import { education } from "@/data/education";
import { experience, volunteering } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-structure"
    >
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Where I&apos;ve worked
            </p>
            <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
              Experience
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-[1.6] text-ink-muted">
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
                    <span className="text-ink-muted">· {item.organization}</span>
                  </h3>
                  {item.detail && (
                    <p className="max-w-2xl text-[18px] leading-[1.6] text-ink-muted">
                      {item.detail}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-row flex-wrap items-center gap-4 md:flex-col md:items-end md:gap-2">
                  <span className="text-[14px] leading-[1.4] font-semibold text-ink-muted">
                    {item.period}
                  </span>
                  <span className="text-[14px] leading-[1.4] text-ink-muted">
                    {item.location}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div id="education" className="mt-12 scroll-mt-16">
          <div className="flex flex-col gap-2 border-t border-structure pt-8">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Academic background
            </p>
            <h3 className="font-display text-[28px] md:text-[36px] leading-[1.1] font-semibold tracking-[-0.02em]">
              Education
            </h3>
          </div>

          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 rounded-2xl border border-structure bg-surface p-5 transition-colors duration-200 hover:bg-ink/5"
              >
                <h4 className="text-[16px] leading-[1.5] font-semibold tracking-tight text-ink">
                  {item.institution}
                </h4>
                <p className="text-[16px] leading-[1.5] text-ink-muted">
                  {item.credential}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] leading-[1.4] text-ink-muted">
                  <span className="font-semibold">{item.period}</span>
                  <span>{item.location}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div id="volunteering" className="mt-12 scroll-mt-16">
          <div className="flex flex-col gap-2 border-t border-structure pt-8">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Community
            </p>
            <h3 className="font-display text-[28px] md:text-[36px] leading-[1.1] font-semibold tracking-[-0.02em]">
              Volunteering &amp; Community Service
            </h3>
          </div>

          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {volunteering.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-3 rounded-2xl border border-structure bg-surface p-5 transition-colors duration-200 hover:bg-ink/5"
              >
                <div className="flex flex-col gap-1">
                  <h4 className="text-[16px] leading-[1.5] font-semibold tracking-tight text-ink">
                    {item.role}{" "}
                    <span className="text-ink-muted">
                      · {item.organization}
                    </span>
                  </h4>
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] leading-[1.4] text-ink-muted">
                    <span className="font-semibold">{item.period}</span>
                    <span>{item.location}</span>
                  </p>
                </div>
                {item.detail && (
                  <p className="text-[16px] leading-[1.5] text-ink-muted">
                    {item.detail}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
