import { projects } from "@/data/projects";
import ActionButton from "@/components/ActionButton";
import { ArrowUpRightIcon } from "@/components/icons";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-structure"
    >
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink/80">
              Selected work
            </p>
            <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
              Projects
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-[1.6] text-ink/80">
            A few things I&apos;ve built and researched across AI, vision, and
            the web.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col gap-4 rounded-2xl border border-structure bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-ink/5"
            >
              <h3 className="text-[18px] leading-[1.6] font-semibold tracking-tight text-ink">
                {project.title}
              </h3>

              {project.note && (
                <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-ink/80">
                  {project.note}
                </p>
              )}

              <p className="text-[18px] leading-[1.6] text-ink/80">
                {project.description}
              </p>

              <div className="mt-auto flex flex-col gap-4 pt-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-structure px-2 py-2 text-[14px] leading-[1.4] text-ink/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(project.source || project.live) && (
                  <div className="flex flex-wrap items-center gap-4 border-t border-structure pt-4">
                    {project.source && (
                      <ActionButton
                        href={project.source}
                        external
                        variant="secondary"
                        icon={<ArrowUpRightIcon className="h-4 w-4" />}
                        successLabel="Opening source"
                      >
                        Source
                      </ActionButton>
                    )}
                    {project.live && (
                      <ActionButton
                        href={project.live}
                        external
                        variant="secondary"
                        icon={<ArrowUpRightIcon className="h-4 w-4" />}
                        successLabel="Opening live"
                      >
                        Live
                      </ActionButton>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
