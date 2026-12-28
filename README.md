# Sad Machine (sadmachine.co.uk)

Static rebuild of the old WordPress/Elementor site with [11ty](https://www.11ty.dev/), hosted on a Cloudflare Worker with static assets.

## Editing content

| What | Where |
|---|---|
| Posts (one Markdown file each) | `src/posts/` |
| Pages | `src/index.md`, `sad-machine-2.md`, `baggio.md`, `big-oil.md`, `hotmail.md` |
| Post images (`name.webp`) and their sizes | `src/assets/img/`, `src/_data/images.json` |
| Site name, menu | `src/_data/site.json` |
| Look and feel | `src/assets/css/site.css` |
| Old URL redirects / headers | `src/static/` |

Players in Markdown: `{% youtube "id" %}`, `{% spotify "album/id" %}`, `{% bandcamp "albumId", "Title", "link" %}`.

Push to `main` and Cloudflare rebuilds and deploys in about a minute.

## Local preview

```bash
npm install
npm start            # 11ty only, http://localhost:8080
npm run preview      # 11ty + Worker, http://localhost:8787
```

## Status

Live on Cloudflare since 28 December 2026. The domain's DNS is in the MediaFresh Cloudflare account; its email stays on 20i.

There is no contact form, and post comments are closed (the one existing comment is kept).
