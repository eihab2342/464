import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiEye, FiTarget } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { hero, stats, ticker, about, values, role } from "../data/company";
import { companies } from "../data/companies";
import { Emblem } from "../components/Brand";
import { Floaters, NumberedRows, Reveal, Section3D, SplitTitle, Stats, Tilt } from "../components/motion";
import { CompanyChapters, GroupTree, HeroOrbit } from "../components/Group";
import { Footer } from "../components/Layout";

const ease = [0.22, 1, 0.36, 1];
const H2 = "mt-4 text-[clamp(1.9rem,3.8vw,3rem)]";

function Hero() {
  const { t, to, ar } = useLang();
  return (
    <section className="bg-grid relative overflow-hidden pb-10 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_75%_25%,#e0405a26,transparent_70%),linear-gradient(to_bottom,transparent_60%,#0d0709)]" />
      <Floaters />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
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
            className="mt-6 text-[clamp(2rem,4.3vw,3.6rem)]"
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
            <Link to={to("/companies")} className="btn-glow sweep relative overflow-hidden !px-8 !py-4">
              {t(hero.primary)} <FiArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <Link to={to("/#about")} className="btn-ghost !px-8 !py-4">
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
          <div className="relative mx-auto aspect-square w-[min(70vw,320px)] lg:w-full lg:max-w-[440px]">
            <Emblem className="h-full w-full" />
            <HeroOrbit companies={companies} />
          </div>
        </motion.div>
      </div>
      <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-8">
        <Stats items={stats.map((s) => ({ ...s, label: t(s.label) }))} />
      </div>
    </section>
  );
}

function Ticker() {
  const { t, ar } = useLang();
  const list = [...ticker, ...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-y border-white/10 py-5" dir="ltr">
      <div className="marquee gap-10" style={{ "--duration": "45s" }}>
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

function About() {
  const { t, ar } = useLang();
  const cards = [
    [FiEye, about.vision],
    [FiTarget, about.mission],
  ];
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-8 md:py-32">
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
                <div className="h-full rounded-[28px] bg-ink p-7 text-white">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(160deg,#c2253f,#680313)] shadow-[0_10px_30px_-10px_#e0405a]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{t(c.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{t(c.text)}</p>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-24">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow !text-black/50">{ar ? "هيكل المجموعة" : "Group structure"}</p>
        </Reveal>
        <GroupTree companies={companies} />
      </div>
    </section>
  );
}

function Companies() {
  const { to, ar } = useLang();
  return (
    <section id="companies" className="scroll-mt-10 rounded-t-[40px] bg-ink px-4 pb-24 pt-24 sm:px-8 md:rounded-t-[64px] md:pt-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow">{ar ? "شركات تحت مظلة 646" : "Companies under the 646 umbrella"}</p>
            <SplitTitle lines={ar ? "شركاتنا" : ["Our", "companies"]} letterClass="text-chrome" className={H2} />
          </div>
          <Link to={to("/companies")} className="btn-ghost w-fit">
            {ar ? "كل الشركات" : "All companies"} <FiArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </Reveal>
        <CompanyChapters companies={companies} />
      </div>
    </section>
  );
}

function Values() {
  const { t, ar } = useLang();
  return (
    <section id="values" className="bg-grid scroll-mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8 md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow">{ar ? "ما نؤمن به" : "What we believe in"}</p>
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
                <article className="group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/80 p-8 backdrop-blur">
                  <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(closest-side,#e0405a33,transparent)] transition-transform duration-700 group-hover:scale-150" />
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

function Role() {
  const { t, ar } = useLang();
  return (
    <div id="role" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-8 md:py-32">
      <Reveal className="text-center">
        <p className="eyebrow !text-black/50">{ar ? "ما تقدمه 646 لشركاتها" : "What 646 gives its companies"}</p>
        <SplitTitle lines={ar ? "دورنا" : ["Our", "role"]} letterClass="text-brand-grad" className={H2} />
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
          {ar
            ? "كل شركة في المجموعة تركّز على عملائها، و646 تقف خلفها بما تحتاجه لتنمو."
            : "Every company in the group focuses on its customers — 646 stands behind it with what it needs to grow."}
        </p>
      </Reveal>
      <div className="mt-16">
        <NumberedRows items={role.map((r) => ({ title: t(r.title), text: t(r.text) }))} />
      </div>
    </div>
  );
}

export default function Home() {
  const { ar } = useLang();
  useEffect(() => {
    document.title = ar ? "646 | الشركة الأم لعرض وطلب قطر وسيل ماكس" : "646 | Parent company of Ard w Talab Qatar & SaleMax";
  }, [ar]);
  return (
    <main>
      <Hero />
      <Ticker />
      <Section3D className="rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <About />
      </Section3D>
      <div className="bg-white">
        <Companies />
      </div>
      <Values />
      <Section3D className="rounded-t-[40px] bg-white text-ink md:rounded-t-[64px]">
        <Role />
      </Section3D>
      <div className="bg-white">
        <div className="rounded-t-[40px] bg-ink md:rounded-t-[64px]">
          <Footer />
        </div>
      </div>
    </main>
  );
}
