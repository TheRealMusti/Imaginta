"use client";

import React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// GridGlow — Stripped down to static, performant grid lines.
// No cursor tracking, no radial gradients, no box-shadows.
// Pure 1px geometry. The grid is felt, not seen.
// ─────────────────────────────────────────────────────────────────────────────

interface GridGlowContainerProps {
  children: React.ReactNode;
  className?: string;
  options?: Record<string, unknown>;
}

export function GridGlowContainer({
  children,
  className = "",
}: GridGlowContainerProps) {
  return (
    <div className={`relative ${className}`}>
      {children}
    </div>
  );
}

// Hook preserved for API compatibility — now a no-op
export function useGridGlow() {
  return { current: null };
}

// ─────────────────────────────────────────────────────────────────────────────
// <GridLine> — A 1px architectural line. Static, clean, performant.
// ─────────────────────────────────────────────────────────────────────────────

interface GridLineProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function GridLine({
  orientation = "horizontal",
  className = "",
}: GridLineProps) {
  return (
    <div
      className={`
        ${orientation === "horizontal" ? "h-px w-full" : "w-px h-full"}
        bg-white/[0.03]
        ${className}
      `}
    />
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// <GridGlowOverlay> — Removed. Returns null for API compatibility.
// ─────────────────────────────────────────────────────────────────────────────

export function GridGlowOverlay() {
  return null;
}
