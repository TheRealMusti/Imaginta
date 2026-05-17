"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface PremiumLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * PremiumLink — Animated Bottom-Border
 *
 * No default underline. On hover, a Soft Violet bottom-border
 * expands from 0% to 100% width using the signature silky cubic-bezier.
 * Text shifts to pure white on hover.
 */
export const PremiumLink = ({
  children,
  className,
  ...props
}: PremiumLinkProps) => {
  return (
    <a
      {...props}
      className={cn(
        "group/link relative inline-flex items-center gap-2",
        "text-[color:var(--color-text-secondary)]",
        "hover:text-[color:var(--color-text-primary)]",
        "transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "cursor-pointer",
        className
      )}
    >
      <span className="relative">
        {children}
        {/* Animated bottom border — expands from left on hover */}
        <span
          className={cn(
            "absolute -bottom-px left-0 h-px w-0",
            "bg-[color:var(--color-accent)]",
            "transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "group-hover/link:w-full"
          )}
          aria-hidden
        />
      </span>
    </a>
  );
};
