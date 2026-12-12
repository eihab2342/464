import { createContext, useCallback, useContext, useEffect, useState } from "react";

/* All site content (texts, links, images, the list of projects) is
   loaded at runtime. Set VITE_SITE_API to a dashboard endpoint that
   returns the same shape; without it, /data/site.json is used. */
const LOCAL = "/data/site.json";
const API = import.meta.env.VITE_SITE_API;

async function load(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const data = await res.json();
  if (!data?.company || !data?.hero || !Array.isArray(data?.projects)) throw new Error(`${url}: unexpected content`);
  return data;
}

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export function SiteProvider({ children }) {
  const [site, setSite] = useState(null);
  const [failed, setFailed] = useState(false);

  const start = useCallback(() => {
    setFailed(false);
    // if the API is down, the local file keeps the page up
    (API ? load(API).catch(() => load(LOCAL)) : load(LOCAL)).then(setSite, () => setFailed(true));
  }, []);
  useEffect(start, [start]);

  if (site) return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
  return (
    <div className="grid min-h-screen place-items-center">
      {failed ? (
        <button onClick={start} className="btn-ghost">
          إعادة المحاولة · Try again
        </button>
      ) : (
        <img src="/logo-646.png" alt="646" className="h-16 w-16 animate-pulse rounded-full bg-white p-1" />
      )}
    </div>
  );
}
