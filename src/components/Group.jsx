import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGlobe } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { CompanyBadge, Showcase } from "./Project";

const ease = [0.22, 1, 0.36, 1];

/* ── Hero: product logos orbiting the 646 emblem ─────────────── */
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

/* ── Big work panels that stack on scroll ─────────────────── */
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
              <Link to={to(`/work/${company.slug}`)} className="btn-glow">
                {ar ? "اكتشف المشروع" : "Explore the project"} <FiArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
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

export function WorkChapters({ companies }) {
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
