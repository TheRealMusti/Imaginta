"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HorizonDivider } from "@/components/ui/HorizonDivider";
import { AmbientCurrent } from "@/components/ui/AmbientCurrent";

/* ─────────────────────────────────────────────────────────────
   IMAGINTA HERO — "The Warm Studio"
   Liquid amber on near-black void.
   Cinematic first-visit entry. Asymmetric editorial layout.
   Warm canvas particles replace cold blue network graph.
   ───────────────────────────────────────────────────────────── */

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ── Headline words for staggered word-by-word reveal ──────────
const HEADLINE_LINE1 = ["We", "design"];
const HEADLINE_LINE2 = ["digital", "futures."];

// ── Trust line rotation ───────────────────────────────────────
const TRUST_LINES = [
  "Brand · Product · Code — all under one roof",
  "96% client retention across 14-month engagements",
  "Brussels studio · worldwide partnerships",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  const [revealed, setRevealed] = useState(false);
  const [trustIndex, setTrustIndex] = useState(0);
  const [isFirstVisit] = useState(() => {
    if (typeof window === "undefined") return true;
    return !sessionStorage.getItem("imaginta-hero-played");
  });

  // ── 3D tilt for CTA button ────────────────────────────────
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  const handleBtnMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  };



  // ── Entry sequence trigger ────────────────────────────────
  useEffect(() => {
    const delay = isFirstVisit ? 200 : 0;
    const t = setTimeout(() => {
      setRevealed(true);
      sessionStorage.setItem("imaginta-hero-played", "true");
    }, delay);
    return () => clearTimeout(t);
  }, [isFirstVisit]);

  // ── Trust line rotation ───────────────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setTrustIndex((i) => (i + 1) % TRUST_LINES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // ── Word reveal variants ──────────────────────────────────
  const wordVariant = (delay: number, isItalic = false) => ({
    hidden: { opacity: 0, y: 22, filter: isItalic ? "blur(8px)" : "blur(5px)" },
    visible: {
      opacity: 1, y: 0, filter: "blur(0px)",
      transition: {
        duration: isItalic ? 0.75 : 0.55,
        ease: EASE,
        delay,
      },
    },
  });

  const fadeVar = (delay: number) => ({
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.6, ease: EASE, delay },
    },
  });

  const baseDelay = isFirstVisit ? 0.9 : 0;

  return (
    <section
      ref={sectionRef}
      id="home"
      data-atmosphere="hero"
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
      style={{ background: "var(--color-void)" }}
      aria-label="Hero"
    >
      {/* ── Ambient Current Background ── */}
      <AmbientCurrent />



      {/* ── Vignette ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 48% 48%, transparent 45%, hsl(var(--hue-void) var(--sat-void) 2% / 0.40) 100%)",
        }}
      />

      {/* ── STATUS BAR — upper left, detached ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, ease: "easeInOut", delay: baseDelay + 0.4 }}
        className="absolute top-8 left-8 z-20 flex items-center gap-3 pointer-events-none"
        aria-label="Studio status"
      >
        <span className="relative flex h-2 w-2">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ background: "var(--color-status-online)" }}
          />
          <span
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ background: "var(--color-status-online)" }}
          />
        </span>
        <span
          className="text-[10px] font-medium tracking-[0.14em] uppercase select-none"
          style={{ color: "var(--color-text-metadata)" }}
        >
          Available for new projects
        </span>
        <span
          className="text-[10px] select-none"
          style={{ color: "var(--color-text-ghost)" }}
        >
          · Brussels, BE
        </span>
      </motion.div>

      {/* ── MAIN CONTENT — asymmetric, lower-left gravity ── */}
      <div className="flex-1 flex items-center relative z-10">
        <div
          className="w-full mx-auto"
          style={{
            maxWidth: "var(--container-max, 1200px)",
            padding: "0 var(--container-padding, 48px)",
            paddingTop: "140px",
            paddingBottom: "80px",
          }}
        >
          {/* ── KICKER ── */}
          <motion.div
            variants={fadeVar(baseDelay + 0.3)}
            initial="hidden"
            animate={revealed ? "visible" : "hidden"}
            className="flex items-center gap-2 mb-8"
          >
            <span
              className="text-[10px] font-medium tracking-[0.16em] uppercase"
              style={{ color: "hsl(var(--hue-accent) var(--sat-accent) 55% / 0.60)" }}
            >
              Creative Digital Agency
            </span>
            <span
              className="inline-block w-12 h-px"
              style={{
                background:
                  "linear-gradient(90deg, hsl(var(--hue-accent) var(--sat-accent) 55% / 0.30), transparent)",
              }}
            />
          </motion.div>

          {/* ── HEADLINE — word by word with blur focus ── */}
          <h1
            className="font-serif leading-[0.95] tracking-[-0.04em]"
            style={{
              fontSize: "clamp(44px, 7.5vw, 88px)",
              color: "var(--color-text-primary)",
              maxWidth: 760,
              marginLeft: "-3px",
              marginBottom: "clamp(24px, 3vw, 36px)",
            }}
          >
            {/* Line 1 */}
            <span className="block">
              {HEADLINE_LINE1.map((word, i) => (
                <motion.span
                  key={word}
                  variants={wordVariant(baseDelay + 0.7 + i * 0.08)}
                  initial="hidden"
                  animate={revealed ? "visible" : "hidden"}
                  className="inline-block mr-[0.22em]"
                >
                  {word}
                </motion.span>
              ))}
            </span>

            {/* Line 2 — italic contrast */}
            <span className="block">
              {HEADLINE_LINE2.map((word, i) => (
                <motion.span
                  key={word}
                  variants={wordVariant(
                    baseDelay + 0.7 + (HEADLINE_LINE1.length + i) * 0.08 + (i === HEADLINE_LINE2.length - 1 ? 0.12 : 0),
                    true
                  )}
                  initial="hidden"
                  animate={revealed ? "visible" : "hidden"}
                  className="inline-block mr-[0.22em]"
                  style={{
                    fontStyle: "italic",
                    fontWeight: 400,
                    color: "rgba(var(--color-text-primary-raw, 245 242 237) / 0.38)",
                    opacity: undefined,
                  }}
                >
                  <span style={{ color: "var(--color-text-tertiary)" }}>
                    {word}
                  </span>
                </motion.span>
              ))}
            </span>
          </h1>

          {/* ── TWO-COLUMN: body + CTA ── */}
          <div className="flex flex-col md:flex-row md:items-end gap-10 md:gap-16">

            {/* Body text */}
            <motion.p
              variants={fadeVar(baseDelay + 1.45)}
              initial="hidden"
              animate={revealed ? "visible" : "hidden"}
              style={{
                fontSize: "clamp(14px, 1.2vw, 16px)",
                color: "var(--color-text-secondary)",
                lineHeight: 1.75,
                maxWidth: 420,
              }}
            >
              Brand, product, code, and AI — engineered as one system for
              businesses that refuse to blend in.
            </motion.p>

            {/* CTA cluster */}
            <motion.div
              variants={fadeVar(baseDelay + 1.7)}
              initial="hidden"
              animate={revealed ? "visible" : "hidden"}
              className="flex flex-col gap-4 flex-shrink-0"
            >
              {/* Primary CTA — 3D tilt */}
              <div className="relative w-fit group/wrap">
                {/* Breathing aura */}
                <div
                  className="absolute inset-0 rounded-[var(--radius-pill)] pointer-events-none"
                  style={{
                    animation: "heroButtonAura 4.5s ease-in-out infinite",
                    background:
                      "hsl(var(--hue-accent) var(--sat-accent) 55% / 0)",
                  }}
                />

                <motion.a
                  ref={btnRef}
                  href="#contact"
                  onMouseMove={handleBtnMouseMove}
                  onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    transformPerspective: 800,
                    padding: "13px 28px",
                    borderRadius: "var(--radius-pill)",
                    background: "hsl(var(--hue-accent) var(--sat-accent) 55%)",
                    color: "var(--color-void)",
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                    border: "none",
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.08 }}
                  className="relative inline-flex items-center gap-3 overflow-hidden select-none cursor-pointer group/btn"
                >
                  <span style={{ transform: "translateZ(20px)" }} className="relative z-10 flex items-center gap-2">
                    Start a project
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      style={{ color: "var(--color-void)" }}
                    />
                  </span>

                  {/* Shimmer sweep */}
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover/btn:translate-x-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none" />

                  {/* Hover brighten */}
                  <span className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: "hsl(var(--hue-accent) var(--sat-accent) 62%)",
                      borderRadius: "inherit",
                    }}
                  />
                </motion.a>
              </div>

              {/* Ghost CTA */}
              <motion.a
                href="#work"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 group/ghost w-fit"
                style={{
                  fontSize: 13,
                  fontWeight: 400,
                  color: "var(--color-text-tertiary)",
                  textDecoration: "none",
                  position: "relative",
                  paddingBottom: 2,
                  letterSpacing: "0.01em",
                }}
              >
                View our work
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover/ghost:translate-x-0.5 group-hover/ghost:-translate-y-0.5"
                />
                {/* Underline grow */}
                <span
                  className="absolute bottom-0 left-0 h-px w-0 group-hover/ghost:w-full transition-all duration-300"
                  style={{
                    background:
                      "hsl(var(--hue-accent) var(--sat-accent) 55% / 0.25)",
                  }}
                />
              </motion.a>
            </motion.div>
          </div>

          {/* ── TRUST LINE ── */}
          <motion.div
            variants={fadeVar(baseDelay + 2.0)}
            initial="hidden"
            animate={revealed ? "visible" : "hidden"}
            className="flex items-center gap-5 mt-14"
          >
            <div
              className="h-px flex-1 max-w-[56px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, hsl(var(--hue-accent) var(--sat-accent) 55% / 0.08))",
              }}
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={trustIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-[11px] font-medium tracking-[0.08em]"
                style={{ color: "var(--color-text-ghost)" }}
              >
                {TRUST_LINES[trustIndex]}
              </motion.span>
            </AnimatePresence>
            <div
              className="h-px flex-1 max-w-[56px]"
              style={{
                background:
                  "linear-gradient(90deg, hsl(var(--hue-accent) var(--sat-accent) 55% / 0.08), transparent)",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <motion.div
        variants={fadeVar(baseDelay + 2.2)}
        initial="hidden"
        animate={revealed ? "visible" : "hidden"}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10"
        aria-hidden="true"
      >
        <div
          className="w-px h-5"
          style={{
            background: "hsl(var(--hue-accent) var(--sat-accent) 55% / 0.15)",
            animation: "scrollCueDrift 2s ease-in-out infinite",
          }}
        />
        <span
          className="text-[9px] font-medium tracking-[0.14em] uppercase"
          style={{ color: "var(--color-text-whisper)" }}
        >
          Scroll
        </span>
      </motion.div>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes heroButtonAura {
          0%, 100% { box-shadow: 0 0 0px hsl(var(--hue-accent) var(--sat-accent) 55% / 0); }
          50% { box-shadow: 0 0 20px hsl(var(--hue-accent) var(--sat-accent) 55% / 0.04); }
        }
        @keyframes scrollCueDrift {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes heroButtonAura { 0%, 100% { box-shadow: none; } }
          @keyframes scrollCueDrift { 0%, 100% { transform: none; } }
        }
      `}</style>

      <HorizonDivider />
    </section>
  );
}