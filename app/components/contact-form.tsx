"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import ActionButton from "@/components/ActionButton";
import { MailIcon } from "@/components/icons";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    formRef.current?.reset();
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setSent(false), 2400);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-structure bg-surface p-6"
    >
      <p className="text-[14px] leading-[1.4] font-semibold uppercase tracking-[0.14em] text-ink-muted">
        Send a note
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-[14px] leading-[1.4] font-medium text-ink-muted">
          Name
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full rounded-lg border border-structure bg-transparent px-4 py-2 text-[18px] leading-[1.6] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-2 text-[14px] leading-[1.4] font-medium text-ink-muted">
          Email
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-structure bg-transparent px-4 py-2 text-[18px] leading-[1.6] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-[14px] leading-[1.4] font-medium text-ink-muted">
        Message
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell me a little about the role or project."
          className="w-full resize-none rounded-lg border border-structure bg-transparent p-4 text-[18px] leading-[1.6] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
        />
      </label>

      <div className="pt-2">
        <ActionButton
          type="submit"
          success={sent}
          successLabel="Sent"
          icon={<MailIcon className="h-4 w-4" />}
        >
          Send message
        </ActionButton>
      </div>
    </form>
  );
}
