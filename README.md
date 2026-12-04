# IT Portfolio

A responsive React portfolio built with Vite. It includes an introduction, about section, skills, three project cards, contact links, and a print-friendly resume starter.

## Run locally

```sh
npm install
npm run dev
```

## Personalize before sharing

The starter profile uses example content and links. Replace it with your own details:

- In `src/App.jsx`, update the `profile`, `skills`, and `projects` data near the top of the file.
- In `public/resume.html`, update the resume text, contact links, and bracketed education and experience prompts. Use **Print / Save as PDF** to export it.
- Update the page title and description in `index.html`.
- Replace the favicon in `public/favicon.svg` if you want a custom icon.

The GitHub and demo URLs in the sample project data are placeholders. Add links to your own repositories and deployed projects before submitting.

## Build and preview

```sh
npm run build
npm run preview
```

## Deploy

Deploy the built `dist` folder using a static hosting provider such as Vercel, Netlify, or GitHub Pages. For Vercel or Netlify, connect the repository and use `npm run build` as the build command and `dist` as the output directory.

## Code defense guide

- `src/main.jsx` mounts the React app into the `root` element in `index.html`.
- `src/App.jsx` stores the portfolio content in plain JavaScript arrays and objects. The `map()` calls turn each skill group and project into rendered elements.
- `src/index.css` defines the shared colors, typography, and base page styles. `src/App.css` styles the sections and includes responsive breakpoints for smaller screens.
- The navigation links use section IDs (such as `#projects`) to scroll to the matching sections. Project and contact links are regular anchors.
