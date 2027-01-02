import { research } from "@/data/research";

export function Research() {
  return (
    <section id="research" className="scroll-mt-16 border-t border-structure">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Publications
            </p>
            <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
              Research
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-[1.6] text-ink-muted">
            Peer-reviewed work across multimodal machine learning and clinical
            decision support.
          </p>
        </div>

        <div className="mt-8 grid gap-6">
          {research.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col gap-4 rounded-2xl border border-structure bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-ink/5"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-[18px] leading-[1.6] font-semibold tracking-tight text-ink">
                  {entry.title}
                </h3>
                <p className="text-[14px] leading-[1.4] font-semibold tracking-[0.08em] text-ink-muted">
                  {entry.year} · {entry.venue}
                </p>
              </div>

              <p className="text-[18px] leading-[1.6] text-ink-muted">
                {entry.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-structure px-2 py-2 text-[14px] leading-[1.4] text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
