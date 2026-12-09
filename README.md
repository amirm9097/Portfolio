# Amirmahdi Moserzadeh Portfolio — v3.3.0

A bilingual Persian/English Next.js portfolio extracted from the supplied HTML source. The project uses JavaScript (JSX), Next.js, React, Three.js and Anime.js.

## Requirements

- Node.js 20.9.0 or newer
- npm

## Run on Windows (PowerShell)

```powershell
npm install
npm run dev
```

Open `http://localhost:3000/fa` for Persian or `http://localhost:3000/en` for English. The root route redirects to `/fa`.

For a production build:

```powershell
npm run build
npm run start
```

## Project screenshots

Add your own screenshots to `public/projects/` with the exact filenames listed in `public/projects/README.txt`. Missing screenshots use the built-in black-and-blue fallback. Avoid including private data, email addresses, user records, credentials, or API information in screenshots.

## Notes

- Hover effects are wired through `components/HoverAnimations.jsx` and the matching CSS layer appended to `app/globals.css`.
- The separate, unreferenced `HoverFX.jsx` sample from the source document is intentionally not included because the active page imports `HoverAnimations`; including both would add a conflicting, unused implementation.
- The supplied source specifies the package versions in `package.json`; they have not been upgraded.
