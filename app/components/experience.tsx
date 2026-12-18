"use client";

import { motion } from "framer-motion";
import { Briefcase, FlaskConical, Users, Code, Building } from "lucide-react";
import { cn } from "@/lib/utils";
import { experience, experienceTypeConfig } from "@/data/experience";

const typeConfig = {
  research: { icon: FlaskConical, color: "from-violet-400 to-purple-400", label: "Research" },
  engineering: { icon: Code, color: "from-cyan-400 to-blue-400", label: "Engineering" },
  leadership: { icon: Users, color: "from-emerald-400 to-teal-400", label: "Leadership" },
  education: { icon: Building, color: "from-amber-400 to-orange-400", label: "Professional" },
};

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-cyan-300 tracking-[0.1em] uppercase">
            Experience
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white">
            Professional
            <span className="block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
              journey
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

          <div className="space-y-8">
            {experience.map((exp, i) => {
              const config = typeConfig[exp.type as keyof typeof typeConfig];
              const Icon = config.icon;
              return (
                <motion.div
                  key={`${exp.role}-${exp.company}-${i}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/10 bg-[#0B0F19]">
                    <div className="h-3 w-3 rounded-full bg-gradient-to-br" style={{ background: `linear-gradient(to bottom right, ${config.color.replace("from-", "").replace(" to-", ", ")})` }} />
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-cyan-400/30 hover:bg-white/10">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-sm">
                          <span
                            className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                            style={{ background: `linear-gradient(to right, ${config.color.replace("from-", "").replace(" to-", ", ")})` }}
                          >
                            {config.label}
                          </span>
                          <span className="text-slate-500">{exp.period}</span>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold text-white">{exp.role}</h3>
                        <p className="mt-1 text-cyan-300 font-medium">{exp.company}</p>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <span>📍</span>
                          {exp.location}
                        </p>
                      </div>
                      <Icon className="shrink-0 h-8 w-8 text-slate-500" style={{ opacity: 0.4 }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}