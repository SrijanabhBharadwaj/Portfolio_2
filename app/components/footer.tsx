import { personal } from "@/data/personal";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

const secondaryLink =
  "inline-flex items-center gap-2 rounded-lg border border-line/70 px-3.5 py-2 text-sm text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-line hover:text-foreground";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Contact
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Let&apos;s connect
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Open to software engineering, ML, and research opportunities. The
            fastest way to reach me is email.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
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
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} Srijanabh Bharadwaj</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUpRightIcon className="h-3 w-3 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}