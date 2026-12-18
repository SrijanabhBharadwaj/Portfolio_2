"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Palette, Music } from "lucide-react";
import { cn } from "@/lib/utils";
import { education, achievements, educationTypeConfig } from "@/data/education";

const typeConfig = {
  degree: { icon: GraduationCap, color: "from-cyan-400 to-blue-400", label: "Degree" },
  school: { icon: BookOpen, color: "from-emerald-400 to-teal-400", label: "School" },
  creative: { icon: Palette, color: "from-violet-400 to-purple-400", label: "Creative Arts" },
};

const iconMap = {
  Award,
  BookOpen,
  Palette,
  GraduationCap,
  Music,
} as const;

export function Education() {
  return (
    <section id="education" className="py-20 lg:py-28 px-6 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-cyan-300 tracking-[0.1em] uppercase">
            Education
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white">
            Academic &
            <span className="block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
              creative background
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/50 via-blue-400/30 to-violet-400/50" />

          <div className="space-y-10">
            {education.map((edu, i) => {
              const config = typeConfig[edu.type as keyof typeof typeConfig];
              const Icon = config.icon;
              return (
                <motion.div
                  key={`${edu.degree}-${edu.institution}-${i}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/10 bg-[#0B0F19]">
                    <div className="h-3 w-3 rounded-full bg-gradient-to-br" style={{ background: `linear-gradient(to bottom right, ${config.color.replace("from-", "").replace(" to-", ", ")})` }} />
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-cyan-400/30 hover:bg-white/10">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-sm">
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                            style={{ background: `linear-gradient(to right, ${config.color.replace("from-", "").replace(" to-", ", ")})` }}
                          >
                            {config.label}
                          </span>
                          <span className="text-slate-500">{edu.period}</span>
                        </div>
                        <h3 className="mt-2 text-xl font-semibold text-white">{edu.degree}</h3>
                        <p className="mt-1 text-cyan-300 font-medium">{edu.institution}</p>
                        <p className="text-sm text-slate-500">{edu.location}</p>
                      </div>
                      <Icon className="shrink-0 h-10 w-10 text-slate-500" style={{ opacity: 0.4 }} />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">{edu.details}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.06 }}
                className={cn(
                  "rounded-2xl border border-white/10 bg-white/5 p-5 text-center",
                  "transition-all hover:border-cyan-400/30 hover:bg-white/10"
                )}
              >
                <div
                  className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br"
                  style={{ background: `linear-gradient(to bottom right, ${item.color.replace("from-", "").replace(" to-", ", ")})` }}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wide block mb-1">{item.label}</span>
                <span className="text-xl font-semibold text-white block">{item.value}</span>
                <span className="text-xs text-slate-500 mt-1 block">{item.note}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}