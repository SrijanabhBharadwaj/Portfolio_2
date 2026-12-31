import { stackGroups } from "@/data/skills";

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 border-t border-line/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Toolbox
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Stack
          </h2>
        </div>

        <div className="mt-10 space-y-7">
          {stackGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-3 sm:grid-cols-[140px_1fr] sm:items-start"
            >
              <h3 className="pt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line/70 bg-surface/40 px-3 py-1.5 text-sm text-foreground/90 transition-all duration-200 hover:scale-[1.04] hover:border-line hover:bg-surface hover:text-foreground"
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