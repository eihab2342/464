import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { FiArrowRight, FiEye, FiTarget, FiCompass, FiCode, FiLayers, FiPenTool, FiTrendingUp, FiServer } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { hero, stats, ticker, ticker2, manifesto, about, expertise, process, values } from "../data/company";
import { companies } from "../data/companies";
import { Emblem } from "../components/Brand";
import { Floaters, Reveal, Section3D, SplitTitle, Stats, Tilt } from "../components/motion";
import { Drift, ScrollWords, VelocityMarquee } from "../components/Ambient";
import { WorkChapters, HeroOrbit } from "../components/Group";
import { Footer } from "../components/Layout";
import { ProductWall } from "../components/ProductWall";

const ease = [0.22, 1, 0.36, 1];
const H2 = "mt-4 text-[clamp(1.9rem,3.8vw,3rem)]";

/* ── Hero ─────────────────────────────────────────────────────── */
function Hero() {
  const { t, to, ar } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const emblemScale = useTransform(scrollYProgress, [0, 1], [1, 0.75]);
  const emblemRotate = useTransform(scrollYProgress, [0, 1], [0, ar ? -25 : 25]);

  // emblem follows the mouse a little
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 15 });
  const py = useSpring(my, { stiffness: 60, damping: 15 });
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 40);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 40);
  };

  return (
    <section ref={ref} onPointerMove={onMove} className="bg-grid relative overflow-hidden pb-10 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_75%_25%,#e0405a26,transparent_70%),linear-gradient(to_bottom,transparent_70%,#0d0709)]" />
      <Floaters />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }} className="order-2 text-center lg:order-1 lg:text-start">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">
            <span className="me-2 inline-block h-2 w-2 animate-pulse rounded-full bg-accent align-middle shadow-[0_0_10px_#e0405a]" />
            {t(hero.eyebrow)}
          </motion.p>
          <SplitTitle key={ar ? "ar" : "en"} as="h1" onMount lines={t(hero.title)} letterClass="text-chrome-light" className="mt-6 text-[clamp(2rem,4.3vw,3.6rem)]" />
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
            <Link to={to("/work")} className="btn-glow sweep relative overflow-hidden !px-8 !py-4">
              {t(hero.primary)} <FiArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <Link to={to("/#about")} className="btn-ghost !px-8 !py-4">
              {t(hero.secondary)}
            </Link>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease }}
          className="order-1 lg:order-2"
        >
          <motion.div style={{ x: px, y: py, scale: emblemScale, rotate: emblemRotate }} className="relative mx-auto aspect-square w-[min(70vw,320px)] lg:w-full lg:max-w-[440px]">
            <Emblem className="h-full w-full" />
            <HeroOrbit companies={companies} />
          </motion.div>
        </motion.div>
      </div>
      <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-8">
        <Stats items={stats.map((s) => ({ ...s, label: t(s.label) }))} />
      </div>
      <a href="#manifesto" aria-label={ar ? "مرر للأسفل" : "Scroll down"} className="relative mx-auto mt-12 hidden h-11 w-7 justify-center rounded-full border border-white/25 pt-2 md:flex">
        <span className="scroll-cue h-2 w-1 rounded-full bg-accent" />
      </a>
    </section>
  );
}

/* ── Two marquees that react to scroll speed ─────────────────── */
function TickerItem({ x, big }) {
  const { t, ar } = useLang();
  return (
    <span lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"} className={`flex shrink-0 items-center whitespace-nowrap ${big ? "gap-8 px-4" : "gap-10 px-5"}`}>
      <span className={big ? `display text-[clamp(1.6rem,4vw,3rem)] ${ar ? "text-white/15" : "text-outline"}` : "text-sm uppercase tracking-[0.25em] text-steel"}>{t(x)}</span>
      <span className={big ? "h-3 w-3 rotate-45 bg-accent shadow-[0_0_14px_#e0405a]" : "h-1.5 w-1.5 rotate-45 bg-accent"} />
    </span>
  );
}

function Tickers() {
  return (
    <div className="relative border-y border-white/10 py-6">
      <VelocityMarquee base={2}>
        {ticker2.map((x, i) => (
          <TickerItem key={i} x={x} big />
        ))}
      </VelocityMarquee>
      <VelocityMarquee base={-3} className="mt-4">
        {ticker.map((x, i) => (
          <TickerItem key={i} x={x} />
        ))}
      </VelocityMarquee>
    </div>
  );
}

/* ── Manifesto: words light up as you scroll ─────────────────── */
function Manifesto() {
  const { t, ar } = useLang();
  const text = t(manifesto)
    .replace(ar ? "نجاحها" : "success", ar ? "*نجاحها*" : "*success*")
    .replace(ar ? "نجاحنا." : "ours.", ar ? "*نجاحنا.*" : "*ours.*");
  return (
    <section id="manifesto" className="relative mx-auto max-w-5xl scroll-mt-24 px-4 py-28 sm:px-8 md:py-40">
      <Reveal>
        <p className="eyebrow mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-accent" />
          {ar ? "ما نؤمن به" : "What we believe"}
        </p>
      </Reveal>
      <ScrollWords key={ar ? "ar" : "en"} text={text} className="text-[clamp(1.5rem,3.4vw,2.7rem)] font-semibold leading-[1.45] text-white" />
    </section>
  );
}

/* ── About ───────────────────────────────────────────────────── */
function About() {
  const { t, to, ar } = useLang();
  const cards = [
    [FiEye, about.vision],
    [FiTarget, about.mission],
  ];
  return (
    <div id="about" className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <Reveal>
          <p className="eyebrow !text-black/50">{t(about.eyebrow)}</p>
          <SplitTitle lines={t(about.title)} letterClass="text-brand-grad" className={H2} />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-black/65">{t(about.text)}</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map(([Icon, c], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotateY: ar ? -50 : 50, y: 30 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease }}
              style={{ transformPerspective: 1000 }}
            >
              <Tilt max={8} className="h-full rounded-[28px]">
                <div className="relative h-full overflow-hidden rounded-[28px] bg-ink p-7 text-white">
                  <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,#e0405a40,transparent)]" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(160deg,#c2253f,#680313)] shadow-[0_10px_30px_-10px_#e0405a]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-6 text-xl font-semibold">{t(c.title)}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-mist">{t(c.text)}</p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* our products at a glance */}
      <div className="mt-20 grid gap-4 sm:grid-cols-2">
        {companies.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: i * 0.12, ease }}
          >
            <Link
              to={to(`/work/${c.slug}`)}
              className="group flex items-center gap-5 rounded-[28px] border border-black/10 bg-white/90 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_30px_60px_-30px_#68031366]"
            >
              <span className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-[0_8px_24px_-12px_#0003]">
                <img src={c.logo} alt="" className="max-h-full max-w-full object-contain" loading="lazy" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold text-ink">{t(c.name)}</span>
                <span className="block text-sm text-black/55">{t(c.sector)}</span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/15 text-ink transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <FiArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45 rtl:-scale-x-100 rtl:group-hover:rotate-45" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── Our work: stacked panels ────────────────────────────────── */
function Work() {
  const { to, ar } = useLang();
  return (
    <section id="work" className="scroll-mt-10 rounded-t-[40px] bg-[linear-gradient(to_bottom,#0d0709_calc(100%-200px),transparent)] px-4 pb-32 pt-24 sm:px-8 md:rounded-t-[64px] md:pt-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow">{ar ? "أعمال نملكها وندير تشغيلها" : "Businesses we own and run"}</p>
            <SplitTitle lines={ar ? "أعمالنا" : ["Our", "work"]} letterClass="text-chrome" className={H2} />
          </div>
          <Link to={to("/work")} className="btn-ghost w-fit">
            {ar ? "كل الأعمال" : "All work"} <FiArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </Reveal>
        <WorkChapters companies={companies} />
      </div>
    </section>
  );
}

/* ── Expertise: horizontal strip pinned while you scroll ─────── */
const expertiseIcons = { strategy: FiCompass, tech: FiCode, design: FiPenTool, growth: FiTrendingUp, ops: FiServer, ventures: FiLayers };

function ExpertiseCard({ item, index, progress, total }) {
  const { t } = useLang();
  const Icon = expertiseIcons[item.key];
  const spin = useTransform(progress, [0, 1], [0, 90 + index * 20]);
  const center = (index + 0.5) / total;
  const lift = useTransform(progress, [center - 0.3, center, center + 0.3], [24, -12, 24]);
  return (
    <motion.article
      style={{ y: lift }}
      className="group relative flex h-[min(56vh,440px)] w-[min(78vw,380px)] shrink-0 flex-col overflow-hidden rounded-[32px] border border-white/10 bg-ink-2/95 p-7 transition-colors hover:border-accent/40 md:p-9"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_300px_at_100%_0%,#e0405a26,transparent_70%)]" />
      <motion.div style={{ rotate: spin }} className="pointer-events-none absolute -bottom-16 -end-16 text-white/[0.05]">
        <Icon className="h-72 w-72" />
      </motion.div>
      <div className="relative flex items-center justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(160deg,#c2253f,#680313)] shadow-[0_14px_40px_-12px_#e0405a] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </span>
        <span className="display text-extrude-dark text-4xl text-white/85" dir="ltr">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative mt-auto">
        <h3 className="text-2xl font-bold md:text-3xl">{t(item.title)}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">{t(item.text)}</p>
        <span className="mt-6 block h-px w-full origin-left scale-x-[0.25] bg-gradient-to-r from-accent to-transparent transition-transform duration-700 group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l" />
      </div>
    </motion.article>
  );
}

function Expertise() {
  const { ar } = useLang();
  const ref = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => p * dist * (ar ? 1 : -1));
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(expertise.length - 1, Math.floor(p * expertise.length))));

  useLayoutEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [ar]);

  return (
    <section id="expertise" ref={ref} className="relative" style={{ height: `${expertise.length * 55 + 60}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between gap-6 px-4 sm:px-8 md:mb-12">
          <div>
            <p className="eyebrow">{ar ? "دور 646" : "The role of 646"}</p>
            <SplitTitle lines={ar ? "ما نقدّمه لأعمالنا" : ["What we give", "our businesses"]} letterClass="text-chrome" className={H2} />
          </div>
          <p className="display text-2xl md:text-4xl" dir="ltr">
            <span className="text-accent">{String(active + 1).padStart(2, "0")}</span>
            <span className="text-white/30"> / {String(expertise.length).padStart(2, "0")}</span>
          </p>
        </div>
        <motion.div ref={track} style={{ x }} className="flex w-max gap-5 px-4 sm:px-8 md:gap-6">
          {expertise.map((e, i) => (
            <ExpertiseCard key={e.key} item={e} index={i} total={expertise.length} progress={scrollYProgress} />
          ))}
        </motion.div>
        <div className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-8">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-[linear-gradient(90deg,#680313,#e0405a)] rtl:origin-right" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── How we work: a line that draws as you scroll ────────────── */
function Step({ item, index, total, progress }) {
  const { t, ar } = useLang();
  const at = (index + 0.4) / total;
  const lit = useTransform(progress, [at - 0.08, at], [0, 1]);
  const scale = useTransform(progress, [at - 0.08, at], [0.4, 1]);
  const even = index % 2 === 0;
  return (
    <div className="relative grid gap-6 py-8 md:grid-cols-2 md:gap-20 md:py-10">
      <div className="absolute start-[7px] top-12 z-10 grid h-7 w-7 place-items-center overflow-hidden rounded-full border-2 border-black/15 bg-white md:start-[calc(50%-14px)] md:top-14">
        <motion.span style={{ opacity: lit, scale }} className="h-full w-full rounded-full bg-[linear-gradient(160deg,#e0405a,#680313)]" />
      </div>
      <motion.div
        initial={{ opacity: 0, x: (even ? 1 : -1) * (ar ? 60 : -60) }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease }}
        className={`ps-16 md:ps-0 ${even ? "md:pe-6 md:text-end" : "md:col-start-2 md:ps-6"}`}
      >
        <span className="block">
          <span className="display text-outline-dark inline-block text-6xl md:text-7xl" dir="ltr">
            {String(index + 1).padStart(2, "0")}
          </span>
        </span>
        <h3 className="mt-2 text-2xl font-bold text-ink md:text-3xl">{t(item.title)}</h3>
        <p className={`mt-3 max-w-md text-base leading-relaxed text-black/60 ${even ? "md:ms-auto" : ""}`}>{t(item.text)}</p>
      </motion.div>
    </div>
  );
}

function Process() {
  const { ar } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <div id="process" className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-8 md:py-32">
      <Reveal className="text-center">
        <p className="eyebrow !text-black/50">{ar ? "من الفكرة إلى عمل قائم" : "From idea to a standing business"}</p>
        <SplitTitle lines={ar ? "كيف نبني أعمالنا" : ["How we build", "a business"]} letterClass="text-brand-grad" className={H2} />
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
          {ar ? "خمس مراحل نمرّ بها مع كل عمل جديد، من الفكرة حتى يكبر ويثبت مكانه." : "Five stages we go through with every new business, from the idea until it grows and holds its place."}
        </p>
      </Reveal>
      <div ref={ref} className="relative mt-16">
        <div className="absolute bottom-0 start-5 top-0 w-[2px] bg-black/10 md:start-[calc(50%-1px)]" />
        <motion.div style={{ scaleY: fill }} className="absolute bottom-0 start-5 top-0 w-[2px] origin-top bg-[linear-gradient(#e0405a,#680313)] md:start-[calc(50%-1px)]" />
        {process.map((s, i) => (
          <Step key={i} item={s} index={i} total={process.length} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

/* ── Values ──────────────────────────────────────────────────── */
function Values() {
  const { t, ar } = useLang();
  return (
    <section id="values" className="bg-grid relative scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8 md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow">{ar ? "ما يحكم عملنا" : "What guides our work"}</p>
          <SplitTitle lines={ar ? "قيمنا" : ["Our", "values"]} letterClass="text-chrome" className={H2} />
        </Reveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotateX: -60, y: 40 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease }}
              style={{ transformPerspective: 1000, transformOrigin: "top" }}
            >
              <Tilt max={10} className="h-full rounded-[28px]">
                <article className="group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/95 p-8 transition-colors hover:border-accent/40">
                  <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,#e0405a33,transparent)] transition-transform duration-700 group-hover:scale-[2]" />
                  <span className="display text-extrude-dark text-3xl text-white/90" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold uppercase">{t(v.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{t(v.text)}</p>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Statement: a giant 646 that grows with scroll ───────────── */
function Statement() {
  const { ar } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.05, 1.4]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.8, 1], [0, 1, 1, 0.2]);
  const left = useTransform(scrollYProgress, [0, 1], ["-25%", "15%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["25%", "-15%"]);
  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_400px_at_50%_50%,#e0405a30,transparent_70%)]" />
      <motion.p style={{ scale, opacity }} className="display text-outline select-none text-center text-[clamp(9rem,32vw,28rem)] !leading-none" dir="ltr" aria-hidden="true">
        646
      </motion.p>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <motion.p style={{ x: left }} className="display text-[clamp(1.6rem,4.2vw,3.4rem)] text-white">
          {ar ? "من الدوحة،" : "From Doha,"}
        </motion.p>
        <motion.p style={{ x: right }} className="display text-brand-grad-light text-[clamp(1.6rem,4.2vw,3.4rem)]">
          {ar ? "نبني ما يبقى." : "we build what lasts."}
        </motion.p>
      </div>
    </section>
  );
}

export default function Home() {
  const { ar } = useLang();
  useEffect(() => {
    document.title = ar ? "646 للحلول البرمجية | عرض وطلب قطر · سيل ماكس" : "646 For Software Solutions | Ard w Talab Qatar · SaleMax";
  }, [ar]);
  return (
    <main>
      <Hero />
      <Tickers />
      <Manifesto />
      <Section3D className="relative rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <Drift />
        <About />
      </Section3D>
      <div className="bg-[linear-gradient(#fff_0,#fff_80px,transparent_80px)]">
        <Work />
      </div>
      <ProductWall />
      <Expertise />
      <Values />
      <Section3D className="relative rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <Drift />
        <Process />
      </Section3D>
      <div className="bg-white">
        <div className="rounded-t-[40px] bg-ink md:rounded-t-[64px]">
          <Statement />
          <Footer />
        </div>
      </div>
    </main>
  );
}
