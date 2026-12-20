"use client";

import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ButtonExpandProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const ButtonExpand = ({
  text = "Get started",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: ButtonExpandProps) => {
  const content = (
    <>
      <span className="relative z-10 flex-1 truncate transition-colors duration-500 ease-out text-primary-foreground group-hover:text-secondary-foreground font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
        {text}
      </span>
      <div className="relative z-10 flex items-center justify-center size-8 rounded-full bg-secondary text-secondary-foreground transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="size-4" strokeWidth={1.75} />
      </div>
      <div className="absolute inset-0.5 z-0 overflow-hidden rounded-full pointer-events-none">
        <div className="h-full w-full rounded-full -translate-x-[calc(100%-2rem)] transition-transform duration-500 ease-out group-hover:translate-x-0 bg-secondary text-secondary-foreground" />
      </div>
    </>
  );

  const baseClasses = cn(
    "group relative inline-flex items-center gap-3 min-w-0 w-fit max-w-full py-1 pl-6 pr-1.5 text-sm rounded-full cursor-pointer bg-primary text-primary-foreground border border-border shadow-sm transition-all duration-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent",
    disabled && "opacity-60 cursor-not-allowed pointer-events-none",
    className
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  );
};

export default ButtonExpand;
