# Copilot instructions (Escalade one-pager)

## Big picture
- This repo is a minimal React + Vite source snapshot intended to render a single one-pager.
- The primary “app” is a single component: [src/app/App.tsx](src/app/App.tsx).
- Reusable primitives live in [src/app/components/ui/](src/app/components/ui/) (shadcn/Radix-style wrappers + Tailwind).
- Styling is Tailwind v4 + CSS-variable theme tokens in [src/styles/theme.css](src/styles/theme.css).

## Key files & directories
- UI entry content: [src/app/App.tsx](src/app/App.tsx)
- Class name helper: [src/app/components/ui/utils.ts](src/app/components/ui/utils.ts) (`cn(...)` = `clsx` + `tailwind-merge`)
- Figma image helper: [src/app/components/figma/ImageWithFallback.tsx](src/app/components/figma/ImageWithFallback.tsx)
- Tailwind v4 setup: [src/styles/tailwind.css](src/styles/tailwind.css)
- Theme tokens (CSS variables, dark mode): [src/styles/theme.css](src/styles/theme.css)
- Vite config + alias: [vite.config.ts](vite.config.ts) (use `@/…` to import from `src/`)

## Build workflow (what actually exists here)
- Install deps (preferred): `pnpm install` (repo includes `pnpm.overrides` in [package.json](package.json)).
- Build: `pnpm build` (runs `vite build`).
- Do not remove `react()` or `@tailwindcss/vite` from [vite.config.ts](vite.config.ts); the target environment expects both.
- Note: this repo does not include a standard Vite `index.html` / `main.tsx` entrypoint; avoid adding new runtime plumbing unless explicitly requested.

## Project conventions to follow
- Keep the one-pager as a single, readable component unless a change clearly benefits from extraction.
  - When extracting, place new presentational components under `src/app/components/` (not `src/styles/`).
- Prefer existing UI primitives in `src/app/components/ui/*` over adding new dependencies.
  - These files are “library-like”; avoid breaking their public props/signatures.
- Preserve special asset imports like `import logo from 'figma:asset/<hash>.png'` in [src/app/App.tsx](src/app/App.tsx).
  - Do not “fix” them into relative paths; they are resolved by the target environment.

## Styling rules specific to this repo
- Prefer Tailwind utility classes in components; global CSS is limited to `src/styles/*`.
- Use the theme token system when practical (CSS variables mapped via `@theme inline` in [src/styles/theme.css](src/styles/theme.css)).
- Global styles entry [src/styles/index.css](src/styles/index.css) imports `./fonts.css`; if you need custom fonts, add [src/styles/fonts.css](src/styles/fonts.css) instead of deleting the import.
- If editing [src/app/App.tsx](src/app/App.tsx), keep the existing brand color usage consistent (e.g. `#0F5959`, `#EF3E42`) rather than introducing new arbitrary colors.

## When making changes
- Minimize reformatting: match the existing file’s quote/semicolon style.
- Validate with `pnpm build` after non-trivial edits.
