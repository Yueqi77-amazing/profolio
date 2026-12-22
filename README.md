# Yueqi Zhang, personal site

Live: https://www.yueqizhang.fyi

A single-page portfolio built with Next.js 15 (App Router), React 19, Tailwind CSS and GSAP.

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build`, then `npm start`.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/page.tsx` | Page layout: the six sections plus the background effects |
| `app/globals.css` | Theme variables, the section background, shared classes |
| `components/Hero.tsx`, `About.tsx`, `Experience.tsx`, `Skills.tsx`, `Projects.tsx`, `Contact.tsx` | One file per section. Content (jobs, projects, papers) is written inside each file |
| `data/skillsData.js` | Skill groups |
| `components/MotionController.tsx` | All entrance and scroll animation (GSAP, ScrollTrigger, SplitText) |
| `components/Starfield.tsx`, `MouseTrail.tsx`, `CustomCursor.tsx` | Star background with meteors, cursor ribbon, ring cursor |
| `public/` | Photos and logos |

## How the animation is wired

Markup only carries data attributes, and `MotionController.tsx` reads them:

- `data-hero="..."` hero entrance steps
- `data-reveal` fade and slide in on scroll (`left`, `right` or default up)
- `data-parallax` slow drift while scrolling
- `data-line`, `data-dot` experience timeline
- `data-cursor="Label"` shows a label on the ring cursor; `data-cursor-grow` only enlarges it

The page scrolls inside the `#scroller` element, not the window, so every ScrollTrigger points at it.
All animation is skipped when the visitor prefers reduced motion.

## Credits

- TUM logo: [TUM ccc](https://commons.wikimedia.org/wiki/File:Logo_of_the_Technical_University_of_Munich.svg), public domain, via Wikimedia Commons.
- Other logos belong to their owners (AWS, KIT, Infineon, Huawei).
