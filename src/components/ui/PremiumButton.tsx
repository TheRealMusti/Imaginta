"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PremiumButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  /** Render as an anchor link instead of a button */
  href?: string;
  /** Visual size variant */
  size?: "default" | "lg";
}

/**
 * PremiumButton — Soft Violet Ghost
 *
 * Transparent background with a sharp 1px accent border and accent text.
 * On hover: fills with a highly transparent accent-dim, text shifts to pure white.
 * Uses the signature silky cubic-bezier for all transitions.
 */
export const PremiumButton = ({
  children,
  className,
  href,
  size = "default",
  ...props
}: PremiumButtonProps) => {
  const classes = cn(
    "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden",
    "bg-transparent border border-[color:var(--color-border-accent-strong)]",
    "text-[color:var(--color-accent)] font-sans font-bold uppercase",
    "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "hover:bg-[color:var(--color-accent-dim)] hover:text-[color:var(--color-text-primary)]",
    "hover:border-[color:var(--color-accent)]",
    "focus-visible:outline-[color:var(--color-border-focus)]",
    "active:scale-[0.98]",
    size === "lg"
      ? "px-10 py-5 text-[11px] tracking-[0.2em] rounded-sm"
      : "px-7 py-3.5 text-[10px] tracking-[0.2em] rounded-sm",
    className
  );

  const innerContent = (
    <>
      {/* Hover fill sweep */}
      <span
        className="absolute inset-0 -translate-x-full bg-[color:var(--color-accent-dim)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 pointer-events-none"
        aria-hidden
      />
      {/* Inner highlight bevel */}
      <span
        className="absolute inset-0 pointer-events-none"
        style={{ boxShadow: "var(--shadow-surface-bevel)" }}
        aria-hidden
      />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileTap={{ scale: 0.98 }}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      whileTap={{ scale: 0.98 }}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {innerContent}
    </motion.button>
  );
};
