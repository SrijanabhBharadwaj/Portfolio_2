import { projects } from "@/data/projects";
import { ArrowUpRightIcon } from "@/components/icons";
import BorderGlow from "@/components/BorderGlow";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-line/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Selected work
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Projects
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-relaxed text-muted sm:block">
            A few things I&apos;ve built and researched across AI, vision, and
            the web.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <BorderGlow
              key={project.id}
              className="h-full transition-transform duration-300 ease-out hover:-translate-y-1"
            >
              <article className="group flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                    {project.title}
                  </h3>
                  {project.source && (
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source on GitHub`}
                      className="shrink-0 rounded-md p-1.5 text-muted transition-colors duration-200 hover:text-foreground"
                    >
                      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>

                {project.note && (
                  <p className="mt-1.5 text-xs font-medium text-accent">
                    {project.note}
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line/70 px-2 py-0.5 text-xs text-muted transition-all duration-200 hover:scale-[1.04] hover:border-line hover:text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.source || project.live) && (
                    <div className="mt-4 flex items-center gap-4 border-t border-line/60 pt-4 text-xs">
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                        >
                          Source
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                        >
                          Live
                          <ArrowUpRightIcon className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  );
}
