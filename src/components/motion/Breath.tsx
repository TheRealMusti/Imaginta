"use client";

import React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Breath — Previously ran infinite scale/glow loops.
// Now renders children statically. Zero continuous GPU cost.
// API preserved for compatibility.
// ─────────────────────────────────────────────────────────────────────────────

interface BreathProps {
  children: React.ReactNode;
  intensity?: number;
  duration?: number;
  delay?: number;
  pulseOpacity?: boolean;
  opacityRange?: [number, number];
  className?: string;
}

export function Breath({ children, className = "" }: BreathProps) {
  return <div className={className}>{children}</div>;
}

interface BreathGlowProps {
  children: React.ReactNode;
  intensity?: number;
  duration?: number;
  glowColor?: string;
  glowRadius?: number;
  className?: string;
}

export function BreathGlow({ children, className = "" }: BreathGlowProps) {
  return <div className={className}>{children}</div>;
}

interface BreathCanvasProps {
  children: React.ReactNode;
  intensity?: number;
  duration?: number;
  drift?: number;
  className?: string;
}

export function BreathCanvas({ children, className = "" }: BreathCanvasProps) {
  return <div className={className}>{children}</div>;
}
