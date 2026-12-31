"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import GooeyNav, { type GooeyNavItem } from "@/components/GooeyNav";
import {
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "@/components/icons";

const links = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#stack", label: "Stack", id: "stack" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;

const gooeyItems: GooeyNavItem[] = links.map(({ label, href }) => ({
  label,
  href,
}));

const iconButton =
  "inline-flex h-8 w-8 items-center justify-center rounded-md border border-line/70 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-line hover:text-foreground";

const activeLink = "bg-slate-900/[0.04] text-foreground dark:bg-white/[0.06]";
const inactiveLink = "text-muted hover:text-foreground";

const THEME_EVENT = "portfolio:themechange";

const subscribeTheme = (onChange: () => void) => {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

const getThemeSnapshot = () =>
  document.documentElement.classList.contains("dark");

const getServerThemeSnapshot = () => true;

export function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const ids = links.map((link) => link.id);

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 8) {
        setActive(ids[ids.length - 1]);
        return;
      }

      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage may be unavailable in private contexts; the toggle still works.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const handleNavChange = useCallback((index: number) => {
    const link = links[index];
    if (!link) return;
    const el = document.getElementById(link.id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const activeIndex = Math.max(
    0,
    links.findIndex((link) => link.id === active)
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line/50 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <a
          href="#home"
          aria-label="Sriii — home"
          className="inline-flex items-baseline text-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
        >
          Sriii<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex md:items-center">
          <GooeyNav
            items={gooeyItems}
            activeIndex={activeIndex}
            onChange={handleNavChange}
            theme={isDark ? "dark" : "light"}
            size="sm"
            frame={true}
            particleCount={12}
            spread={40}
            animationTime={500}
            gooeyness={0.45}
            wobble={0.35}
            hoverEffect={true}
          />
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/SrijanabhBharadwaj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconButton}
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/SrijanabhBharadwaj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconButton}
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={iconButton}
          >
            <SunIcon className="hidden h-4 w-4 dark:block" />
            <MoonIcon className="h-4 w-4 dark:hidden" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`${iconButton} md:hidden`}
          >
            {open ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line/60 bg-background/95 backdrop-blur-md md:hidden"
        >
          <nav
            className="mx-auto flex max-w-5xl flex-col px-3 py-2"
            aria-label="Mobile"
          >
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm transition-colors ${
                    isActive ? activeLink : inactiveLink
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}