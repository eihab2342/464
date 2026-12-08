import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { companies } from "../data/companies";
import { BrowserFrame, PhoneFrame } from "./Mocks";
import { hostOf } from "./Project";

/* ── A tilted 3D wall of real product screens ──────────────────
   Columns of website and phone screenshots slide in opposite
   directions as you scroll, while the wall slowly straightens
   up. Pass `only` (a project) to show a single product.        */

const interleave = (lists) => {
  const out = [];
  const max = Math.max(...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
};

function buildColumns(projects, count) {
  const web = interleave(projects.map((p) => (p.web ?? []).map((src) => ({ src, p, kind: "web" }))));
  const phone = interleave(
    projects.map((p) => [...(p.mobile ?? []), ...(p.screens ?? []).filter(() => p.mock === "app")].map((src) => ({ src, p, kind: "phone" }))),
  );
  // columns alternate: web, phones, web, phones…
  const cols = Array.from({ length: count }, (_, i) => ({ kind: i % 2 ? "phone" : "web", items: [] }));
  const webCols = cols.filter((c) => c.kind === "web");
  const phoneCols = cols.filter((c) => c.kind === "phone");
  web.forEach((it, i) => webCols[i % webCols.length].items.push(it));
  phone.forEach((it, i) => phoneCols[i % phoneCols.length]?.items.push(it));
  // rotate each column so neighbours don't start on the same screen, then repeat to fill height
  return cols.map((c, i) => {
    const r = c.items.length ? i % c.items.length : 0;
    const rot = [...c.items.slice(r), ...c.items.slice(0, r)];
    const need = c.kind === "web" ? 8 : 7;
    const items = [];
    while (rot.length && items.length < need) items.push(...rot);
    return { ...c, items: items.slice(0, Math.max(need, rot.length)) };
  });
}

function Tile({ it, to }) {
  return (
    <Link to={to(`/work/${it.p.slug}`)} tabIndex={-1} className="group block">
      {it.kind === "web" ? (
        <BrowserFrame url={hostOf(it.p)} className="transition-transform duration-500 group-hover:-translate-y-2">
          <img src={it.src} alt="" loading="lazy" draggable="false" className="block aspect-[16/10] w-full object-cover object-top" />
        </BrowserFrame>
      ) : (
        <PhoneFrame className="mx-auto w-full transition-transform duration-500 group-hover:-translate-y-2">
          <img src={it.src} alt="" loading="lazy" draggable="false" className="h-full w-full object-cover object-top" />
        </PhoneFrame>
      )}
    </Link>
  );
}

function Column({ col, i, progress, to }) {
  const up = i % 2 === 0;
  const y = useTransform(progress, [0, 1], up ? ["14%", "-14%"] : ["-14%", "14%"]);
  return (
    <motion.div style={{ y }} className={`flex shrink-0 flex-col gap-6 will-change-transform md:gap-8 ${col.kind === "web" ? "w-[46vw] md:w-[27vw]" : "w-[24vw] md:w-[13vw]"}`}>
      {col.items.map((it, k) => (
        <Tile key={k} it={it} to={to} />
      ))}
    </motion.div>
  );
}

export function ProductWall({ only, eyebrow, title, text }) {
  const { to, pick, t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const projects = only ? [only] : companies;
  const cols = buildColumns(projects, 5);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const rotateX = useTransform(p, [0, 0.5, 1], reduce ? [0, 0, 0] : [30, 16, 8]);
  const rotateZ = useTransform(p, [0, 1], reduce ? [0, 0] : [-14, -6]);
  const scale = useTransform(p, [0, 0.5, 1], [1.25, 1.12, 1.05]);
  const titleY = useTransform(p, [0.2, 0.5, 0.8], [60, 0, -60]);
  const titleO = useTransform(p, [0.18, 0.35, 0.7, 0.85], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* the wall */}
        <div className="absolute inset-0 flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)] [perspective:1400px]">
          <motion.div
            dir="ltr"
            style={{ rotateX, rotateZ, scale, transformStyle: "preserve-3d" }}
            className="flex items-center gap-6 md:gap-8"
          >
            {cols.map((col, i) => (
              <Column key={i} col={col} i={i} progress={p} to={to} />
            ))}
          </motion.div>
        </div>

        {/* shading so the title reads */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_50%,#0d0709f2_0%,#0d0709b3_45%,transparent_80%)]" />

        {/* title */}
        <motion.div style={{ y: titleY, opacity: titleO }} className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-2xl text-center">
            <p className="eyebrow justify-center">{eyebrow ?? pick("Live, not mock-ups", "شغّال فعلًا، مش تصميمات")}</p>
            <h2 className="mt-4 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.15] text-white">
              {title ?? pick("Inside our products", "من داخل منتجاتنا")}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base font-light text-mist md:text-lg">
              {text ??
                pick(
                  "Real screens from the websites and apps we built and run — every page here is live.",
                  "شاشات حقيقية من المواقع والتطبيقات اللي صمّمناها وبنشغّلها — كل صفحة هنا شغّالة على الإنترنت.",
                )}
            </p>
            <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
              {projects.map((c) =>
                c.url ? (
                  <a key={c.slug} href={c.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !bg-black/40">
                    {t(c.name)} <FiArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
