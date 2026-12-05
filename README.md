# 646 For Software Solutions — website (front end)

React + Vite + Tailwind v4 + Framer Motion. Arabic at `/`, English at `/en`.

```bash
npm install
npm run dev      # local development
npm run build    # production build → dist/
```

## Where the content lives (to be connected to the dashboard later)

| File | Content |
|------|---------|
| `src/data/company.js` | Contact info, hero, stats, services, process, why us, about, FAQ, contact-form options |
| `src/data/projects.js` | Portfolio projects (Sell Max, Ard w Talab Qatar) |
| `public/logo-646.png` | Logo |

Every text field is `{ ar, en }`. In the backend phase these files are replaced by API calls that return the same shape.

### Project images
Each project has `cover` (one image) and `screens` (a list of images).
While they are empty, the site draws built-in mock screens (`mock: "web"` or `"app"`).
Put the real image URLs in them and they replace the mocks automatically.

### Pages
- `/` home · `/work` all projects · `/work/:slug` project details · `/contact` quote request
