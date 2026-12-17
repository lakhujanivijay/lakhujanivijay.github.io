# Crisp UI redesign (Astro)

Experimental front end for [lakhujanivijay.github.io](https://lakhujanivijay.github.io). Content still comes from the repo-root [`data/landing.yaml`](../data/landing.yaml).

## Preview locally

```bash
cd astro
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:4321`).

## Production build

```bash
cd astro
npm run build
npm run preview   # optional: serve astro/dist/
```

## Deploy (when ready to replace Hugo)

1. Point GitHub Actions (or Pages) at `astro/dist` after `npm run build` inside `astro/`.
2. Or merge this branch and swap `.github/workflows/hugo.yml` for an Astro workflow.

`master` still uses Hugo until you merge and change CI.

## Stack

- [Astro 5](https://astro.build/) + [Tailwind CSS 3](https://tailwindcss.com/)
- Fonts: Instrument Sans (display), DM Sans (body), IBM Plex Mono (labels)
- **Themes:** Warm dark (default), **Slate lab**, Paper light — sun/moon toggle + palette menu in header. See [THEMES.md](./THEMES.md).