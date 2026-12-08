import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGlobe } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { CompanyBadge, Showcase } from "./Project";

const ease = [0.22, 1, 0.36, 1];

/* ── Hero: company logos orbiting the 646 emblem ─────────────── */
export function HeroOrbit({ companies }) {
  return (
    <div className="pointer-events-none absolute inset-[2%] z-10" aria-hidden="true">
      <div className="orbit-2d absolute inset-0">
        {companies.map((c, i) => {
          const a = (360 / companies.length) * i + 35;
          return (
            <div key={c.slug} className="absolute inset-0" style={{ transform: `rotate(${a}deg)` }}>
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <div style={{ transform: `rotate(${-a}deg)` }}>
                  <div className="orbit-2d-counter">
                    <CompanyBadge company={c} className="h-14 w-14 ring-4 ring-[#e0405a40] md:h-16 md:w-16" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Group structure: 646 → companies ─────────────────────────── */
export function GroupTree({ companies, dark = false }) {
  const { t, to, ar } = useLang();
  const n = companies.length;
  const xs = companies.map((_, i) => ((i + 0.5) / n) * 100);
  const line = dark ? "#ffffff33" : "#0d070926";
  const draw = {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 1.2, ease },
  };

  return (
    <div className="relative mx-auto max-w-4xl">
      {/* top node */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 mx-auto flex w-fit flex-col items-center"
      >
        <img src="/logo-646.png" alt="646" className="h-24 w-24 rounded-full bg-white p-1 shadow-[0_0_0_8px_#68031314,0_20px_50px_-15px_#680313aa] md:h-28 md:w-28" />
        <p className={`mt-3 text-sm font-semibold ${dark ? "text-white" : "text-ink"}`}>{ar ? "646 · الشركة الأم" : "646 · Parent company"}</p>
      </motion.div>

      {/* connectors */}
      <svg className="pointer-events-none absolute inset-x-0 top-[120px] h-[90px] w-full md:top-[136px]" viewBox="0 0 100 90" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M50 0 V45" stroke={line} strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" {...draw} />
        <motion.path d={`M${xs[0]} 45 H${xs[n - 1]}`} stroke={line} strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" {...draw} transition={{ ...draw.transition, delay: 0.5 }} />
        {xs.map((x) => (
          <motion.path key={x} d={`M${x} 45 V90`} stroke="#e0405a" strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" {...draw} transition={{ ...draw.transition, delay: 0.9 }} />
        ))}
      </svg>

      {/* company nodes */}
      <div className="relative mt-[100px] grid gap-4 md:mt-[100px]" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {companies.map((c, i) => (
          <motion.div
            key={c.slug}
            initial={{ opacity: 0, y: 30, rotateX: -40 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 1 + i * 0.15, ease }}
            style={{ transformPerspective: 1000 }}
          >
            <Link
              to={to(`/companies/${c.slug}`)}
              className={`group flex h-full flex-col items-center rounded-[24px] border p-5 text-center transition-colors md:p-7 ${
                dark ? "border-white/10 bg-ink-2 hover:border-white/40" : "border-black/10 bg-white hover:border-brand/40"
              }`}
            >
              <CompanyBadge company={c} full className="h-14 w-32 !rounded-xl md:h-16 md:w-40" />
              <p className={`mt-4 text-base font-semibold md:text-lg ${dark ? "text-white" : "text-ink"}`}>{t(c.name)}</p>
              <p className={`mt-1 text-xs md:text-sm ${dark ? "text-mist" : "text-black/55"}`}>{t(c.sector)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent">
                {ar ? "صفحة الشركة" : "Company page"} <FiArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── Big company panels that stack on scroll ─────────────────── */
function Chapter({ company, index, total, progress }) {
  const { t, to, ar } = useLang();
  const last = index === total - 1;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, last ? 1 : 1 - (total - index) * 0.05]);
  const dim = useTransform(progress, [start + 1 / total, 1], [0, last ? 0 : 0.45]);

  return (
    <div className="sticky" style={{ top: `${88 + index * 28}px` }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="relative overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 shadow-[0_-30px_60px_-30px_#000] md:rounded-[44px]"
      >
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(900px 600px at 85% 10%, ${company.color}55, transparent 65%)` }} />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative grid items-center gap-4 lg:grid-cols-[1fr_1.15fr]">
          <div className="p-7 md:p-12">
            <div className="flex items-center gap-4">
              <span className="display text-extrude-dark text-4xl text-white/90" dir="ltr">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-white/15" />
              <CompanyBadge company={company} className="h-12 w-12" />
            </div>
            <p className="eyebrow mt-8">{t(company.sector)}</p>
            <h3 className="mt-3 text-3xl font-bold uppercase md:text-5xl">{t(company.name)}</h3>
            <p className="mt-4 text-lg font-light text-steel">{t(company.tagline)}</p>
            <p className="mt-5 text-sm leading-relaxed text-mist md:text-base">{t(company.about)}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {company.highlights.map((h) => (
                <span key={h.en} className="chip">
                  {t(h)}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={to(`/companies/${company.slug}`)} className="btn-glow">
                {ar ? "تعرّف على الشركة" : "Discover the company"} <FiArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
              {company.url && (
                <a href={company.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <FiGlobe className="h-4 w-4" /> {ar ? "الموقع" : "Website"}
                </a>
              )}
            </div>
          </div>
          <div className="lg:-me-6">
            <Showcase project={company} compact />
          </div>
        </div>
        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

export function CompanyChapters({ companies }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative space-y-[30vh] pb-10">
      {companies.map((c, i) => (
        <Chapter key={c.slug} company={c} index={i} total={companies.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

/* ── Endless gallery strip (brand visuals) ───────────────────── */
export function GalleryStrip({ images, duration = 50 }) {
  if (!images?.length) return null;
  const list = [...images, ...images];
  return (
    <div className="overflow-hidden py-2" dir="ltr">
      <div className="marquee gap-5" style={{ "--duration": `${duration}s` }}>
        {list.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            draggable="false"
            className="h-44 w-auto shrink-0 rounded-2xl border border-white/10 object-cover md:h-60"
          />
        ))}
      </div>
    </div>
  );
}
