// Replaces the website's src/lib/site.jsx in the preview build (see build.mjs).
import { createContext, useContext, useEffect, useState } from "react";

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

// The site's own images are served from /preview here
const IMAGE = /^\/(?!storage\/)[\w\-./]+\.\w+$/;
const shown = (v) =>
  typeof v === "string" ? (IMAGE.test(v) ? `/preview${v}` : v)
  : Array.isArray(v) ? v.map(shown)
  : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shown(x)]))
  : v;

// A half-typed link must not break the page
const forPreview = (draft) => {
  const site = shown(draft);
  for (const p of site.projects)
    for (const link of Object.values(p.links)) for (const lang in link) if (!URL.canParse(link[lang])) link[lang] = "";
  return site;
};

export function SiteProvider({ children }) {
  const [site, setSite] = useState(null);
  useEffect(() => {
    const receive = (e) => {
      if (e.origin === location.origin && e.source === window.parent && e.data.type === "cms:state") setSite(forPreview(e.data.site));
    };
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: "cms:ready" }, location.origin);
    return () => window.removeEventListener("message", receive);
  }, []);
  return site && <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}
