# lakhujanivijay.github.io

Hugo + PaperMod personal site. **Live:** [lakhujanivijay.github.io](https://lakhujanivijay.github.io/)

## Local preview

```bash
export HUGO_UID=$(id -u) HUGO_GID=$(id -g)
docker-compose up
```

## Edit

- `hugo.toml` — home profile, buttons, social links
- `content/writing.md` — articles & interview links
- `content/about.md` — about page
- `assets/css/extended/custom.css` — visual style

Deploy: push to `master` (GitHub Actions). Pages source must be **GitHub Actions**.