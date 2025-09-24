# Cursor Rules for Daily AI Challenge

## Core Principles
- Keep edits scoped: when unlocking a day, only change:
  - `/src/data/days.ts` to set `unlocked: true` and fill `title` for that day
  - `/src/days/<slug>/index.tsx` (replace placeholder with implementation)
  - `/src/days/<slug>/prompt.md` (optional)

## File Structure Rules
- Do NOT remove or rename core folders: `/src/components`, `/src/data`, `/src/days`, `/routes`, `/pages`, `/functions`.
- Global style guidance MUST live in `src/index.css`. Components should rely on Tailwind classes and those CSS variables only.

## Technical Constraints
- Respect accessibility and mobile-first layout.
- Do not introduce additional UI libraries. Use React, React Router, and Tailwind only.
- Do not add client-side unlocking (no localStorage or query params). Unlocking is code-only.

## Unlocking Process
When unlocking a day:
1. Update `src/data/days.ts` - set `unlocked: true` and add `title`
2. Replace the placeholder component in `src/days/<slug>/index.tsx`
3. Optionally add or update `src/days/<slug>/prompt.md`
4. Test the implementation works correctly

## Code Quality
- Use TypeScript for type safety
- Follow the existing component patterns
- Use the provided utility functions (`cx` for class names)
- Maintain consistent styling with the dark theme
- Ensure responsive design works on mobile and desktop
