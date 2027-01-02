"use client";

import { useCallback, useEffect, useState } from "react";
import GooeyNav, { type GooeyNavItem } from "@/components/GooeyNav";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { NAV_LINKS } from "@/data/navigation";
import { useScrollSpy } from "@/lib/useScrollSpy";

const NAV_IDS = NAV_LINKS.map((link) => link.href.slice(1));

const NAV_ITEMS: GooeyNavItem[] = NAV_LINKS.map((link) => ({
  label: link.label,
  href: link.href,
}));

export function Nav() {
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(NAV_IDS);
  const activeIndex = Math.max(0, NAV_IDS.indexOf(activeId));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleNavigate = useCallback((index: number) => {
    const link = NAV_LINKS[index];
    if (!link) return;

    const target = document.getElementById(link.href.slice(1));
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", link.href);
  }, []);

  return (
    <header className="glass-header sticky top-0 z-50 border-b border-structure">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <a
          href="#home"
          aria-label="Sriii - home"
          className="shrink-0 font-display text-[18px] leading-[1.6] font-semibold tracking-tight transition-opacity duration-200 hover:opacity-75"
        >
          Sriii<span className="text-structure">.</span>
        </a>

        <div className="hidden items-center md:flex">
          <GooeyNav
            items={NAV_ITEMS}
            activeIndex={activeIndex}
            onChange={handleNavigate}
            theme="light"
            color="#789575"
            activeTextColor="#E5E8CE"
            size="md"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-structure text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink/10 active:scale-[0.97] md:hidden"
        >
          {open ? (
            <CloseIcon className="h-4 w-4" />
          ) : (
            <MenuIcon className="h-4 w-4" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="glass-header border-t border-structure md:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={
                  link.href.slice(1) === activeId ? "page" : undefined
                }
                className="rounded-lg px-2 py-2 text-[14px] leading-[1.4] font-medium text-ink-muted transition-colors duration-200 hover:bg-ink/10 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
