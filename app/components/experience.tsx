import { experience } from "@/data/experience";
import BorderGlow from "@/components/BorderGlow";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Where I&apos;ve worked
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Experience
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-relaxed text-muted sm:block">
            Hover a role to see a little more.
          </p>
        </div>

        <ol className="relative mt-10">
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-[3px] top-3 w-px bg-line/80"
          />

          {experience.map((item) => (
            <li key={item.id} className="group relative pb-5 pl-7 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-7 h-[7px] w-[7px] rounded-full border border-line bg-background transition-colors duration-300 group-hover:border-accent group-hover:bg-accent"
              />

              <BorderGlow intensityScale={0.7}>
                <div className="p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-base font-medium tracking-tight text-foreground">
                      {item.role}{" "}
                      <span className="text-muted">· {item.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-muted">{item.location}</p>

                  <div className="grid grid-rows-[1fr] transition-all duration-300 ease-out sm:grid-rows-[0fr] sm:group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-2 text-sm leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </BorderGlow>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
