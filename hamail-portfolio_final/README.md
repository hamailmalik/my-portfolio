# Hamail Shaukat — Personal Portfolio

A modern, responsive personal portfolio for an IT student and aspiring full-stack
developer. Built with React + Vite, plain CSS (custom properties / design tokens,
no framework), and zero backend dependencies — everything runs as a static site.

## Quick start

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build -> /dist
npm run preview   # preview the production build locally
```

## Project structure

```
hamail-portfolio/
├─ public/
│  ├─ favicon.svg
│  └─ Hamail_Shaukat_Resume.pdf      # served by the "Download Resume" button
├─ src/
│  ├─ components/                    # one component per section
│  │  ├─ StatusRail.jsx              # left nav rail (desktop) + drawer (mobile)
│  │  ├─ Hero.jsx
│  │  ├─ About.jsx
│  │  ├─ Skills.jsx
│  │  ├─ Projects.jsx
│  │  ├─ Experience.jsx
│  │  ├─ Certifications.jsx
│  │  ├─ Education.jsx
│  │  ├─ Contact.jsx
│  │  ├─ Footer.jsx
│  │  ├─ Loader.jsx                  # initial loading screen
│  │  └─ Reveal.jsx                  # scroll-reveal wrapper used everywhere
│  ├─ context/
│  │  └─ ThemeContext.jsx            # dark/light mode provider + toggle
│  ├─ hooks/
│  │  └─ useReveal.js                # IntersectionObserver hook for Reveal
│  ├─ data/
│  │  └─ portfolioData.js            # <-- ALL editable content lives here
│  ├─ styles/                        # one CSS file per component/section
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css                      # design tokens + global/base styles
├─ index.html
└─ package.json
```

## Editing your content

Almost everything you'd want to change — name, bio, skills, projects,
experience, certifications, education, contact links — lives in one file:

```
src/data/portfolioData.js
```

Edit the exported objects/arrays there; the components re-render automatically.
No need to touch JSX for routine content updates.

### Swapping the profile photo

The hero currently uses an SVG silhouette placeholder
(`.hero__photo-placeholder` in `Hero.jsx`). To use a real photo:

1. Drop your image in `src/assets/` (e.g. `profile.jpg`).
2. In `Hero.jsx`, replace the `<div className="hero__photo-placeholder">…</div>`
   block with:
   ```jsx
   <img src={profileImg} alt="Hamail Shaukat" className="hero__photo-img" />
   ```
   and add `import profileImg from "../assets/profile.jpg";` at the top.
3. Add a `.hero__photo-img { width:100%; height:100%; object-fit:cover; border-radius:50%; }`
   rule to `src/styles/hero.css`.

### Swapping the resume PDF

Replace `public/Hamail_Shaukat_Resume.pdf` with your own file (keep the same
name, or update `resumeFile` in `portfolioData.js` to match your new filename).

### Project images

Each project card currently shows a simple icon placeholder
(`.project-card__image` in `Projects.jsx`). To use real screenshots, add an
`image` field per project in `portfolioData.js` and swap the `<FiFolder />`
icon block for an `<img>` tag.

### Live demo / GitHub links

Each project entry in `portfolioData.js` has `github` and `demo` fields.
Leave `demo: null` to show a disabled "Demo soon" button, or set it to a URL
to enable the Live Demo button.

### Contact form

The contact form in `Contact.jsx` is currently **front-end only** — submitting
it shows a confirmation message but doesn't send an email anywhere. To make it
functional, wire `handleSubmit` up to a service like
[Formspree](https://formspree.io/), [EmailJS](https://www.emailjs.com/), or
your own API endpoint.

## Design notes

- **Theme**: dark mode by default, toggle in the rail/top bar switches to a
  light variant. All colors are CSS custom properties in `index.css`
  (`:root` for dark, `[data-theme="light"]` override for light).
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono (labels,
  code-style accents) — loaded via Google Fonts in `index.css`.
- **Navigation**: a fixed left "status rail" on desktop (collapses to a
  top bar + dropdown drawer on mobile/tablet) styled like a terminal status
  column, tying into the cybersecurity/dev theme of the content.
- **Animations**: scroll-triggered reveals (`Reveal.jsx` + `useReveal.js`),
  an animated terminal "whoami" sequence in the hero, animated skill bars,
  and a short loading screen on first load. All animations respect
  `prefers-reduced-motion`.

## Deploying

This is a static Vite build — deploy the `/dist` folder to any static host:

- **Vercel / Netlify**: connect the repo, build command `npm run build`,
  output directory `dist`.
- **GitHub Pages**: run `npm run build`, push the `dist` folder to a `gh-pages`
  branch (or use the `gh-pages` npm package).
