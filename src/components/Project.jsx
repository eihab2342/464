import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGlobe } from "react-icons/fi";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { useLang } from "../lib/i18n";
import { Tilt } from "./motion";
import { Browser, Phone, screensOf } from "./Mocks";

/* Company logo on a white tile */
export function CompanyBadge({ company, className = "h-14 w-14", full = false }) {
  const src = full ? company.logo : company.mark ?? company.logo;
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_10px_30px_-12px_#000] ${className}`}>
      <img src={src} alt={typeof company.name === "object" ? company.name.en : company.name} className="max-h-full max-w-full object-contain" loading="lazy" />
    </span>
  );
}

/* Domain shown in the browser frame */
export const hostOf = (p) => (p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : `${p.slug}.com`);

/* Project cover: real image if set, otherwise a composed mock */
export function ProjectCover({ project, className = "" }) {
  const screens = screensOf(project);
  if (project.cover) {
    return <img src={project.cover} alt="" loading="lazy" draggable="false" className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 80% 10%, ${project.color}aa, #0d0709 70%)` }}
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      {project.mock === "web" ? (
        <div className="absolute inset-x-[9%] top-[14%]" style={{ transform: "perspective(900px) rotateX(10deg)", transformOrigin: "top" }}>
          <Browser screen={screens[0]} url={hostOf(project)} />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-start justify-center gap-[4%] pt-[9%]" dir="ltr">
          <Phone screen={screens[1]} className="mt-[8%] w-[26%] -rotate-6 opacity-90" />
          <Phone screen={screens[0]} className="z-10 w-[29%]" />
          <Phone screen={screens[3] ?? screens[2]} className="mt-[8%] w-[26%] rotate-6 opacity-90" />
        </div>
      )}
    </div>
  );
}

export function PlatformIcons({ project, className = "" }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      {project.mock === "web" && <FiGlobe className="h-3.5 w-3.5" title="Web" />}
      {(project.googlePlay || project.mock === "app") && <FaGooglePlay className="h-3.5 w-3.5" title="Google Play" />}
      {(project.appStore || project.mock === "app") && <FaApple className="h-4 w-4" title="App Store" />}
    </span>
  );
}

/* Card used on the home page and the work page */
export function ProjectCard({ project, large = false }) {
  const { t, to, ar } = useLang();
  return (
    <Tilt max={8} className="h-full rounded-[28px]">
      <Link
        to={to(`/work/${project.slug}`)}
        className="group block h-full overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 transition-colors hover:border-white/30"
      >
        <div className={`${large ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden bg-black`}>
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
            <ProjectCover project={project} />
          </div>
        </div>
        <div className="flex items-end justify-between gap-4 p-6 md:p-8">
          <div>
            {project.logo && <CompanyBadge company={project} className="mb-5 h-12 w-12" />}
            <p className="eyebrow mb-2 !tracking-[0.2em]">{t(project.sector)}</p>
            <h3 className={`${large ? "text-xl md:text-3xl" : "text-lg"} font-semibold uppercase leading-tight`}>{t(project.name)}</h3>
            {large && <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist md:text-base">{t(project.tagline)}</p>}
            <PlatformIcons project={project} className="mt-3 text-mist" />
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 transition-all group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-ink rtl:group-hover:-rotate-45">
            <FiArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </span>
        </div>
      </Link>
    </Tilt>
  );
}

/* Spinning 3D ring of project panels */
export function RingCarousel({ projects }) {
  const { to } = useLang();
  const [w, setW] = useState(240);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const set = () => setW(mq.matches ? 260 : 160);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // with few projects, fill the ring by repeating their screens
  const panels = [];
  const per = Math.max(1, Math.ceil(8 / projects.length));
  for (let i = 0; i < per; i++) projects.forEach((p) => panels.push({ p, i }));
  const n = panels.length;
  const h = Math.round(w / 1.6);
  const radius = Math.round(w / 2 / Math.tan(Math.PI / n)) + 16;

  return (
    <div dir="ltr" className="ring-3d relative mx-auto overflow-hidden py-10" style={{ height: h * 2.6, perspective: 2600 }}>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_center_bottom,#e0405a40,transparent_70%)]" />
      <div className="absolute left-1/2 top-[38%]" style={{ transformStyle: "preserve-3d", transform: "rotateX(-6deg)" }}>
        <div className="ring-3d-spin" style={{ transformStyle: "preserve-3d" }}>
          {panels.map(({ p, i }, k) => (
            <Link
              key={k}
              to={to(`/work/${p.slug}`)}
              aria-label={p.slug}
              className="absolute overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl transition-[filter] hover:brightness-125"
              style={{
                width: w,
                height: h,
                left: -w / 2,
                top: -h / 2,
                transform: `rotateY(${(360 / n) * k}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <RingPanel project={p} variant={i} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function RingPanel({ project, variant }) {
  const screens = screensOf(project);
  if (variant === 0) return <ProjectCover project={project} />;
  const s = screens[variant % screens.length];
  return (
    <div className="relative h-full w-full" style={{ background: `radial-gradient(120% 90% at 20% 0%, ${project.color}99, #0d0709 70%)` }}>
      {project.mock === "web" ? (
        <div className="absolute inset-x-[7%] top-[10%]">
          <Browser screen={s} url={hostOf(project)} />
        </div>
      ) : (
        <div className="absolute inset-0 flex justify-center gap-[6%] pt-[8%]">
          <Phone screen={s} className="w-[30%]" />
          <Phone screen={screens[(variant + 1) % screens.length]} className="mt-[6%] w-[30%]" />
        </div>
      )}
    </div>
  );
}

/* Store / website buttons */
export function ProjectLinks({ project }) {
  const { ar } = useLang();
  const links = [
    project.url && { href: project.url, icon: FiGlobe, top: ar ? "زيارة" : "Visit", bottom: ar ? "الموقع" : "Website" },
    project.googlePlay && { href: project.googlePlay, icon: FaGooglePlay, top: "Get it on", bottom: "Google Play" },
    project.appStore && { href: project.appStore, icon: FaApple, top: "Download on the", bottom: "App Store" },
  ].filter(Boolean);
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {links.map(({ href, icon: I, top, bottom }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-black px-5 py-2.5 transition-colors hover:border-white"
        >
          <I className="h-6 w-6" />
          <span className="text-start leading-tight">
            <span className="block text-[0.6rem] uppercase tracking-wider text-mist">{top}</span>
            <span className="block font-semibold">{bottom}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

/* Big interactive showcase on the project page */
export function Showcase({ project, compact = false }) {
  const screens = screensOf(project);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      dir="ltr"
      className={`relative flex items-center justify-center overflow-hidden ${compact ? "h-[380px] sm:h-[460px] md:h-[540px]" : "h-[440px] sm:h-[560px] md:h-[640px]"}`}
      style={{ perspective: 1600 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${project.color}88, transparent)` }}
      />
      {project.mock === "web" ? (
        <motion.div className="relative w-[86%] max-w-[900px]" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
          <div style={{ transform: "translateZ(-80px) translate(-14%, -16%) scale(0.8)" }} className="absolute inset-0 opacity-50">
            <Browser screen={screens[2] ?? screens[0]} url={hostOf(project)} />
          </div>
          <div style={{ transform: "translateZ(-40px) translate(14%, -9%) scale(0.88)" }} className="absolute inset-0 opacity-70">
            <Browser screen={screens[1] ?? screens[0]} url={hostOf(project)} />
          </div>
          <div style={{ transform: "translateZ(40px)" }} className="relative">
            <Browser screen={screens[0]} url={hostOf(project)} />
          </div>
        </motion.div>
      ) : (
        <motion.div className={`relative aspect-[720/1528] ${compact ? "h-[58%]" : "h-[66%]"}`} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
          <div className={`orbit-spin absolute inset-0 ${compact ? "[--r:140px] sm:[--r:170px] md:[--r:200px]" : "[--r:175px] sm:[--r:220px] md:[--r:265px]"}`} style={{ transformStyle: "preserve-3d" }}>
            {screens.slice(0, 4).map((s, i, arr) => (
              <div
                key={i}
                className="absolute inset-0"
                style={{ transform: `rotateY(${(360 / arr.length) * i}deg) translateZ(var(--r))`, transformStyle: "preserve-3d" }}
              >
                <Phone screen={s} className="h-full w-full [backface-visibility:hidden]" />
                <div
                  className="absolute inset-0 grid place-items-center rounded-[2.4rem] [backface-visibility:hidden]"
                  style={{ transform: "rotateY(180deg)", background: `linear-gradient(150deg, #2a1a1e, #120a0c 60%, ${project.color}66)` }}
                >
                  <img src="/logo-646.png" alt="" className="h-16 w-16 rounded-full bg-white p-0.5 opacity-80" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
