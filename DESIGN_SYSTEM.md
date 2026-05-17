# DESIGN SYSTEM | THE IMAGINTA SPECIFICATION
**Version:** 1.0.0
**Philosophy:** Aerodynamic Architecture

This document defines the strict visual and behavioral laws of the Imaginta universe. Any deviation from these specs degrades the cinematic integrity of the studio.

---

## 1. Color Palette
Our palette is rooted in high-contrast architectural materials.

| Material | HEX | Usage |
| :--- | :--- | :--- |
| **Obsidian** | `#09090B` | Primary environment background and depth layers. |
| **Electric Violet** | `#7A00D6` | Ambient scroll-based lighting wash. |
| **Titanium White** | `#EDEDEB` | Primary editorial typography and brand focus. |
| **Vintage Gold** | `#D48C5B` | Structural markers, active states, and tactical highlights. |
| **Surface** | `#1C1A18` | Structural borders, grid lines, and panel dividers. |

---

## 2. Typography
We utilize a high-contrast editorial hierarchy.

*   **Display / Headings**: Serif (Inter or similar high-fidelity serif).
    *   *Rule:* Use tight tracking (`tracking-tighter`) and high leading (`leading-none`).
*   **Tactical / Metadata**: Monospace.
    *   *Rule:* Use uppercase with expanded tracking (`tracking-[0.5em]`).
*   **Body / Utility**: Sans-serif.
    *   *Rule:* Use `text-text-muted` or `text-text-secondary` for non-primary information.

---

## 3. Structural Laws

### The 86vh Viewport
Every primary section (Hero, UseCases, TechStack, etc.) MUST be constrained to exactly `86vh` on desktop. This creates a rhythmic, cinematic scroll-snap experience where the user is always presented with a perfectly framed "ledger page."

### Surface Borders
All containers and panels must use the `border-surface` or `border-surface/30` tokens. Avoid heavy shadows; use `backdrop-blur-md` and subtle border highlights to define depth.

---

## 4. Motion Specification
Motion is the lifeblood of the Imaginta experience. It must feel precise and engineered.

### The Signature Easing
Always use the following Cubic Bezier for spatial transitions (position, scale, opacity):
`cubic-bezier(0.16, 1, 0.3, 1)`

### Hardware Acceleration
Always prefer `transform` and `opacity` properties. Avoid animating `width`, `height`, or `top/left` properties that cause layout thrashing.

### useScroll Coordination
Section-level parallax effects should be linked to the component's `useRef` to ensure calculations are scoped to the section's viewport entry.

---

## 5. UI Components
*   **SurfacePanel**: The global container for interactive content. Includes standard glassmorphism and hover-border transitions.
*   **GlobalEnvironment**: The root atmospheric layer. Handles the film grain and fixed architectural grid.
*   **VioletWashBackground**: The cinematic scroll-wash that introduces Electric Violet lighting as depth increases.
