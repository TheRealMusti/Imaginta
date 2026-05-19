/**
 * Imaginta — Shared Motion Constants
 *
 * Centralised easing curve and animation primitives used across
 * every section and UI component. Import from here instead of
 * declaring per-file duplicates.
 */

/** Signature cubic-bezier: fast-out, smooth-land */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Standard viewport observer config (fire once, inset margin) */
export const VIEWPORT_ONCE = { once: true, margin: "-12%" } as const;

/** Reusable fade-in variant factory for Framer Motion */
export const fadeIn = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: EASE, delay },
  },
});
