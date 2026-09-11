# Coding Standards

## Stack Conventions

- Assume Next.js App Router (`src/app`) unless `.agent/context/tech-stack.md` says
  the project uses the Pages Router instead.
- Write components as **Functional Components + TypeScript** (if `.tsx` is used).
- Styling: **Tailwind CSS** utility classes are preferred. Only use inline styles /
  raw CSS when Tailwind genuinely can't achieve it.

## Component Rules

- Each component should have a single responsibility.
- Large components can be split into smaller sub-components — but follow the
  existing folder convention before creating new files/folders
  (see `folder-structure.md`).
- Reuse existing shared UI components (button, card, input) instead of duplicating them.

## Naming

- Component file: `PascalCase.tsx` (e.g. `ProductCard.tsx`)
- CSS module: `ComponentName.module.css`
- Folder/route: lowercase-kebab-case

## Accessibility (never skip this)

- Use semantic HTML (`button`, `nav`, `header`, etc. — not everything as `div`)
- Add `alt` text to images
- Keep keyboard focus visible on interactive elements

## Do NOT

- Use the `any` type (if TypeScript)
- Leave `console.log` in the final code
- Leave unused imports/variables
- Change an existing component's name/props signature on your own
