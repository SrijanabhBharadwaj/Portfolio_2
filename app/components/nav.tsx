"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Menu, X, GitBranch, Link as LinkIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const navBlur = useTransform(scrollY, [0, 100], [0, 20]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#0B0F19]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(15,23,42,0.5)]"
            : "bg-transparent"
        )}
        style={{ opacity: navOpacity, backdropFilter: `blur(${navBlur}px)` }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex h-16 items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2"
            >
              <span className="text-xl font-semibold tracking-[-0.02em] text-white">
                Srijanabh
              </span>
              <span className="hidden sm:inline-block h-5 w-px bg-gradient-to-b from-cyan-400 to-violet-400" />
              <span className="text-xs font-medium text-cyan-300 tracking-[0.1em] uppercase">
                ML Engineer • AI Researcher
              </span>
            </motion.div>

            <div className="hidden md:flex md:items-center md:gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-violet-400 after:transition-all hover:after:w-full"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="hidden md:flex md:items-center md:gap-3">
              <a
                href="https://github.com/SrijanabhBharadwaj"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
              >
                <GitBranch className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/SrijanabhBharadwaj"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
              >
                <LinkIcon className="h-5 w-5" />
              </a>
            </div>

            <button
              className="md:hidden rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <motion.div
          className="md:hidden overflow-hidden bg-[#0B0F19]/95 backdrop-blur-xl border-t border-white/10"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isMobileMenuOpen ? "auto" : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-lg font-medium text-slate-200 transition-colors hover:text-cyan-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex gap-4">
              <a
                href="https://github.com/SrijanabhBharadwaj"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <GitBranch className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/SrijanabhBharadwaj"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <LinkIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.nav>

      <div className="h-16" aria-hidden="true" />
    </>
  );
}