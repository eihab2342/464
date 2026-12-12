import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { FiGlobe } from "react-icons/fi";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { useLang } from "../lib/i18n";
import { BrowserFrame, PhoneFrame } from "./Devices";
import { Reveal, SplitTitle } from "./motion";

/* Project logo on a white tile */
export function ProjectIcon({ project, wide = false, className = "" }) {
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ${className}`}>
      <img src={wide ? project.logo : project.icon || project.logo} alt="" className="max-h-full max-w-full object-contain" />
    </span>
  );
}

/* App Store, Google Play and website. A link left empty is not shown. */
function ProjectLinks({ links = {} }) {
  const { pick } = useLang();
  const list = [
    [links.appStore, FaApple, pick("Download on the", "حمّل من"), "App Store"],
    [links.googlePlay, FaGooglePlay, pick("Get it on", "حمّل من"), "Google Play"],
    [links.website, FiGlobe, pick("Visit the", "زيارة"), pick("Website", "الموقع")],
  ].filter(([href]) => href);
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {list.map(([href, Icon, top, bottom]) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-[150px] items-center gap-3 rounded-2xl border border-white/25 bg-black px-5 py-3 transition-[border-color,translate] hover:-translate-y-0.5 hover:border-white"
        >
          <Icon className="h-6 w-6 shrink-0" />
          <span className="text-start leading-tight">
            <span className="block text-xs text-mist">{top}</span>
            <span className="block font-semibold">{bottom}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

/* Screens that fade from one to the next */
function Screen({ src }) {
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={src}
        src={src}
        alt=""
        draggable="false"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </AnimatePresence>
  );
}

const PhoneShot = ({ src }) => (
  <PhoneFrame className="h-full">
    <Screen src={src} />
  </PhoneFrame>
);

/* The product on real devices: three phones, or a browser with a phone */
function Showcase({ project }) {
  const reduce = useReducedMotion();
  const { screens = [], phoneScreens = [] } = project;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => v + 1), 3600);
    return () => clearInterval(id);
  }, [reduce]);
  const at = (list, k = 0) => list[(i + k) % list.length];

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 120, damping: 20 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), spring);
  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const float = (delay) => (reduce ? {} : { animate: { y: [0, -10, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay } });

  if (!screens.length) return null;
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      style={{ perspective: 1600 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {project.view === "browser" ? (
          <div className="relative pb-[12%] pe-[6%]">
            <motion.div {...float(0)}>
              <BrowserFrame url={project.links?.website?.replace(/^https?:\/\/|\/$/g, "")}>
                <div className="relative aspect-[16/10]">
                  <Screen src={at(screens)} />
                </div>
              </BrowserFrame>
            </motion.div>
            {phoneScreens.length > 0 && (
              <motion.div {...float(1.2)} className="absolute bottom-0 end-0 w-[23%]" style={{ z: 60 }}>
                <PhoneShot src={at(phoneScreens)} />
              </motion.div>
            )}
          </div>
        ) : (
          <div className="relative flex h-[420px] items-center justify-center sm:h-[540px] lg:h-[600px]">
            {screens.length > 1 && (
              <motion.div {...float(0.8)} className="absolute left-1/2 h-[76%]" style={{ x: "-138%", z: -120, rotateY: 20 }}>
                <PhoneShot src={at(screens, 1)} />
              </motion.div>
            )}
            {screens.length > 2 && (
              <motion.div {...float(1.6)} className="absolute left-1/2 h-[76%]" style={{ x: "38%", z: -120, rotateY: -20 }}>
                <PhoneShot src={at(screens, 2)} />
              </motion.div>
            )}
            <motion.div {...float(0)} className="relative h-[94%]" style={{ z: 40 }}>
              <PhoneShot src={at(screens)} />
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

/* One project's profile: who it is, its links, its screens, its features */
export function ProjectSection({ project: p, flip }) {
  const { t, lang } = useLang();
  return (
    <section id={p.slug} className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-16 sm:px-8 md:pb-24">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 md:rounded-[44px]">
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(900px 600px at ${flip ? "85%" : "15%"} 20%, ${p.color}66, transparent 70%)` }} />
        <div className="relative p-6 sm:p-10 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <Reveal className={flip ? "lg:order-2" : ""}>
              <ProjectIcon project={p} wide className="h-20 w-44 !rounded-2xl !p-3" />
              <SplitTitle key={lang} lines={t(p.name)} letterClass="text-chrome-light" className="mt-7 normal-case text-[clamp(1.9rem,3.8vw,3rem)]" />
              <p className="mt-3 text-lg text-steel md:text-xl">{t(p.tagline)}</p>
              <p className="mt-5 max-w-xl leading-relaxed text-mist">{t(p.about)}</p>
              <ProjectLinks links={p.links} />
            </Reveal>
            <Reveal delay={0.1}>
              <Showcase project={p} />
            </Reveal>
          </div>
          {p.features?.length > 0 && (
            <Reveal className="mt-12 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
              {p.features.map((f, k) => (
                <div key={k}>
                  <h3 className="text-lg font-semibold">{t(f.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{t(f.text)}</p>
                </div>
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
