"use client";

import { motion } from "framer-motion";
import { GitBranch, Link, Send, Mail, Heart, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span className="font-semibold text-white">Srijanabh</span>
            <span className="text-cyan-300">Bharadwaj</span>
            <span className="h-4 w-px bg-white/10" />
            <span>ML Engineer • AI Researcher • Full-Stack Dev</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:srijanabh09@gmail.com"
              aria-label="Email"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="tel:+919365081319"
              aria-label="Phone"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
            >
              <Phone className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/SrijanabhBharadwaj"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
            >
              <GitBranch className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/SrijanabhBharadwaj"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
            >
              <Link className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-all hover:border-cyan-400/40 hover:text-cyan-300 hover:bg-cyan-400/10"
            >
              <Send className="h-5 w-5" />
            </a>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <span>© {currentYear}</span>
            <span className="h-4 w-px bg-white/10 mx-2" />
            <span>Built with</span>
            <Heart className="h-3.5 w-3.5 text-red-400" />
            <span>using Next.js, Tailwind & Framer Motion</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}