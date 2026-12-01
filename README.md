# Indira's Portfolio

React + Vite + Tailwind CSS portfolio.

## Run locally

```bash
npm install
npm run dev
```

## Build / deploy

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Render or any static host.

## Make it yours

- **Text, skills, projects, contact info:** `src/data.js`
- **Project screenshots:** save images in `public/projects/` as `vconstech.png`,
  `vedacraft.png`, `artist-events.png` (16:10, around 1600x1000). Until they exist, a neutral
  wireframe is shown.
- **Live demo / GitHub buttons:** add `live` and `github` URLs to a project in `src/data.js`;
  the buttons appear automatically.
- **Profile photo (optional):** save as `public/profile.jpg` to replace the `<I/>` placeholder in About.
- **Resume:** replace `public/Indira_Resume.pdf` when you update it.
- **Colors:** `tailwind.config.js` (bg, card, accent, ink, muted).
- **Contact form:** opens the visitor's email app with the message pre-filled. To send
  directly from the site, connect EmailJS in `src/components/Contact.jsx`.
