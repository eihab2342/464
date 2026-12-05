import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiCode, FiSmartphone, FiShoppingCart, FiGrid, FiLayers, FiTool, FiPlus } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { hero, stats, services, industries, process, whyUs, about, tech, faq } from "../data/company";
import { projects } from "../data/projects";
import { Emblem } from "../components/Brand";
import { Floaters, NumberedRows, Reveal, Section3D, SplitTitle, Stats, Tilt } from "../components/motion";
import { ProjectCard, RingCarousel } from "../components/Project";
import { Footer } from "../components/Layout";

const ease = [0.22, 1, 0.36, 1];
const serviceIcons = { web: FiCode, mobile: FiSmartphone, ecommerce: FiShoppingCart, business: FiGrid, custom: FiLayers, support: FiTool };

function Hero() {
  const { t, to, ar } = useLang();
  return (
    <section className="bg-grid relative overflow-hidden pb-10 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_75%_25%,#e0405a26,transparent_70%),linear-gradient(to_bottom,transparent_60%,#0d0709)]" />
      <Floaters />
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="order-2 text-center lg:order-1 lg:text-start">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">
            <span className="me-2 inline-block h-2 w-2 animate-pulse rounded-full bg-accent align-middle shadow-[0_0_10px_#e0405a]" />
            {t(hero.eyebrow)}
          </motion.p>
          <SplitTitle
            key={ar ? "ar" : "en"}
            as="h1"
            onMount
            lines={t(hero.title)}
            letterClass="text-chrome-light"
            className="mt-6 text-[clamp(2.21rem,6.29vw,5.44rem)]"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-mist md:text-lg lg:mx-0"
          >
            {t(hero.text)}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link to={to("/contact")} className="btn-glow sweep relative overflow-hidden !px-8 !py-4">
              {t(hero.primary)} <FiArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <Link to={to("/work")} className="btn-ghost !px-8 !py-4">
              {t(hero.secondary)}
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease }}
          className="order-1 lg:order-2"
        >
          <Emblem className="mx-auto aspect-square w-[min(68vw,300px)] lg:w-full lg:max-w-[460px]" />
        </motion.div>
      </div>
      <div className="relative mx-auto mt-14 max-w-7xl px-4 sm:px-8">
        <Stats items={stats.map((s) => ({ ...s, label: t(s.label) }))} />
      </div>
    </section>
  );
}

function Marquee() {
  const { t, ar } = useLang();
  const list = [...industries, ...industries];
  return (
    <div className="overflow-hidden border-y border-white/10 py-5" dir="ltr">
      <div className="marquee gap-10" style={{ "--duration": "40s" }}>
        {list.map((x, i) => (
          <span key={i} lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"} className="flex shrink-0 items-center gap-10 whitespace-nowrap text-sm uppercase tracking-[0.25em] text-steel">
            {t(x)}
            <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  const { t, ar } = useLang();
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-8 md:py-32">
      <Reveal className="max-w-3xl">
        <p className="eyebrow !text-black/50">{ar ? "ماذا نقدم" : "What we do"}</p>
        <SplitTitle lines={ar ? ["خدماتنا"] : ["Our", "services"]} className="mt-4 text-[clamp(2.55rem,7.65vw,5.52rem)]" letterClass="text-brand-grad" />
        <p className="mt-6 text-lg leading-relaxed text-black/60">
          {ar
            ? "من موقع واحد إلى منظومة كاملة من المنصات والتطبيقات ولوحات التحكم — نتولى التصميم والتطوير والإطلاق والدعم."
            : "From a single website to a full ecosystem of platforms, apps and dashboards — we handle design, development, launch and support."}
        </p>
      </Reveal>
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.key];
          return (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, rotateX: -60, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease }}
              style={{ transformPerspective: 1000, transformOrigin: "top" }}
            >
              <Tilt max={10} className="h-full rounded-[28px]">
                <article className="group relative h-full overflow-hidden rounded-[28px] bg-ink p-8 text-white">
                  <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,#e0405a33,transparent)] transition-transform duration-700 group-hover:scale-150" />
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(160deg,#c2253f,#680313)] text-white shadow-[0_10px_30px_-10px_#e0405a]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="display text-extrude-dark text-5xl text-white/90" dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold uppercase leading-tight md:text-2xl">{t(s.title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{t(s.text)}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {t(s.points).map((p) => (
                      <span key={p} className="chip">
                        {p}
                      </span>
                    ))}
                  </div>
                </article>
              </Tilt>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Work() {
  const { to, ar } = useLang();
  return (
    <Section3D id="work" className="scroll-mt-10 rounded-t-[40px] bg-ink px-4 pb-24 pt-24 sm:px-8 md:rounded-t-[64px] md:pt-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="eyebrow">{ar ? "منتجات حقيقية يستخدمها عملاء حقيقيون" : "Real products, used by real customers"}</p>
          <SplitTitle lines={ar ? "أعمالنا" : "Our work"} letterClass="text-chrome" className="mt-4 text-[clamp(2.55rem,9.35vw,6.8rem)]" />
        </Reveal>
        <RingCarousel projects={projects} />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProjectCard project={p} large />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Link to={to("/work")} className="btn-ghost !px-8 !py-4">
            {ar ? "شاهد جميع الأعمال" : "View all projects"} <FiArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </Reveal>
      </div>
    </Section3D>
  );
}

function Process() {
  const { t, ar } = useLang();
  return (
    <section id="process" className="bg-grid scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8 md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow">{ar ? "من الفكرة إلى الإطلاق" : "From idea to launch"}</p>
          <SplitTitle lines={ar ? "طريقة عملنا" : ["How we", "work"]} letterClass="text-chrome" className="mt-4 text-[clamp(2.55rem,7.65vw,5.52rem)]" />
        </Reveal>
        <ol className="relative mt-16 grid gap-4 md:grid-cols-4 lg:grid-cols-7">
          <div className="pointer-events-none absolute inset-x-0 top-[38px] hidden h-px bg-[linear-gradient(90deg,transparent,#e0405a88,transparent)] lg:block" />
          {process.map((s, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, rotateY: ar ? 70 : -70, y: 30 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.09, ease }}
              style={{ transformPerspective: 1000 }}
              className="relative rounded-[24px] border border-white/10 bg-ink-2/80 p-6 backdrop-blur"
            >
              <span
                className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-ink font-semibold text-white shadow-[0_0_20px_#e0405a55]"
                dir="ltr"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold uppercase">{t(s.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{t(s.text)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyUs() {
  const { t, ar } = useLang();
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-8 md:py-32">
      <Reveal className="text-center">
        <p className="eyebrow !text-black/50">{ar ? "لماذا 646" : "Why 646"}</p>
        <SplitTitle lines={ar ? "لماذا نحن" : ["Why", "choose us"]} className="mt-4 text-[clamp(2.55rem,7.65vw,5.52rem)]" letterClass="text-brand-grad" />
      </Reveal>
      <div className="mt-16">
        <NumberedRows items={whyUs.map((w) => ({ title: t(w.title), text: t(w.text) }))} />
      </div>
    </div>
  );
}

function About() {
  const { t, to, ar } = useLang();
  return (
    <div id="about" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-24 sm:px-8 md:pb-32">
      <div className="grid overflow-hidden rounded-[40px] bg-ink text-white md:grid-cols-[1fr_1.2fr]">
        <div className="relative flex items-center justify-center bg-[radial-gradient(closest-side,#e0405a40,transparent)] p-10">
          <motion.img
            src="/logo-646.png"
            alt="646"
            loading="lazy"
            initial={{ rotateY: -90, opacity: 0 }}
            whileInView={{ rotateY: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease }}
            className="w-[min(80%,340px)] rounded-full bg-white p-2 shadow-[0_0_0_10px_#ffffff10,0_30px_80px_-20px_#e0405a99]"
          />
        </div>
        <div className="p-8 md:p-14">
          <p className="eyebrow">{t(about.eyebrow)}</p>
          <h3 className="mt-4 text-3xl font-semibold uppercase md:text-5xl">{t(about.title)}</h3>
          <p className="mt-2 text-accent">{t(about.role)}</p>
          <p className="mt-6 leading-relaxed text-mist">{t(about.text)}</p>
          <div className="mt-8 rounded-[24px] border border-white/10 p-6">
            <p className="font-semibold">{t(about.teamTitle)}</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">{t(about.teamText)}</p>
          </div>
          <Link to={to("/contact")} className="btn-ghost mt-8">
            {ar ? "تحدّث مع فريقنا" : "Talk to our team"} <FiArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
      <Reveal className="mt-14 text-center">
        <p className="eyebrow !text-black/50">{ar ? "التقنيات التي نستخدمها" : "Technology we use"}</p>
        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2" dir="ltr">
          {tech.map((x) => (
            <span key={x} className="rounded-full border border-black/15 px-4 py-2 text-xs uppercase tracking-[0.1em] text-black/70">
              {x}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

function Faq() {
  const { t, ar } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-4 pt-24 sm:px-8 md:pt-32">
      <Reveal className="text-center">
        <p className="eyebrow">{ar ? "لديك سؤال؟" : "Got questions?"}</p>
        <SplitTitle lines={ar ? "الأسئلة الشائعة" : "FAQ"} letterClass="text-chrome" className="mt-4 text-[clamp(2.55rem,7.65vw,5.52rem)]" />
      </Reveal>
      <div className="mt-14 border-t border-white/10">
        {faq.map((f, i) => (
          <div key={i} className="border-b border-white/10">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-start text-lg font-medium md:text-xl"
              aria-expanded={open === i}
            >
              {t(f.q)}
              <FiPlus className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open === i ? "rotate-45 text-accent" : ""}`} />
            </button>
            <motion.div
              initial={false}
              animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
              transition={{ duration: 0.35, ease }}
              className="overflow-hidden"
            >
              <p className="pb-6 leading-relaxed text-mist">{t(f.a)}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { ar } = useLang();
  useEffect(() => {
    document.title = ar ? "646 للحلول البرمجية | تطوير المواقع والتطبيقات" : "646 For Software Solutions | Web & App Development";
  }, [ar]);
  return (
    <main>
      <Hero />
      <Marquee />
      <Section3D className="rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <Services />
      </Section3D>
      <div className="bg-white">
        <Work />
      </div>
      <Process />
      <Section3D className="rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <WhyUs />
        <About />
      </Section3D>
      <div className="bg-white">
        <div className="rounded-t-[40px] bg-ink md:rounded-t-[64px]">
          <Faq />
          <Footer />
        </div>
      </div>
    </main>
  );
}
