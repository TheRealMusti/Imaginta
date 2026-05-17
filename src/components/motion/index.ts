// ═══════════════════════════════════════════════════════════════════════════════
// IMAGINTA — Motion System (Minimalist Performance Pass)
// Lightweight, silky-ease animations. Zero continuous GPU loops.
// ═══════════════════════════════════════════════════════════════════════════════

// 1. FadeIn — Universal entrance animation (replaces all heavy springs)
export { FadeIn, FadeInGroup } from "./FadeIn";

// 2. Static Grid Lines — No glow, no cursor tracking
export {
  useGridGlow,
  GridGlowContainer,
  GridLine,
  GridGlowOverlay,
} from "./GridGlow";

// 3. Heavy Text — Now renders natively (no parallax)
export { HeavyText, HeavyTextBlock } from "./HeavyText";

// 4. Magnetic — Lightweight pull interaction
export { MagneticWrapper, MagneticButton } from "./Magnetic";

// 5. Text Unmask — Silky cubic-bezier reveals
export { TextUnmask, TextLine, TextUnmaskAuto } from "./TextUnmask";

// 6. Breath — Static pass-through (no infinite loops)
export { Breath, BreathGlow, BreathCanvas } from "./Breath";
