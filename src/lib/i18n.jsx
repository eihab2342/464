import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";

// Arabic is the default language at "/", English lives under "/en".
const LangContext = createContext({ lang: "ar" });

export function LangProvider({ children }) {
  const { pathname } = useLocation();
  const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const value = useMemo(() => ({ lang }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const { lang } = useContext(LangContext);
  const { pathname, hash } = useLocation();
  const ar = lang === "ar";

  // translate a bilingual value { ar, en } (anything else is returned as-is)
  const t = (v) =>
    v && typeof v === "object" && !Array.isArray(v) && ("en" in v || "ar" in v)
      ? (ar ? v.ar ?? v.en : v.en ?? v.ar)
      : v;

  // build a link in the current language
  const to = (path) => (ar ? path : path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`);

  // same page in the other language
  const bare = ar ? pathname : pathname.replace(/^\/en/, "") || "/";
  const switchTo = (ar ? (bare === "/" ? "/en" : `/en${bare}`) : bare) + hash;

  // pick by language: pick("English", "عربي")
  const pick = (en, arText) => (ar ? arText : en);

  return { lang, ar, t, to, switchTo, pick, dir: ar ? "rtl" : "ltr" };
}

export const isArabic = /[؀-ۿ]/;
