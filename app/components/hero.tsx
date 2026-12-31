import { personal } from "@/data/personal";
import {
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import PatternWaves from "@/components/PatternWaves";

const secondaryLink =
  "inline-flex items-center gap-2 rounded-lg border border-line/70 px-3.5 py-2 text-sm text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-line hover:text-foreground";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 invert opacity-70 dark:invert-0 dark:opacity-60"
      >
        <PatternWaves
          backgroundColor="#000000"
          color="#ffffff"
          cursorSize={50}
          cursorStrength={0.6}
          fade="edges"
          interactive
          preset="silk"
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pb-28 sm:pt-28">
        <div className="max-w-2xl">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-surface/60 px-3 py-1 text-xs font-medium text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 [animation-duration:2.4s]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for work
            </span>
          </div>

          <h1
            className="animate-fade-up mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            Hey, I&apos;m Sriii
          </h1>

          <p
            className="animate-fade-up mt-5 text-pretty text-base text-foreground/90 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            B.Tech CSE (AI &amp; ML) student at ASTU, Guwahati
            <span className="mx-1.5 text-muted">·</span>
            Software Engineer Intern at Littlebox India
          </p>

          <p
            className="animate-fade-up mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted"
            style={{ animationDelay: "240ms" }}
          >
            Building intelligent RAG systems, computer vision models, and clean
            full-stack applications.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-2.5"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            >
              <MailIcon className="h-4 w-4" />
              {personal.email}
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryLink}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryLink}
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryLink}
            >
              <FileTextIcon className="h-4 w-4" />
              CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}