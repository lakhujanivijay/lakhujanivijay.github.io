# lakhujanivijay.github.io

Personal site built with [Hugo](https://gohugo.io/) and [PaperMod](https://github.com/adityatelange/hugo-PaperMod). No Hugo/Ruby/Node install on your laptop—use Docker locally and GitHub Actions to publish.

**Live site:** [https://lakhujanivijay.github.io/](https://lakhujanivijay.github.io/)

## Edit content

| Path | Purpose |
|------|---------|
| `hugo.toml` | Site title, menu, social links, theme options |
| `content/posts/` | Blog posts (Markdown) |
| `content/about.md` | About page |
| `static/` | Images and other files served as-is |

New post (with Docker):

```bash
docker-compose run --rm hugo new content posts/my-post.md
```

## Local preview

```bash
export HUGO_UID=$(id -u) HUGO_GID=$(id -g)   # optional; avoids permission issues on Linux
docker-compose up
```

Open [http://localhost:1313](http://localhost:1313).

Production build:

```bash
docker-compose run --rm hugo build --minify
# output in public/
```

## Deploy to GitHub Pages

1. Push to `master` — the [Hugo workflow](.github/workflows/hugo.yml) builds and deploys automatically.
2. In the GitHub repo: **Settings → Pages → Build and deployment → Source** must be **GitHub Actions** (not “Deploy from branch” with the old Create React App files).

## One-time Pages setup

If the site still shows the old React app or 404:

1. **Settings → Pages → Build and deployment** → set **Source** to **GitHub Actions**.
2. After the first successful workflow run, the site URL should update within a minute or two.