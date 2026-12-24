# Ronak Chordia, portfolio

Personal site at [ronak-portfolio-website.vercel.app](https://ronak-portfolio-website.vercel.app).

Built with Next.js 14, TypeScript, Tailwind CSS and Framer Motion. The eclipses are a small WebGL shader and the ticker sphere is drawn on a 2D canvas, so there is no 3D library to download.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` for a production build.

## Update it

All the text lives in [`lib/data.ts`](lib/data.ts): roles, projects, research, skills, education and links. The photo is `public/ronak.jpg`.

| Where | What |
| --- | --- |
| `components/Eclipse.tsx` | Ring shader for the hero and research sections |
| `components/TickerSphere.tsx` | Rotating sphere of 6,400 dots |
| `components/ProjectArt.tsx` | Drawings on the project cards |
| `tailwind.config.ts`, `app/globals.css` | Colours, type and shared styles |

Animations pause off screen and respect the reduced-motion setting.
