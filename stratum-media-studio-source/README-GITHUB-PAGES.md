# STRATUM MEDIA on GitHub Pages

Source for `https://rench58.github.io/Me/stratum-media-studio/`.

The site is a static Next.js export. GitHub Pages does not run `/api/leads`, so this version uses a Telegram contact link instead of the server form.

To rebuild from `stratum-media-studio-source/`:

```powershell
npm ci
$env:NEXT_PUBLIC_SITE_URL='https://rench58.github.io/Me/stratum-media-studio'
npm run build
```

Copy the contents of `out/` to `stratum-media-studio/` at the repository root, and keep the repository root `.nojekyll` file so GitHub Pages serves Next.js `_next/` assets.
