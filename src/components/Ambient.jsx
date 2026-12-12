import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/* ── Fixed background for the whole site ────────────────────────
   Soft maroon glows, drifting outline shapes and rising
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
    <motion.div className="absolute hidden will-change-transform md:block" style={{ left: x, top: y, y: ty, rotate }}>
      <div className="ambient-bob" style={{ animationDelay: `${-s / 10}s` }}>
        <Shape k={k} s={s} />
      </div>
    </motion.div>
  );
}

const particles = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 41) % 100}%`,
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
        className="ambient-blob absolute will-change-transform -start-[15%] top-[-10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,#8a153866,transparent)]"
      />
      <motion.div
        style={{ y: glowB }}
        className="ambient-blob-2 absolute will-change-transform -end-[20%] top-[35%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(closest-side,#e0405a2e,transparent)]"
      />
      {!reduce && (
        <>
          {shapes.map((sh, i) => (
            <FloatingShape key={i} {...sh} scrollY={scrollY} />
          ))}
          <motion.div style={{ y: dust }} className="absolute inset-x-0 top-0 hidden h-[200vh] md:block">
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
