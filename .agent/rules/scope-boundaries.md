# Scope Boundaries

Goal: the agent should only do the specific task at hand and never touch the rest of the project.

## Allowed (the agent may do these)

- Edit only the page/route mentioned in the task, inside `src/app/**` or `src/pages/**`
- Create/edit only the component named in the task, inside `src/components/**`
- Edit the style file (CSS module / Tailwind classes) belonging to that component
- Create new sub-components if needed for that component (unless explicitly prohibited)

## Not Allowed (never, without explicit approval)

- Editing `package.json`, `next.config.js`, `tailwind.config.js`, `tsconfig.json`
- API routes (`app/api/**`), middleware, auth logic
- Database/schema/ORM files
- `.env` or any secret/credential file
- Global layout (`layout.tsx`) — unless the task specifically mentions the layout
- "Fixing" any unrelated page/component just because it looks off
- Refactoring existing working code unless asked
- Adding a new npm package

## If something outside scope seems necessary

The agent should stop and tell the user:
> "Completing this properly also requires touching file X, which is outside the current scope. Should I proceed?"

Never silently expand scope.
