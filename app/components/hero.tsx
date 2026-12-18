"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  GitBranch,
  Link,
  Mail,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { personal } from "@/data/personal";

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((current) => (current + 1) % personal.rotatingTitles.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.18),transparent_35%),radial-gradient(circle_at_70%_20%,_rgba(168,85,247,0.18),transparent_25%),linear-gradient(180deg,#0b0f19_0%,#0b0f19_35%,#101827_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(circle_at_center,black,transparent_85%)]" />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-16 pt-20 sm:px-8 lg:px-12">
        <div className="grid w-full gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              Available for AI product engineering and research-driven builds
            </div>

            <h1 className="text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl md:text-7xl">
              Srijanabh
              <span className="mt-2 block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
                Bharadwaj
              </span>
            </h1>

            <div className="mt-6 inline-flex min-h-[3.2rem] items-center rounded-full border border-cyan-400/20 bg-slate-950/60 px-4 py-2 text-lg font-medium text-slate-100 shadow-[0_0_30px_rgba(59,130,246,0.12)] backdrop-blur-sm sm:text-xl">
              <motion.span
                key={personal.rotatingTitles[titleIndex]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text font-semibold text-transparent"
              >
                {personal.rotatingTitles[titleIndex]}
              </motion.span>
            </div>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Computer Science engineer (B.Tech AI & ML, ASTU '28) specializing in computer vision,
              explainable AI, and full-stack intelligent applications. Combining deep technical
              expertise with a background in visual arts and community leadership.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-medium text-slate-950 shadow-[0_10px_30px_rgba(59,130,246,0.35)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                View projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-5 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/5"
              >
                <Mail className="h-4 w-4" />
                Contact
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/SrijanabhBharadwaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <GitBranch className="h-4 w-4" />
                </a>
                <a
                  href="https://linkedin.com/in/SrijanabhBharadwaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Link className="h-4 w-4" />
                </a>
              </div>
              <span>Guwahati, Assam • Open to ML/AI roles</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
