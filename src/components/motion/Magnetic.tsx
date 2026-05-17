"use client";

import { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// <MagneticWrapper> — Lightweight magnetic pull on interactive elements.
// Reduced physics: lower displacement, faster snap-back, lighter mass.
// ─────────────────────────────────────────────────────────────────────────────

interface MagneticWrapperProps {
  children: React.ReactNode;
  proximity?: number;
  maxDisplacement?: number;
  className?: string;
  as?: "div" | "button" | "a" | "span";
}

export function MagneticWrapper({
  children,
  proximity = 20,
  maxDisplacement = 6,
  className = "",
  as = "div",
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.3 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);

      const elementRadius = Math.max(rect.width, rect.height) / 2;
      const activationRadius = elementRadius + proximity;

      if (distance < activationRadius) {
        const factor = Math.min(1, (activationRadius - distance) / activationRadius);
        x.set((distX / activationRadius) * maxDisplacement * factor);
        y.set((distY / activationRadius) * maxDisplacement * factor);
      }
    },
    [proximity, maxDisplacement, x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </Component>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// <MagneticButton> — Pre-configured magnetic wrapper for buttons.
// ─────────────────────────────────────────────────────────────────────────────

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  intensity?: "subtle" | "medium" | "heavy";
}

export function MagneticButton({
  children,
  onClick,
  className = "",
  intensity = "subtle",
}: MagneticButtonProps) {
  const presets = {
    subtle: { proximity: 15, maxDisplacement: 4 },
    medium: { proximity: 20, maxDisplacement: 6 },
    heavy: { proximity: 25, maxDisplacement: 8 },
  };

  const config = presets[intensity];

  return (
    <MagneticWrapper
      as="button"
      proximity={config.proximity}
      maxDisplacement={config.maxDisplacement}
      className={className}
    >
      <span onClick={onClick}>{children}</span>
    </MagneticWrapper>
  );
}
