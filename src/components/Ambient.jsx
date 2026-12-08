import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useLang } from "../lib/i18n";

/* ── Fixed background for the whole site ────────────────────────
   Soft maroon glows, slow rays, drifting outline shapes and rising
   particles. Everything shifts gently with scroll, and a light
   follows the mouse. Sits behind all content (-z-10). */
const shapes = [
  { k: "ring", x: "8%", y: "18%", s: 120, speed: -0.25, spin: 120 },
  { k: "plus", x: "88%", y: "14%", s: 34, speed: 0.35, spin: 270 },
  { k: "square", x: "80%", y: "62%", s: 70, speed: -0.45, spin: -200 },
  { k: "dots", x: "14%", y: "72%", s: 110, speed: 0.2, spin: 90 },
  { k: "plus", x: "46%", y: "88%", s: 26, speed: -0.6, spin: -320 },
  { k: "ring", x: "62%", y: "34%", s: 60, speed: 0.5, spin: 160 },
  { k: "tri", x: "30%", y: "40%", s: 44, speed: -0.35, spin: 240 },
];

function Shape({ k, s }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" };
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" className="text-[#e0405a]/40">
      {k === "ring" && (
        <>
          <circle cx="50" cy="50" r="46" {...stroke} />
          <circle cx="50" cy="50" r="30" {...stroke} strokeDasharray="4 6" />
        </>
      )}
      {k === "plus" && <path d="M50 8 V92 M8 50 H92" {...stroke} strokeWidth="2" />}
      {k === "square" && <rect x="10" y="10" width="80" height="80" rx="14" {...stroke} />}
      {k === "tri" && <path d="M50 10 L92 86 H8 Z" {...stroke} />}
      {k === "dots" &&
        Array.from({ length: 25 }, (_, i) => (
          <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="2.2" fill="currentColor" />
        ))}
    </svg>
  );
}

function FloatingShape({ k, x, y, s, speed, spin, scrollY }) {
  const ty = useTransform(scrollY, (v) => v * speed * 0.35);
  const rotate = useTransform(scrollY, (v) => (v / 3000) * spin);
  return (
    <motion.div className="absolute" style={{ left: x, top: y, y: ty, rotate }}>
      <div className="ambient-bob" style={{ animationDelay: `${-s / 10}s` }}>
        <Shape k={k} s={s} />
      </div>
    </motion.div>
  );
}

const particles = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 2 + (i % 3),
  dur: 14 + ((i * 7) % 16),
  delay: -((i * 3.3) % 24),
  op: 0.25 + ((i * 13) % 50) / 100,
}));

export function Ambient() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const glowA = useTransform(scrollYProgress, [0, 1], ["0vh", "-55vh"]);
  const glowB = useTransform(scrollYProgress, [0, 1], ["0vh", "45vh"]);
  const rays = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const dust = useTransform(scrollY, (v) => -v * 0.08);

  // light that follows the mouse
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e) => {
      mx.set(e.clientX - 300);
      my.set(e.clientY - 300);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, mx, my]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: glowA }}
        className="ambient-blob absolute -start-[15%] top-[-10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,#8a153866,transparent)]"
      />
      <motion.div
        style={{ y: glowB }}
        className="ambient-blob-2 absolute -end-[20%] top-[35%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(closest-side,#e0405a2e,transparent)]"
      />
      <div className="absolute left-1/2 top-1/2 h-[160vmax] w-[160vmax] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          style={{ rotate: rays }}
          className="ambient-rays h-full w-full rounded-full opacity-[0.06] [background:repeating-conic-gradient(from_0deg,#e0405a_0deg_2deg,transparent_2deg_18deg)] [mask-image:radial-gradient(closest-side,#000,transparent)]"
        />
      </div>
      {!reduce && (
        <>
          {shapes.map((sh, i) => (
            <FloatingShape key={i} {...sh} scrollY={scrollY} />
          ))}
          <motion.div style={{ y: dust }} className="absolute inset-x-0 top-0 h-[200vh]">
            {particles.map((p, i) => (
              <span
                key={i}
                className="ambient-dust absolute bottom-0 rounded-full bg-[#f0a0ae]"
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  opacity: p.op,
                  animationDuration: `${p.dur}s`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </motion.div>
          <motion.div
            style={{ x: sx, y: sy }}
            className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,#e0405a22,transparent)]"
          />
        </>
      )}
      <div className="noise absolute inset-0 opacity-[0.05]" />
    </div>
  );
}

/* ── Thin bar on top that fills as you scroll ──────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#680313,#e0405a,#ff8aa0)] shadow-[0_0_12px_#e0405a] rtl:origin-right"
    />
  );
}

/* ── Paragraph whose words light up one by one while scrolling ───
   Wrap words in *stars* to colour them. */
function Word({ children, progress, range, hot }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [10, 0]);
  const blur = useTransform(progress, range, ["blur(4px)", "blur(0px)"]);
  return (
    <motion.span style={{ opacity, y, filter: blur }} className={`me-[0.28em] inline-block ${hot ? "text-brand-grad-light" : ""}`}>
      {children}
    </motion.span>
  );
}

export function ScrollWords({ text, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text.replaceAll("*", "")}>
      {words.map((w, i) => {
        const start = i / words.length;
        const hot = w.includes("*");
        return (
          <Word key={i} progress={scrollYProgress} range={[start, start + 1.5 / words.length]} hot={hot}>
            {w.replaceAll("*", "")}
          </Word>
        );
      })}
    </p>
  );
}

/* ── Marquee whose speed and direction follow the scroll ───────── */
const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function VelocityMarquee({ children, base = 2.5, className = "" }) {
  const reduce = useReducedMotion();
  const { ar } = useLang();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    baseX.set(baseX.get() + (ar ? -move : move));
  });

  return (
    <div className={`overflow-hidden ${className}`} dir="ltr">
      <motion.div className="flex w-max flex-nowrap" style={{ x, skewX }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Outline shapes drifting inside a light section ───────────── */
export function Drift({ className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], [120, -220]);
  const b = useTransform(scrollYProgress, [0, 1], [-80, 200]);
  const r = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const r2 = useTransform(scrollYProgress, [0, 1], [40, -180]);
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden text-brand/15 ${className}`}>
      <motion.div className="absolute end-[6%] top-[10%]" style={{ y: a, rotate: r }}>
        <svg width="150" height="150" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="50" cy="50" r="46" />
          <circle cx="50" cy="50" r="30" strokeDasharray="4 6" />
        </svg>
      </motion.div>
      <motion.div className="absolute start-[4%] top-[45%]" style={{ y: b, rotate: r2 }}>
        <svg width="90" height="90" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="10" y="10" width="80" height="80" rx="16" />
        </svg>
      </motion.div>
      <motion.div className="absolute end-[30%] bottom-[8%]" style={{ y: b, rotate: r }}>
        <svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="5">
          <path d="M50 8 V92 M8 50 H92" />
        </svg>
      </motion.div>
      <motion.div className="absolute start-[22%] top-[6%] text-brand/20" style={{ y: a }}>
        <svg width="110" height="110" viewBox="0 0 100 100" fill="currentColor">
          {Array.from({ length: 25 }, (_, i) => (
            <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="2.4" />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
