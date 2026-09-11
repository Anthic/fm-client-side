# Design Fidelity Rules — Pixel Perfect + Responsive

## Core Principle

The design reference (Figma link, image, screenshot, or written spec) is the
**single source of truth**. The agent must not change values based on its own
aesthetic judgment.

## Pixel-Perfect Checklist (for every component)

- [ ] Spacing: exact margin/padding value (px or rem) — "roughly close" is not acceptable
- [ ] Typography: font-family, font-size, font-weight, line-height, letter-spacing must match
- [ ] Colors: use the exact hex/HSL value, never eyeball it
- [ ] Border-radius, border-width, shadow — exact values
- [ ] Icon/image size and aspect ratio must be correct
- [ ] Cover all component states: default, hover, focus, active, disabled, loading, error, empty

## Measurement Discipline

- If the reference doesn't provide exact values (just an image), ask the user
  whether an exact spec exists (Figma dev-mode / inspect) — never guess.
- Use the tokens defined in `.agent/design/design-tokens.md` — don't invent
  random values.

## Responsive Rules

- Follow the breakpoints defined in `.agent/design/responsive-breakpoints.md`.
- Every component must be written **mobile-first**.
- After building a component, visually verify at these 3 viewports:
  - Mobile (~375px)
  - Tablet (~768px)
  - Desktop (~1440px)
- No text overflow, image distortion, or layout breakage is acceptable at any breakpoint.
- Avoid fixed px widths where a fluid flex/grid layout would work instead.

## When the Design Reference is Ambiguous

Do not guess and proceed. Ask instead:
> "There's no exact spacing/color spec for this button — can you share the reference,
> or should I use the existing design tokens?"

## Definition of Done

A UI task is only "done" when:
1. It visually matches the reference at the pixel level
2. It doesn't break at any breakpoint
3. All interactive states work
4. No unrelated file was touched
