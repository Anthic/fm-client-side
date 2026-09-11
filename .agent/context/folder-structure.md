# Folder Structure Convention

> Edit this to match your actual structure. The agent uses this to know where new
> files should go.

```
src/
  app/                  # Next.js App Router pages
    (routes)/
    layout.tsx
    page.tsx
  components/
    ui/                 # small reusable primitives (Button, Input, Card)
    sections/           # large page sections (Hero, Footer, Navbar)
    layout/             # layout-related components
  styles/
    globals.css
  lib/                  # helper functions, utils
  hooks/                # custom hooks
  types/                # TS types/interfaces
public/
  images/
  fonts/
.agent/
  rules/
  context/
  design/
AGENT.md
```

## Rules

- New reusable/small UI element → `components/ui/`
- New large page section → `components/sections/`
- Never create a new top-level folder on your own — ask the user first.
- If a component is built for one page and used nowhere else, keep it in that
  route's local folder, not the global `components/` folder.
