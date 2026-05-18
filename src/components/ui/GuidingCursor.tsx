"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/* ── Lighter spring — faster response, less oscillation ── */
const SPRING = { stiffness: 250, damping: 25, mass: 0.3 };

const INTERACTIVE = 'a, button, [role="button"], [data-interactive]';
const FORM_FIELDS = "input, textarea, select, [contenteditable]";

export const GuidingCursor = () => {
  const [hidden, setHidden] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [isOverForm, setIsOverForm] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, SPRING);
  const springY = useSpring(cursorY, SPRING);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const timeout = setTimeout(() => setHidden(false), 0);
    document.documentElement.classList.add("has-custom-cursor");

    let overInteractive = false;
    let overForm = false;

    const onMove = (e: MouseEvent) => {
      setIsOnScreen(true);

      const el = e.target as HTMLElement;
      const formField = el?.closest?.(FORM_FIELDS);
      const interactive = el?.closest?.(INTERACTIVE);

      const nowForm = !!formField;
      if (nowForm !== overForm) {
        overForm = nowForm;
        setIsOverForm(nowForm);
      }

      const nowInteractive = !!interactive && !nowForm;
      if (nowInteractive !== overInteractive) {
        overInteractive = nowInteractive;
        setIsHovering(nowInteractive);
      }

      if (interactive && !formField) {
        const r = interactive.getBoundingClientRect();
        cursorX.set(e.clientX * 0.8 + (r.left + r.width / 2) * 0.2);
        cursorY.set(e.clientY * 0.8 + (r.top + r.height / 2) * 0.2);
      } else {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }
    };

    const onLeave = () => setIsOnScreen(false);
    const onEnter = () => setIsOnScreen(true);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      clearTimeout(timeout);
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [cursorX, cursorY]);

  if (hidden) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x: springX, y: springY }}
      animate={{ opacity: isOnScreen && !isOverForm ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* Dot — resting state */}
      <motion.div
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#2563EB]/60"
      />

      {/* Ring — interactive hover state */}
      <motion.div
        animate={{
          scale: isHovering ? 1 : 0.4,
          opacity: isHovering ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[#2563EB]/30"
      />
    </motion.div>
  );
};
