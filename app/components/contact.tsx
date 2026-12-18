"use client";

import { motion } from "framer-motion";
import { Mail, GitBranch, Link, Send, ArrowRight, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const contactLinks = [
  { label: "Email", href: "mailto:srijanabh09@gmail.com", icon: Mail, color: "from-cyan-400 to-blue-400", description: "srijanabh09@gmail.com" },
  { label: "Phone", href: "tel:+919365081319", icon: Phone, color: "from-emerald-400 to-teal-400", description: "+91-93650-81319" },
  { label: "GitHub", href: "https://github.com/SrijanabhBharadwaj", icon: GitBranch, color: "from-slate-400 to-slate-600", external: true, description: "github.com/SrijanabhBharadwaj" },
  { label: "LinkedIn", href: "https://linkedin.com/in/SrijanabhBharadwaj", icon: Link, color: "from-blue-500 to-blue-700", external: true, description: "linkedin.com/in/SrijanabhBharadwaj" },
  { label: "Location", href: "#", icon: MapPin, color: "from-orange-400 to-red-400", description: "Guwahati, Assam, India" },
  { label: "Availability", href: "#", icon: Clock, color: "from-violet-400 to-purple-400", description: "Open to ML/AI roles" },
];

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
    setTimeout(() => setFormState("idle"), 3000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-20 lg:py-28 px-6 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-cyan-300 tracking-[0.1em] uppercase">
            Get in Touch
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white">
            Let's build
            <span className="block text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text">
              something great
            </span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-slate-400">
            Open to ML Engineer, AI Researcher, and Software Developer roles.
            Currently a Software Developer Intern at Littlebox India.
            Feel free to reach out for collaborations or opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid gap-8 lg:grid-cols-2"
        >
          <div className="space-y-3">
            {contactLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
                  whileHover={{ x: 4 }}
                  className={cn(
                    "group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4",
                    "transition-all hover:border-cyan-400/30 hover:bg-white/10"
                  )}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `linear-gradient(to bottom right, ${link.color.replace("from-", "").replace(" to-", ", ")})` }}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-white">{link.label}</span>
                    <p className="text-xs text-slate-400">{link.description}</p>
                  </div>
                  {link.external && <ArrowRight className="ml-auto h-4 w-4 text-slate-500 group-hover:text-cyan-300 transition-colors" />}
                </motion.a>
              );
            })}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-cyan-400/30"
          >
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-200">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-200">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-slate-200">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                  placeholder="Collaboration, Opportunity, or Just Hello"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400/40 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-colors resize-none"
                  placeholder="What's on your mind?"
                />
              </div>
              <button
                type="submit"
                disabled={formState === "submitting"}
                className="group w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-medium text-slate-950 shadow-[0_10px_30px_rgba(59,130,246,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(59,130,246,0.45)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {formState === "submitting" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending...
                  </>
                ) : formState === "success" ? (
                  <>
                    <span className="h-4 w-4 text-white">✓</span>
                    Sent!
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}