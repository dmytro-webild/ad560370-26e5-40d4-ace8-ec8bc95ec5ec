"use client";

import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ButtonVariant = "primary" | "secondary" | "accent" | "glass" | "outline";

export interface ButtonExpandProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: ButtonVariant;
}

const ButtonExpand = ({
  text = "Get started",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
  variant = "primary",
}: ButtonExpandProps) => {
  const getVariantStyles = (v: ButtonVariant) => {
    switch (v) {
      case "secondary":
        return {
          container: "bg-secondary text-secondary-foreground border-border/80 hover:border-accent hover:shadow-lg",
          text: "text-secondary-foreground group-hover:text-primary-foreground",
          circle: "bg-primary text-primary-foreground",
          slide: "bg-primary text-primary-foreground",
        };
      case "accent":
        return {
          container: "bg-accent text-accent-foreground border-accent shadow-lg shadow-accent/25 hover:bg-accent/90 hover:border-accent",
          text: "text-accent-foreground font-bold group-hover:text-white",
          circle: "bg-black text-white",
          slide: "bg-black text-white",
        };
      case "glass":
        return {
          container: "bg-black/85 text-white border-white/40 backdrop-blur-md shadow-2xl hover:border-accent hover:bg-black/95",
          text: "text-white font-medium group-hover:text-black",
          circle: "bg-accent text-black",
          slide: "bg-accent text-black",
        };
      case "outline":
        return {
          container: "bg-card/80 text-foreground border-border/80 backdrop-blur-sm shadow-sm hover:border-accent hover:bg-card",
          text: "text-foreground group-hover:text-accent-foreground",
          circle: "bg-accent text-accent-foreground",
          slide: "bg-accent text-accent-foreground",
        };
      case "primary":
      default:
        return {
          container: "bg-primary text-primary-foreground border-border shadow-md hover:shadow-lg hover:border-accent",
          text: "text-primary-foreground font-semibold group-hover:text-secondary-foreground",
          circle: "bg-secondary text-secondary-foreground",
          slide: "bg-secondary text-secondary-foreground",
        };
    }
  };

  const styles = getVariantStyles(variant);

  const content = (
    <>
      <span
        className={cn(
          "relative z-10 flex-1 truncate transition-colors duration-500 ease-out font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]",
          styles.text
        )}
      >
        {text}
      </span>
      <div
        className={cn(
          "relative z-10 flex items-center justify-center size-8 rounded-full transition-transform duration-300 group-hover:rotate-45 shrink-0",
          styles.circle
        )}
      >
        <ArrowUpRight className="size-4" strokeWidth={2} />
      </div>
      <div className="absolute inset-0.5 z-0 overflow-hidden rounded-full pointer-events-none">
        <div
          className={cn(
            "h-full w-full rounded-full origin-right scale-x-0 opacity-0 transition-all duration-500 ease-out group-hover:scale-x-100 group-hover:opacity-100",
            styles.slide
          )}
        />
      </div>
    </>
  );

  const baseClasses = cn(
    "group relative inline-flex items-center gap-3 min-w-0 w-fit max-w-full py-1.5 pl-6 pr-1.5 text-sm rounded-full cursor-pointer border shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent active:scale-[0.98]",
    styles.container,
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
