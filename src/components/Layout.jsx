import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiGlobe } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { useSite } from "../lib/site";
import { scrollToTarget } from "../lib/smooth";
import { Logo } from "./Brand";

export function Header() {
  const { projects } = useSite();
  const { t, to, ar, switchTo } = useLang();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0d0709]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
        <Link to={to("/")} className="-my-3 shrink-0 py-3" aria-label="646">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {projects.map((p) => (
            <Link key={p.slug} to={to(`/#${p.slug}`)} className="text-sm font-medium text-mist hover:text-white">
              {t(p.name)}
            </Link>
          ))}
        </nav>
        <Link to={switchTo} lang={ar ? "en" : "ar"} className="inline-flex items-center gap-1.5 py-3 text-sm font-medium text-mist hover:text-white">
          <FiGlobe className="h-4 w-4" />
          {ar ? "English" : "العربية"}
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  const { company } = useSite();
  const { t } = useLang();
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-8 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
        <Logo />
        <p className="text-sm text-mist">
          © {new Date().getFullYear()} {t(company.name)} · {t(company.city)}
        </p>
      </div>
    </footer>
  );
}

/* Scroll to the top, or to #section when the link has a hash */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) return void scrollToTarget(0, { immediate: true });
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) scrollToTarget(el);
    }, 80);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);
  return null;
}
