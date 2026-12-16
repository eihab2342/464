# 646 For Software Solutions — website

One page: a hero, then one section per project. Arabic at `/`, English at `/en`.
React + Vite + Tailwind v4 + Framer Motion.

```bash
npm install
npm run dev      # local development
npm run build    # production build → dist/
```

## Content

Everything shown comes from `public/data/site.json`, loaded at runtime: the company, the hero and the list of projects.
To use a dashboard instead, set `VITE_SITE_API` at build time to an endpoint that returns the same shape (and allows CORS). If it fails, the local file is used.

Every text is `{ "ar": "…", "en": "…" }`. Links, `web.live` and `screens` can be split the same way, so the preview follows the page language. Each item in `projects` has:

| Field | Meaning |
|---|---|
| `slug` | Section id, e.g. `/#salemax` |
| `logo`, `icon`, `color` | Branding (`icon` is the square logo) |
| `links` | `appStore`, `googlePlay`, `website`. An empty link hides its button |
| `web.live` | `true` embeds the real website (`links.website`) in the browser frame. The site must allow it: no `X-Frame-Options`, and a CSP `frame-ancestors` that includes this domain |
| `web.pan` | Slowly moves down the live page. Leave `false` for sites built on full-height sections |
| `web.screens` | Screenshots, shown while the live site loads or when `live` is `false` |
| `phone` | `label` of the tab and `screens` shown in the phones |
| `features` | Short points under the profile |

Adding a project to the list adds a section, a hero shortcut and a menu link.

## Dashboard

`dashboard/` is the Laravel admin that edits this content. See [dashboard/README.md](dashboard/README.md).
