import { featuredProjects, moreProjects } from "@/data/projects";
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
            <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Selected work
            </p>
            <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
              Projects
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-[1.6] text-ink-muted">
            A few things I&apos;ve built and researched across AI, vision, and
            the web.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col gap-4 rounded-2xl border border-structure bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-ink/5"
            >
              <h3 className="text-[18px] leading-[1.6] font-semibold tracking-tight text-ink">
                {project.title}
              </h3>

              {project.note && (
                <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  {project.note}
                </p>
              )}

              <p className="text-[18px] leading-[1.6] text-ink-muted">
                {project.description}
              </p>

              <div className="mt-auto flex flex-col gap-4 pt-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-structure px-2 py-2 text-[14px] leading-[1.4] text-ink-muted"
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

        {moreProjects.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center justify-between gap-4 border-t border-structure pt-6">
              <h3 className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                More Projects
              </h3>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {moreProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col gap-3 rounded-2xl border border-structure bg-surface p-5 transition-colors duration-200 hover:bg-ink/5"
                >
                  <div className="flex flex-col gap-1">
                    <h4 className="text-[16px] leading-[1.5] font-semibold tracking-tight text-ink">
                      {project.title}
                    </h4>
                    {project.note && (
                      <p className="text-[12px] leading-[1.4] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        {project.note}
                      </p>
                    )}
                  </div>

                  <p className="text-[14px] leading-[1.5] text-ink-muted">
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-1">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-structure px-2 py-1 text-[12px] leading-[1.4] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.source || project.live) && (
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[14px] leading-[1.4] font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
                        >
                          Source
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[14px] leading-[1.4] font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
                        >
                          Live
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
