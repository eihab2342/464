import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiGlobe, FiMenu, FiX, FiMail, FiMapPin, FiPhone, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useLang } from "../lib/i18n";
import { company, nav, whatsappLink } from "../data/company";
import { Logo } from "./Brand";
import { Reveal, SplitTitle } from "./motion";
import { scrollToTarget } from "../lib/smooth";

export function Header() {
  const [open, setOpen] = useState(false);
  const { t, to, ar, switchTo } = useLang();
  const close = () => setOpen(false);

  const LangSwitch = ({ className = "" }) => (
    <Link
      to={switchTo}
      onClick={close}
      lang={ar ? "en" : "ar"}
      className={`inline-flex items-center gap-1.5 text-xs font-medium text-mist hover:text-white ${className}`}
    >
      <FiGlobe className="h-3.5 w-3.5" />
      {ar ? "English" : "العربية"}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0d0709]/90">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
        <Link to={to("/")} onClick={close} className="-my-3 shrink-0 py-3" aria-label="646 — home">
          <Logo />
        </Link>
        <div className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={to(n.to)} className="text-xs font-medium uppercase tracking-[0.15em] text-mist hover:text-white">
              {t(n.label)}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-5 lg:flex">
          <LangSwitch />
          <Link to={to("/contact")} className="btn-glow !px-5 !py-2.5">
            {ar ? "تواصل معنا" : "Contact us"}
          </Link>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          <LangSwitch className="px-2 py-3" />
          <button className="-me-2 grid h-11 w-11 place-items-center" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-[#0d0709] px-4 pb-6 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={to(n.to)} onClick={close} className="block border-b border-white/10 py-4 text-sm uppercase tracking-[0.15em]">
              {t(n.label)}
            </Link>
          ))}
          <Link to={to("/contact")} onClick={close} className="btn-glow mt-5 w-full">
            {ar ? "تواصل معنا" : "Contact us"}
          </Link>
        </div>
      )}
    </header>
  );
}

/* Footer with the closing call-to-action */
export function Footer({ cta = true }) {
  const { t, to, ar, pick } = useLang();
  const hello = pick("Hello 646, I would like to get in touch.", "مرحبًا 646، أرغب في التواصل معكم.");
  const contacts = [
    { icon: FaWhatsapp, label: company.phone, note: pick("WhatsApp", "واتساب"), href: whatsappLink(hello) },
    { icon: FiPhone, label: company.phone, note: pick("Phone", "هاتف"), href: `tel:${company.phoneHref}` },
    { icon: FiMail, label: company.email, href: `mailto:${company.email}` },
    { icon: FiMapPin, label: t(company.city), href: company.mapUrl },
    { label: "LinkedIn", href: company.linkedin, arrow: true },
  ];
  const links = [
    [{ en: "About", ar: "من نحن" }, "/#about"],
    [{ en: "Our work", ar: "أعمالنا" }, "/work"],
    [{ en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" }, "/work/ard-w-talab-qatar"],
    [{ en: "SaleMax", ar: "سيل ماكس" }, "/work/salemax"],
    [{ en: "What we do", ar: "ما نقدّمه" }, "/#expertise"],
    [{ en: "How we build", ar: "كيف نبني" }, "/#process"],
    [{ en: "Contact", ar: "تواصل معنا" }, "/contact"],
  ];

  return (
    <footer id="contact" className="mx-auto max-w-7xl px-4 pb-10 pt-24 sm:px-8">
      <div className="border-t border-white/10 pt-20">
        {cta && (
          <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow mb-6">{pick("Partnerships · Investment · Careers", "شراكات · استثمار · توظيف")}</p>
              <SplitTitle
                lines={ar ? ["لنصنع", "المستقبل", "معًا."] : ["Let's build", "the future", "together."]}
                letterClass="text-chrome"
                className="text-[clamp(2rem,4.4vw,3.5rem)]"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="divide-y divide-white/10">
                {contacts.map(({ icon: I, label, note, href, arrow }) => (
                  <li key={href + label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 py-3.5 text-mist transition-colors hover:text-white"
                    >
                      {I && <I className="h-4 w-4 shrink-0" />}
                      <span className="break-all" dir={label.startsWith("+") ? "ltr" : undefined}>
                        {label}
                      </span>
                      {note && <span className="ms-auto text-xs text-slate">{note}</span>}
                      {arrow && <FiArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />}
                    </a>
                  </li>
                ))}
              </ul>
              <Link to={to("/contact")} className="btn-glow mt-6 w-full !py-4">
                {pick("Get in touch", "تواصل معنا")}
              </Link>
            </Reveal>
          </div>
        )}
        <div className={`${cta ? "mt-20 border-t border-white/10 pt-10" : ""} grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-center`}>
          <div>
            <Logo size="lg" />
            <p className="mt-3 text-sm text-slate">
              {t(company.fullName)} · {t(company.city)}
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {links.map(([l, h]) => (
              <Link key={h} to={to(h)} className="text-xs uppercase tracking-[0.15em] text-mist hover:text-white">
                {t(l)}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-slate md:text-end">
            © {new Date().getFullYear()} {t(company.fullName)}. {pick("All rights reserved.", "جميع الحقوق محفوظة.")}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* Scroll to top on page change, or to #section when the link has a hash */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) scrollToTarget(el);
      }, 80);
      return () => clearTimeout(t);
    }
    scrollToTarget(0, { immediate: true });
  }, [pathname, hash]);
  return null;
}

/* Floating WhatsApp button */
export function WhatsAppFab() {
  const { pick } = useLang();
  return (
    <a
      href={whatsappLink(pick("Hello 646, I would like to get in touch.", "مرحبًا 646، أرغب في التواصل معكم."))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 end-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_#25d366] transition-transform hover:scale-110"
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  );
}
