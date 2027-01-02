import { personal } from "@/data/personal";
import { heroProfile } from "@/data/hero";
import ActionButton from "@/components/ActionButton";
import { HeroPhotoStack } from "@/components/HeroPhotoStack";
import PatternWaves from "@/components/PatternWaves";
import { FileTextIcon, MailIcon } from "@/components/icons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate scroll-mt-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <PatternWaves
          preset="silk"
          color="#789575"
          backgroundColor="#E5E8CE"
          fade="edges"
          interactive
          cursorSize={50}
          cursorStrength={0.6}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-5xl gap-8 px-6 py-12 md:grid-cols-[1fr_0.9fr] md:items-center md:gap-12 md:py-16">
        <div className="flex flex-col gap-6">
          <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Srijanabh Bharadwaj · AI &amp; ML · Web
          </p>

          <h1 className="font-display text-[40px] md:text-[72px] leading-[1.05] font-semibold tracking-[-0.02em] text-balance">
            {heroProfile.greeting}
          </h1>

          <p className="max-w-xl text-[18px] leading-[1.6] text-ink-muted">
            {heroProfile.roleLine}
            <span className="px-2 text-ink-muted">·</span>
            {heroProfile.roleDetail}
          </p>

          <p className="max-w-xl text-[18px] leading-[1.6] text-ink-muted">
            {heroProfile.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ActionButton
              copyText={personal.email}
              icon={<MailIcon className="h-4 w-4" />}
              successLabel={`Copied ${personal.email}`}
            >
              {personal.email}
            </ActionButton>
            <ActionButton
              href={personal.resumeUrl}
              external
              variant="secondary"
              icon={<FileTextIcon className="h-4 w-4" />}
              successLabel="CV ready"
            >
              Download CV
            </ActionButton>
          </div>
        </div>

        <HeroPhotoStack />
      </div>
    </section>
  );
}
