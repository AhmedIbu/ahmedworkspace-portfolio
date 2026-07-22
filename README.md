# ahmedworkspace.site — Angular Portfolio

Dark, cosmic single-page portfolio (spaceship.com-inspired) for M Ahmed Ibrahim,
built with **Angular 21** (standalone components, signals, zoneless change detection).

Animations: **GSAP + ScrollTrigger** (scroll reveals, hero character stagger, parallax,
count-up stats) and **Lenis** (smooth scrolling), plus a canvas starfield, custom cursor,
magnetic buttons and 3D-tilt cards.

## Structure

```
src/app/
  core/motion.ts            GSAP plugin registration + Lenis smooth scroll + scrollTo
  directives/
    reveal.ts               [appReveal]   — fade/slide in on scroll
    count-up.ts             [appCountUp]  — animated number counters
    tilt.ts                 [appTilt]     — 3D tilt + spotlight hover
    magnetic.ts             [appMagnetic] — magnetic pull toward the cursor
  components/
    preloader/  cursor/  starfield/  nav/  hero/  about/
    skills/  experience/  projects/  education/  contact/
```

All animations respect `prefers-reduced-motion` and are disabled on touch devices
where pointer effects don't make sense.

## Develop

```
npm install
npm start          # dev server at http://localhost:4200
```

## Build & deploy

```
npm run build      # output in dist/angular-portfolio/browser
```

Deploy the `dist/angular-portfolio/browser` folder to any static host
(Vercel / Netlify / GitHub Pages). For the `ahmedworkspace.site` domain, point
Spaceship DNS at your host as described in the root README.

## Customize

- **LinkedIn / GitHub links**: placeholders in `src/app/components/contact/contact.ts`.
- **Colors**: CSS variables at the top of `src/styles.css` (`--accent`, `--accent-2`, `--accent-3`).
- **Projects / skills / stats content**: typed data arrays in
  `src/app/components/projects/projects-data.ts`, `skills/skills.ts` and `about/about.ts`.
