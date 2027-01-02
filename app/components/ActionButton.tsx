"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { CheckIcon } from "@/components/icons";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type ActionButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  external?: boolean;
  copyText?: string;
  successLabel?: string;
  success?: boolean;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  className?: string;
  icon?: ReactNode;
  disabled?: boolean;
  ariaLabel?: string;
};

export default function ActionButton({
  children,
  variant = "primary",
  href,
  external = false,
  copyText,
  successLabel,
  success,
  onClick,
  type = "button",
  className,
  icon,
  disabled = false,
  ariaLabel,
}: ActionButtonProps) {
  const [internalSuccess, setInternalSuccess] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const showSuccess = useCallback(() => {
    setInternalSuccess(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setInternalSuccess(false), 2400);
  }, []);

  const isSuccess = success ?? internalSuccess;
  const resolvedSuccessLabel =
    successLabel ?? (copyText ? `Copied ${copyText}` : "Done");

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (copyText) {
      event.preventDefault();
      void copyToClipboard(copyText);
      if (success === undefined) showSuccess();
      return;
    }

    onClick?.(event);
    if (event.defaultPrevented) return;
    if (success === undefined) showSuccess();
  };

  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-[14px] leading-[1.4] font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    isSuccess
      ? "bg-ink text-canvas hover:bg-ink"
      : variant === "primary"
        ? "bg-action text-canvas hover:bg-action/90 active:bg-action/80"
        : "border border-structure bg-transparent text-ink hover:bg-ink/10",
    className
  );

  const content = (
    <>
      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">
        {isSuccess ? <CheckIcon className="h-4 w-4" /> : icon}
      </span>
      <span aria-live="polite" className="whitespace-nowrap">
        {isSuccess ? resolvedSuccessLabel : children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        className={classes}
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
      onClick={handleClick}
    >
      {content}
    </button>
  );
}
