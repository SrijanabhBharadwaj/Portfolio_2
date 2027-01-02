import { stackGroups } from "@/data/skills";

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-16 border-t border-structure">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Toolbox
            </p>
            <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
              Stack
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-[1.6] text-ink-muted">
            The languages, models, and tools I reach for when building.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          {stackGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-4 border-t border-structure pt-6 md:grid-cols-[160px_1fr] md:items-start"
            >
              <h3 className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-structure px-2 py-2 text-[14px] leading-[1.4] text-ink-muted transition-colors duration-200 hover:bg-ink/10 hover:text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
