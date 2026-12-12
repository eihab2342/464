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

Every text is `{ "ar": "…", "en": "…" }`. Each item in `projects` has:

| Field | Meaning |
|---|---|
| `slug` | Section id, e.g. `/#salemax` |
| `logo`, `icon`, `color` | Branding (`icon` is the square logo) |
| `links` | `appStore`, `googlePlay`, `website`. An empty link hides its button |
| `view` | `phone` (three phones) or `browser` (browser window plus a phone) |
| `screens`, `phoneScreens` | Images shown inside the devices |
| `features` | Short points under the profile |

Adding a project to the list adds a section, a hero shortcut and a menu link.
