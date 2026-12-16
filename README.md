# Website

Experimental personal website built with React, TypeScript and Vite, with GSAP, Three.js (React Three Fiber + Drei) and Lenis for motion and 3D.

## Getting started

Requires Node.js 20.19+ or 22.12+ (needed by Vite).

```bash
npm install      # install dependencies
npm run dev      # dev server at http://localhost:5173
npm run build    # type-check and build into dist/
npm run preview  # serve the production build locally
npm run lint     # lint with oxlint
```

## Project structure

```
src/
  pages/        One folder per page, each with its own component and CSS module
  components/   Reusable components (layout, canvas, ...)
  animations/   GSAP setup and Lenis smooth-scroll options
  styles/       reset.css, variables.css (design tokens), global.css
  hooks/        Shared React hooks (e.g. usePrefersReducedMotion)
  utils/        Helpers and constants (breakpoints, motion queries)
  routes/       Router configuration
  assets/       Images, models, fonts imported by code
public/         Static files served as-is
```

The `@/` import alias points to `src/`.

## Conventions

- **Styling:** custom CSS only. Global tokens live in `src/styles/variables.css`; components and pages use CSS modules. No Tailwind or UI component libraries.
- **Pages:** add a folder under `src/pages/` and register it in `src/routes/router.tsx`. Each page owns its styles, so pages can be customized independently.
- **Responsive:** shared breakpoints are defined in `src/utils/breakpoints.ts` and should match the media queries in CSS.
- **Accessibility and motion:** respect `prefers-reduced-motion`. Use `usePrefersReducedMotion` in components; Lenis falls back to native scrolling and the global CSS disables animations when reduced motion is requested.
- **Animation loop:** Lenis runs on GSAP's ticker (`autoRaf: false`), so there is a single requestAnimationFrame loop.
- **3D:** the Three.js canvas is lazy-loaded, so its large bundle loads only when a scene is rendered.
