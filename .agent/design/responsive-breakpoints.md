# Responsive Breakpoints

## Breakpoints (Tailwind defaults — change if needed)

| Name | Min-width | Usage |
|---|---|---|
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

## Rules

1. **Mobile-first**: write base styles for mobile, then override for larger screens
   using `sm:` / `md:` / `lg:` prefixes.
2. Keep container max-width consistent (use a global container class if one exists).
3. Text, images, buttons must never overflow or get cut off at any breakpoint.
4. Navbar/menu: collapsed/hamburger menu on mobile, full menu at `md` and above —
   unless the design spec says otherwise.
5. Grid layouts: 1 column on mobile, 2 on tablet, per-design (usually 3-4) on
   desktop — check the spec.
6. Touch targets: any clickable element on mobile should be at least 44px in
   height/width.

## Testing Checklist (before delivering any component/page)

- [ ] 375px (iPhone SE / mobile)
- [ ] 768px (tablet / iPad portrait)
- [ ] 1024px (iPad landscape / small laptop)
- [ ] 1440px (desktop)
- [ ] No unintended horizontal scroll
- [ ] Font size readable at every size
