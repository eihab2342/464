import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiGlobe } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { companies, getCompany } from "../data/companies";
import { NumberedRows, Reveal, SplitTitle, Tilt } from "../components/motion";
import { CompanyBadge, ProjectLinks, Showcase, hostOf } from "../components/Project";
import { GalleryStrip } from "../components/Group";
import { Browser, Phone, screensOf } from "../components/Mocks";
import { Footer } from "../components/Layout";
import NotFound from "./NotFound";
import { ProductWall } from "../components/ProductWall";

/* Horizontal row of real screens (browser windows or phones) */
function ScreenRow({ eyebrow, title, items, web = false, c }) {
  const { t } = useLang();
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <SplitTitle lines={title} letterClass="text-chrome" className={H2} />
      </Reveal>
      <div dir="ltr" className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 sm:-mx-8 sm:px-8">
        {items.map((s, k) => (
          <motion.div
            key={s + k}
            initial={{ opacity: 0, rotateY: -70, x: 60 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, delay: Math.min(k, 5) * 0.1, ease }}
            style={{ transformPerspective: 1200, transformOrigin: "left center" }}
            className={`shrink-0 snap-center ${web ? "w-[85vw] max-w-[680px]" : "w-[220px] sm:w-[250px]"}`}
          >
            <Tilt max={web ? 6 : 12} className={web ? "rounded-[18px]" : "rounded-[2.4rem]"}>
              {web ? <Browser screen={s} url={hostOf(c)} alt={`${t(c.name)} ${k + 1}`} /> : <Phone screen={s} alt={`${t(c.name)} ${k + 1}`} />}
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const ease = [0.22, 1, 0.36, 1];
const H2 = "mt-4 text-[clamp(1.9rem,3.8vw,3rem)]";

export default function CompanyPage() {
  const { slug } = useParams();
  const c = getCompany(slug);
  const { t, ar, to, lang, pick } = useLang();

  useEffect(() => {
    if (c) document.title = `${t(c.name)} — ${t(c.sector)} | 646`;
  }, [c, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!c) return <NotFound />;

  const i = companies.indexOf(c);
  const next = companies[(i + 1) % companies.length];
  const screens = screensOf(c);
  const facts = [
    [pick("Sector", "القطاع"), t(c.sector)],
    [pick("Market", "السوق"), t(c.market)],
    [pick("Platforms", "المنصات"), t(c.platforms)],
    [pick("Run by", "الإدارة"), pick("646 For Software Solutions", "646 للحلول البرمجية")],
  ];

  return (
    <main>
      <section className="relative overflow-hidden pb-16 pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: `radial-gradient(800px 500px at 80% 20%, ${c.color}66, transparent 70%)` }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <Link to={to("/work")} className="eyebrow -my-3 inline-flex items-center gap-2 py-3 hover:text-white">
            <FiArrowLeft className="h-3.5 w-3.5 rtl:-scale-x-100" /> {pick("All work", "كل الأعمال")}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="mt-8 flex items-center gap-4">
            <CompanyBadge company={c} full className="h-14 w-36 !rounded-xl md:h-16 md:w-44" />
            <span className="chip">{t(c.sector)}</span>
          </motion.div>
          <SplitTitle key={c.slug + lang} as="h1" onMount lines={t(c.name)} letterClass="text-chrome-light" className="mt-6 text-[clamp(2rem,4.6vw,3.75rem)]" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <p className="text-lg font-light text-mist md:text-2xl">{t(c.tagline)}</p>
              <div className="mt-8">
                <ProjectLinks project={c} />
              </div>
            </motion.div>
            <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="grid grid-cols-2 gap-x-6 border-t border-white/10">
              {facts.map(([k, v]) => (
                <div key={k} className="border-b border-white/10 py-4">
                  <dt className="eyebrow !tracking-[0.2em]">{k}</dt>
                  <dd className="mt-1 font-medium">{v}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="mt-16 overflow-hidden rounded-[28px] border border-white/10 md:rounded-[40px]"
            style={{ background: `linear-gradient(160deg, ${c.color}2e, #000 65%)` }}
          >
            <Showcase project={c} />
          </motion.div>
        </div>
      </section>

      {c.web?.length > 0 && (
        <ScreenRow
          eyebrow={pick("On the web", "على الويب")}
          title={pick("Website", "الموقع")}
          items={c.web}
          web
          c={c}
        />
      )}
      <ScreenRow
        eyebrow={pick("On the phone", "على الموبايل")}
        title={pick("App & mobile", "التطبيق والموبايل")}
        items={[...(c.mock === "app" ? screens : []), ...(c.mobile ?? [])]}
        c={c}
      />

      <ProductWall
        only={c}
        eyebrow={pick("A closer look", "نظرة من الداخل")}
        title={t(c.name)}
        text={t(c.tagline)}
      />

      <section className="rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-8 md:py-32">
          <Reveal className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <p className="eyebrow !text-black/50">{pick("Overview", "نبذة")}</p>
            <p className="text-base leading-relaxed text-black/75 md:text-xl">{t(c.about)}</p>
          </Reveal>
          <SplitTitle lines={pick("Key features", "أبرز المزايا")} letterClass="text-brand-grad" className="mt-24 text-center text-[clamp(1.9rem,3.8vw,3rem)]" />
          <div className="mt-14">
            <NumberedRows items={c.offering.map((f) => ({ title: t(f.title), text: t(f.text) }))} />
          </div>
        </div>

        {c.gallery?.length > 0 && (
          <div className="bg-ink pb-4 pt-20">
            <Reveal className="mx-auto mb-10 max-w-7xl px-4 sm:px-8">
              <p className="eyebrow">{pick("From the brand", "من الهوية البصرية")}</p>
              <SplitTitle lines={t(c.name)} letterClass="text-chrome" className={H2} />
            </Reveal>
            <GalleryStrip images={c.gallery} />
          </div>
        )}

        <div className="bg-ink">
          <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-8">
            <Reveal className="rounded-[32px] border border-white/10 p-8 md:p-12" >
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <CompanyBadge company={c} className="h-14 w-14" />
                  <p className="text-xl font-medium md:text-2xl">
                    {ar ? `تواصل مع ${t(c.name)}` : `Get in touch with ${t(c.name)}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                      <FiGlobe className="h-4 w-4" /> {pick("Website", "الموقع")}
                    </a>
                  )}
                  <Link to={to("/contact")} className="btn-glow">
                    {pick("Contact us", "تواصل معنا")}
                  </Link>
                </div>
              </div>
            </Reveal>
            <Link
              to={to(`/work/${next.slug}`)}
              className="group mt-4 flex items-center justify-between gap-4 rounded-[32px] border border-white/10 p-6 text-white transition-colors hover:border-white/40 md:p-8"
            >
              <div className="flex items-center gap-4">
                <CompanyBadge company={next} className="h-12 w-12" />
                <div>
                  <p className="eyebrow">{pick("Next", "العمل التالي")}</p>
                  <p className="mt-1 text-lg font-semibold uppercase md:text-2xl">{t(next.name)}</p>
                </div>
              </div>
              <FiArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
          <Footer />
        </div>
      </section>
    </main>
  );
}
