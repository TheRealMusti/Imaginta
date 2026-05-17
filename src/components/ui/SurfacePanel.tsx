"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SurfacePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const SurfacePanel = ({ children, className, ...props }: SurfacePanelProps) => {
  return (
    <div
      {...props}
      className={cn(
        "group relative overflow-hidden rounded-sm cursor-pointer",
        "bg-[color:var(--color-glass-fill)] backdrop-blur-xl",
        "border border-[color:var(--color-border-hairline)]",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:bg-[color:var(--color-glass-fill-hover)] hover:border-[color:var(--color-border-accent)]",
        className
      )}
      style={{
        boxShadow: "var(--shadow-surface-bevel)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-surface-bevel-hover)";
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-surface-bevel)";
        props.onMouseLeave?.(e);
      }}
    >
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
