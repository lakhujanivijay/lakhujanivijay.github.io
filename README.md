# lakhujanivijay.github.io

Hugo mentorship landing site (PaperMod + custom conversion layout). **Live:** [lakhujanivijay.github.io](https://lakhujanivijay.github.io/)

## Edit copy & sections

- `data/landing.yaml` — hero, tracks, packages, FAQ, **chat** Q&A, booking URL
- `assets/css/extended/custom.css` — visual design
- `layouts/_partials/*.html` — section markup
- `content/articles.md`, `content/about.md` — inner pages

## Local preview

```bash
export HUGO_UID=$(id -u) HUGO_GID=$(id -g)
docker-compose up
```

Deploy: push `master` (GitHub Actions). Pages source: **GitHub Actions**.