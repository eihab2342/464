import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { projects, getProject } from "../data/projects";
import { whatsappLink } from "../data/company";
import { NumberedRows, Reveal, SplitTitle, Tilt } from "../components/motion";
import { ProjectLinks, Showcase, hostOf } from "../components/Project";
import { Browser, Phone, screensOf } from "../components/Mocks";
import { Footer } from "../components/Layout";
import NotFound from "./NotFound";

const ease = [0.22, 1, 0.36, 1];

export default function ProjectPage() {
  const { slug } = useParams();
  const p = getProject(slug);
  const { t, ar, to, lang, pick } = useLang();

  useEffect(() => {
    if (p) document.title = `${t(p.name)} — ${t(p.tagline)} | 646`;
  }, [p, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) return <NotFound />;

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const screens = screensOf(p);
  const facts = [
    [pick("Sector", "القطاع"), t(p.category)],
    [pick("Status", "الحالة"), p.status === "live" ? pick("Live", "منشور") : pick("In development", "قيد التطوير")],
    [pick("Platforms", "المنصات"), t(p.platforms)],
    [pick("Services", "الخدمات"), t(p.services)],
  ];

  return (
    <main>
      <section className="relative overflow-hidden pb-16 pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ background: `radial-gradient(800px 500px at 80% 20%, ${p.color}66, transparent 70%)` }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <Link to={to("/work")} className="eyebrow -my-3 inline-flex items-center gap-2 py-3 hover:text-white">
            <FiArrowLeft className="h-3.5 w-3.5 rtl:-scale-x-100" /> {pick("All projects", "جميع الأعمال")}
          </Link>
          <SplitTitle key={p.slug + lang} as="h1" onMount lines={t(p.name)} letterClass="text-chrome-light" className="mt-8 text-[clamp(2.55rem,8.5vw,7.22rem)]" />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <p className="text-2xl font-light text-mist md:text-3xl">{t(p.tagline)}</p>
              <div className="mt-8">
                <ProjectLinks project={p} />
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
            style={{ background: `linear-gradient(160deg, ${p.color}2e, #000 65%)` }}
          >
            <Showcase project={p} />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
        <Reveal>
          <p className="eyebrow">{p.mock === "web" ? pick("Inside the platform", "من داخل المنصة") : pick("Inside the app", "من داخل التطبيق")}</p>
          <SplitTitle lines={pick("Screens", "الشاشات")} letterClass="text-chrome" className="mt-4 text-[clamp(2.21rem,6.8vw,4.67rem)]" />
        </Reveal>
        <div dir="ltr" className="no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 sm:-mx-8 sm:px-8">
          {screens.map((s, k) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, rotateY: -70, x: 60 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: k * 0.12, ease }}
              style={{ transformPerspective: 1200, transformOrigin: "left center" }}
              className={`shrink-0 snap-center ${p.mock === "web" ? "w-[85vw] max-w-[620px]" : "w-[230px] sm:w-[260px]"}`}
            >
              <Tilt max={p.mock === "web" ? 6 : 12} className={p.mock === "web" ? "rounded-[18px]" : "rounded-[2.4rem]"}>
                {p.mock === "web" ? <Browser screen={s} url={hostOf(p)} alt={`${t(p.name)} ${k + 1}`} /> : <Phone screen={s} alt={`${t(p.name)} ${k + 1}`} />}
              </Tilt>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-8 md:py-32">
          <Reveal className="mb-16 grid gap-8 md:grid-cols-[1fr_2fr]">
            <p className="eyebrow !text-black/50">{pick("The challenge", "التحدي")}</p>
            <p className="text-2xl font-medium leading-snug md:text-3xl">{t(p.challenge)}</p>
          </Reveal>
          <Reveal className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <p className="eyebrow !text-black/50">{pick("The solution", "الحل")}</p>
            <p className="text-xl leading-relaxed text-black/75 md:text-2xl">{t(p.description)}</p>
          </Reveal>
          <SplitTitle lines={pick("Features", "المزايا")} letterClass="text-brand-grad" className="mt-24 text-center text-[clamp(2.38rem,7.65vw,5.1rem)]" />
          <div className="mt-14">
            <NumberedRows items={p.features.map((f) => ({ title: t(f.title), text: t(f.text) }))} />
          </div>
          <Reveal className="mt-20 rounded-[32px] bg-ink p-8 text-white md:p-12">
            <p className="eyebrow">{pick("Built with", "التقنيات المستخدمة")}</p>
            <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
              {p.tech.map((x) => (
                <span key={x} className="chip">
                  {x}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
              <p className="text-xl font-medium md:text-2xl">{ar ? `تحتاج منتجًا مثل ${t(p.name)}؟` : `Need a product like ${t(p.name)}?`}</p>
              <div className="flex flex-wrap gap-3">
                <Link to={to("/contact")} className="btn-glow">
                  {pick("Request a quote", "اطلب عرض سعر")}
                </Link>
                <a
                  href={whatsappLink(ar ? `مرحبًا 646، شاهدت ${t(p.name)} وأرغب في منتج مشابه.` : `Hello 646, I saw ${t(p.name)} and would like a similar product.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="bg-ink">
          <nav className="mx-auto grid max-w-7xl grid-cols-2 gap-4 rounded-t-[40px] bg-ink px-4 pt-16 sm:px-8 md:rounded-t-[64px]">
            {[
              ["prev", prev, FiArrowLeft, pick("Previous", "السابق")],
              ["next", next, FiArrowRight, pick("Next", "التالي")],
            ].map(([k, proj, I, label]) => (
              <Link
                key={k}
                to={to(`/work/${proj.slug}`)}
                className={`group rounded-[28px] border border-white/10 p-6 text-white transition-colors hover:border-white/40 md:p-8 ${k === "next" ? "text-end" : ""}`}
              >
                <p className={`eyebrow flex items-center gap-2 ${k === "next" ? "justify-end" : ""}`}>
                  {k === "prev" && <I className="h-3.5 w-3.5 rtl:-scale-x-100" />}
                  {label}
                  {k === "next" && <I className="h-3.5 w-3.5 rtl:-scale-x-100" />}
                </p>
                <p className="mt-3 text-lg font-semibold uppercase md:text-2xl">{t(proj.name)}</p>
              </Link>
            ))}
          </nav>
          <Footer />
        </div>
      </section>
    </main>
  );
}
