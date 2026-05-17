# ARCHITECTURE AUDIT | IMAGINTA DIGITAL STUDIO
**Version:** 1.0.0
**Lead Systems Architect:** Antigravity AI
**Status:** Phase 1 Analysis Complete

---

## 1. Mapped Component Tree (Main Entrance)
The application follows a modular, section-based architecture orchestrated by `src/app/page.tsx`.

```mermaid
graph TD
    Root[layout.tsx] --> Env[GlobalEnvironment]
    Root --> Violet[VioletWashBackground]
    Env --> Main[page.tsx]
    Main --> Nav[Navbar]
    Main --> Hero[Hero Section]
    Main --> Div1[SectionDivider: The Studio]
    Main --> About[About Section]
    Main --> Div2[SectionDivider: Our Expertise]
    Main --> Services[Services Section]
    Main --> Div3[SectionDivider: Case Studies]
    Main --> UseCases[UseCases: Triptych Layout]
    Main --> Div4[SectionDivider: Proven Methodology]
    Main --> Process[Process: Quadrant Grid]
    Main --> Div5[SectionDivider: Growth Systems]
    Main --> TechStack[TechStack: Matrix Grid]
    Main --> Div6[SectionDivider: Data Security]
    Main --> Hosting[Hosting Section]
    Main --> Div7[SectionDivider: Future Strategy]
    Main --> Vision[Vision Section]
    Main --> Div8[SectionDivider: Partner With Us]
    Main --> Contact[Contact Section]
    Main --> Footer[Footer]
```

---

## 2. Design System Token Mapping (Tailwind CSS v4)
Identified core tokens from `globals.css` and hardcoded cinematic values.

| Token | Variable | HEX Value | Implementation |
| :--- | :--- | :--- | :--- |
| **Obsidian** | `--color-background` | `#12110F` | Root background, surface base. |
| **Titanium White** | `--color-text-primary` | `#E3DCD2` | Primary editorial typography. |
| **Electric Violet** | Hardcoded (Wash) | `#7A00D6` | `VioletWashBackground` scroll-wash. |
| **Vintage Gold** | `--color-vintage-gold` | `#D48C5B` | Accent highlights, markers, focus states. |
| **Surface** | `--color-surface` | `#1C1A18` | Borders, panels, dividers. |

---

## 3. Framer Motion Audit
Analysis of `motion.div` and `useScroll` implementation across the studio.

### Consistent Easing Patterns
*   **Signature Curve**: `[0.16, 1, 0.3, 1]` (Cubic Bezier) is the established studio standard for cinematic, "slow-to-fast-to-slow" motion.
*   **Duration Patterns**: Section reveals typically use `1.2s` or `1.4s` durations to maintain an editorial, high-fashion rhythm.

### Scroll Logic Usage
*   **Global Wash**: `VioletWashBackground` uses window-level `scrollYProgress` for lighting shifts.
*   **Sectional Parallax**: `Process` and `Services` use target-linked `useScroll` for atmospheric background movement.
*   **Ref-Based Scroll**: All sections use `useRef` targeting to prevent Framer Motion console warnings (Standardized).

---

## 4. Technical Debt & Inconsistencies

### Identified Debt
*   **Cinematic Reveal Redundancy**: `cinematicReveal` constants are duplicated across `Services`, `TechStack`, and `Process`. These should be abstracted to a shared motion utility.
*   **Hardcoded Colors**: The "Electric Violet" (`#7A00D6`) is currently hardcoded in `VioletWashBackground.tsx`. It should be promoted to a CSS variable in `globals.css` to match the `@theme` architecture.
*   **Section Heights**: While the user requested `86vh`, some sections (like `Contact` or `Footer`) may still be using legacy padding/height strategies, creating a disjointed scroll rhythm in long-form viewports.

### Style Inconsistencies
*   **Glow Effects**: `SurfacePanel` had its hover glow removed globally, but some sections (like `Services`) still utilize manual `motion.div` glows or RGB pulses that don't share the same logic.
*   **Corner Accents**: `Process` and `UseCases` use different border/accent logic for their "Architectural Focus" states.

---

## 5. Next Steps (Phase 2)
1. **Centralize Motion Tokens**: Move `cinematicReveal` and the signature easing curve to a global `motion-config.ts`.
2. **Variable Promotion**: Add `--color-electric-violet` to `globals.css`.
3. **Global Audit**: Apply the `86vh` height constraint to `About`, `Vision`, and `Services` to match the `UseCases` and `TechStack` rhythm.
