# Julia Arts – Portfolio

Static artist portfolio built with Next.js (App Router), TypeScript, and Tailwind. Deploys to GitHub Pages.

## Setup

- **Runtime:** Node 20+
- **Package manager:** Bun

```bash
bun install
```

## Scripts

- `bun run dev` – local dev server
- `bun run build` – generate images, then static export to `out/`
- `bun run test` – run Vitest tests
- `bun run lint` – ESLint
- `bun run generate-images` – build WebP assets (from `assets/originals/` or placeholders)

## Adding artworks

1. Put originals (PNG/JPEG) in `assets/originals/`. First three files become `placeholder-1.webp`, `placeholder-2.webp`, `placeholder-3.webp`.
2. Run `bun run generate-images`.
3. Edit `src/data/artworks.ts`: add or update entries (slug, title, year, medium, imageSrc, etc.). Use `imageSrc: '/artworks/placeholder-N.webp'` or the filenames your script outputs.

## Editing copy

- Hero, about, contact: `src/data/siteContent.ts`

## GitHub Pages

1. Repo **Settings → Pages**: set **Source** to **GitHub Actions** (not "Deploy from a branch"). If you leave it on branch deploy or don’t set it, the deploy job will fail with a 404.
2. Pushes to `main` build and deploy. The site is served at `https://<user>.github.io/<repo>/` (see `NEXT_BASE_PATH` in `.github/workflows/deploy.yml`).
