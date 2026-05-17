"use client";

import React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// <HeavyText> — Previously applied scroll-parallax with spring physics.
// Now renders text natively — letting the browser's hardware-accelerated
// scroll handle positioning. Zero jitter, zero GPU overhead.
// ─────────────────────────────────────────────────────────────────────────────

interface HeavyTextProps {
  children: React.ReactNode;
  weight?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  className?: string;
}

export function HeavyText({
  children,
  as: Tag = "h2",
  className = "",
}: HeavyTextProps) {
  return <Tag className={className}>{children}</Tag>;
}

// ─────────────────────────────────────────────────────────────────────────────
// <HeavyTextBlock> — Renders as a static div. No parallax, no scale shift.
// ─────────────────────────────────────────────────────────────────────────────

interface HeavyTextBlockProps {
  children: React.ReactNode;
  weight?: number;
  scaleEffect?: boolean;
  className?: string;
}

export function HeavyTextBlock({
  children,
  className = "",
}: HeavyTextBlockProps) {
  return <div className={className}>{children}</div>;
}
