import { personal } from "@/data/personal";
import ActionButton from "@/components/ActionButton";
import { ContactForm } from "@/components/contact-form";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-16 border-t border-structure">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Contact
              </p>
              <h2 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em]">
                Let&apos;s connect
              </h2>
            </div>

            <p className="max-w-md text-[18px] leading-[1.6] text-ink-muted">
              Open to software engineering, ML, and research opportunities. The
              fastest way to reach me is email.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <ActionButton
                copyText={personal.email}
                icon={<MailIcon className="h-4 w-4" />}
                successLabel={`Copied ${personal.email}`}
              >
                {personal.email}
              </ActionButton>
              <ActionButton
                href={personal.github}
                external
                variant="secondary"
                icon={<GitHubIcon className="h-4 w-4" />}
                successLabel="Opening GitHub"
              >
                GitHub
              </ActionButton>
              <ActionButton
                href={personal.linkedin}
                external
                variant="secondary"
                icon={<LinkedInIcon className="h-4 w-4" />}
                successLabel="Opening LinkedIn"
              >
                LinkedIn
              </ActionButton>
            </div>
          </div>

          <ContactForm />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-structure pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[14px] leading-[1.4] text-ink-muted">
            © {year} Srijanabh Bharadwaj
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[14px] leading-[1.4] font-medium text-ink-muted transition-colors duration-200 hover:text-ink"
          >
            Back to top
            <ArrowUpRightIcon className="h-4 w-4 -rotate-45" />
          </a>
        </div>
      </div>
    </footer>
  );
}
