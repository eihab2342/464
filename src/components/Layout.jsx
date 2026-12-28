import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiGlobe, FiMail, FiPhone, FiX } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaXTwitter, FaLinkedinIn, FaTiktok, FaYoutube, FaWhatsapp } from "react-icons/fa6";
import { useLang } from "../lib/i18n";
import { useSite } from "../lib/site";
import { scrollToTarget } from "../lib/smooth";
import { Logo } from "./Brand";

const NETWORKS = [
  ["instagram", FaInstagram],
  ["facebook", FaFacebookF],
  ["x", FaXTwitter],
  ["linkedin", FaLinkedinIn],
  ["tiktok", FaTiktok],
  ["youtube", FaYoutube],
  ["whatsapp", FaWhatsapp],
];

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
  const { t, pick } = useLang();
  const [showPrivacy, setShowPrivacy] = useState(false);
  const about = t(company.about);
  const privacy = t(company.privacy);
  const social = NETWORKS.filter(([k]) => company.social?.[k]);
  const { email, tel } = company;
  const hasContact = about || social.length > 0 || email || tel;
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-8 sm:px-8">
      <div className="border-t border-white/10 pt-10">
        {hasContact && (
          <div className="flex flex-col gap-8 pb-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <Logo />
              {about && <p className="mt-4 text-sm leading-relaxed text-mist">{about}</p>}
            </div>
            <div className="flex flex-col gap-5">
              {social.length > 0 && (
                <div className="flex gap-3 md:justify-end">
                  {social.map(([k, Icon]) => (
                    <a
                      key={k}
                      href={company.social[k]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={k}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-mist transition-colors hover:border-white hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
              <div className="flex flex-col gap-2 text-sm text-mist md:items-end">
                {email && (
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-white">
                    <FiMail className="h-4 w-4" />
                    {email}
                  </a>
                )}
                {tel && (
                  <a href={`tel:${tel.replace(/\s+/g, "")}`} dir="ltr" className="inline-flex items-center gap-2 hover:text-white">
                    <FiPhone className="h-4 w-4" />
                    {tel}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-mist sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t(company.name)} · {t(company.city)}
          </p>
          {privacy && (
            <button onClick={() => setShowPrivacy(true)} className="hover:text-white">
              {pick("Privacy Policy", "سياسة الخصوصية")}
            </button>
          )}
        </div>
      </div>

      {privacy && showPrivacy && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" onClick={() => setShowPrivacy(false)}>
          <div
            className="relative max-h-[80vh] w-full max-w-2xl overflow-auto rounded-2xl border border-white/10 bg-ink-2 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setShowPrivacy(false)} aria-label={pick("Close", "إغلاق")} className="absolute end-4 top-4 text-mist hover:text-white">
              <FiX className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-semibold">{pick("Privacy Policy", "سياسة الخصوصية")}</h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-mist">{privacy}</p>
          </div>
        </div>
      )}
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
