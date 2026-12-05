import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
  useInView,
  animate,
} from "framer-motion";
import { isArabic } from "../lib/i18n";

const ease = [0.22, 1, 0.36, 1];

/* Big display title – letters flip up in 3D one after another.
   Arabic words animate as whole words so the letters stay joined. */
export function SplitTitle({ lines, as = "h2", className = "", letterClass = "", onMount = false, delay = 0 }) {
  const Tag = motion[as];
  const list = Array.isArray(lines) ? lines : [lines];
  let i = 0;
  const trigger = onMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-60px" } };

  return (
    <Tag
      className={`display ${className}`}
      initial="hidden"
      {...trigger}
      style={{ perspective: 900 }}
      aria-label={list.join(" ")}
    >
      {list.map((line, li) => {
        const words = line.split(" ");
        return (
          <span key={li} className="block" aria-hidden="true">
            {words.map((word, wi) => {
              const rtl = isArabic.test(word);
              return (
                <span key={wi} className="inline-block whitespace-nowrap" dir={rtl ? "rtl" : "ltr"}>
                  {(rtl ? [word] : [...word]).map((ch) => {
                    const n = i++;
                    return (
                      <motion.span
                        key={n}
                        className={`inline-block origin-bottom ${letterClass}`}
                        style={{ transformStyle: "preserve-3d" }}
                        variants={{
                          hidden: { opacity: 0, rotateX: -95, y: "0.4em" },
                          show: {
                            opacity: 1,
                            rotateX: 0,
                            y: 0,
                            transition: { duration: 0.8, delay: delay + n * (rtl ? 0.12 : 0.035), ease },
                          },
                        }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                  {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

/* Fade + slide up when scrolled into view */
export function Reveal({ children, delay = 0, y = 40, className, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/* 3D tilt that follows the mouse, with a soft glare */
export function Tilt({ children, max = 10, glare = true, className = "", style }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18 };
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), spring);
  const gx = useTransform(x, (v) => `${v * 100}%`);
  const gy = useTransform(y, (v) => `${v * 100}%`);
  const bg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, #ffffff2e, transparent 55%)`;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div className={`group/tilt ${className}`} style={{ perspective: 1000, ...style }} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div className="relative h-full rounded-[inherit]" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {children}
        {glare && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: bg }}
          />
        )}
      </motion.div>
    </div>
  );
}

/* A section that tilts back from the bottom as it scrolls into view */
export function Section3D({ children, className = "", as = "section", ...rest }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      className={className}
      style={{ rotateX, scale, transformPerspective: 1400, transformOrigin: "top center" }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const faces = ["front", "back", "right", "left", "top", "bottom"];
function Cube({ size }) {
  return (
    <div className="cube-3d" style={{ "--s": `${size}px`, width: size, height: size }}>
      {faces.map((f) => (
        <span key={f} className={`cube-face cube-${f}`} />
      ))}
    </div>
  );
}
export function Rings({ size, className = "" }) {
  return (
    <div className={`rings-3d ${className}`} style={size ? { width: size, height: size } : undefined}>
      <span />
      <span />
      <span />
    </div>
  );
}

/* Floating cubes and rings behind the hero, with parallax */
export function Floaters() {
  const { scrollY } = useScroll();
  const up = useTransform(scrollY, [0, 800], [0, -160]);
  const down = useTransform(scrollY, [0, 800], [0, 120]);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div className="absolute left-[6%] top-[30%] hidden sm:block" style={{ y: up }}>
        <Cube size={90} />
      </motion.div>
      <motion.div className="absolute right-[7%] top-[22%]" style={{ y: down }}>
        <Rings size={130} />
      </motion.div>
      <motion.div className="absolute right-[18%] top-[62%] hidden md:block" style={{ y: up }}>
        <Cube size={54} />
      </motion.div>
      <motion.div className="absolute left-[16%] top-[64%] hidden md:block" style={{ y: down }}>
        <Rings size={70} />
      </motion.div>
    </div>
  );
}

function Counter({ value, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.8, ease, onUpdate: setV });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{v.toFixed(decimals)}</span>;
}

/* Row of animated number tiles */
export function Stats({ items }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
      {items.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, rotateX: -70, y: 40 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: i * 0.1, ease }}
          style={{ transformPerspective: 1000, transformOrigin: "top" }}
        >
          <Tilt max={12} className="h-full rounded-[28px]">
            <div className="h-full rounded-[28px] border border-white/10 bg-ink-2 p-6 text-start md:p-8">
              <p dir="ltr" className="display text-extrude-dark text-[clamp(2.38rem,5.1vw,3.82rem)] text-white rtl:text-right">
                <Counter value={s.value} decimals={s.decimals} />
                {s.suffix}
              </p>
              <p className="eyebrow mt-4 !tracking-[0.18em]">{s.label}</p>
            </div>
          </Tilt>
        </motion.div>
      ))}
    </div>
  );
}

/* Numbered rows (Why us / Features) */
export function NumberedRows({ items, light = true }) {
  return (
    <div className={`border-t ${light ? "border-black/10" : "border-white/10"}`}>
      {items.map((it, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, rotateX: -75 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease }}
          style={{ transformPerspective: 1000, transformOrigin: "top" }}
          className={`grid grid-cols-[auto_1fr] items-center gap-6 border-b py-8 md:gap-12 ${light ? "border-black/10" : "border-white/10"}`}
        >
          <span className="display text-extrude text-[clamp(2.38rem,5.95vw,4.25rem)]" dir="ltr">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-lg font-semibold uppercase md:text-2xl">{it.title}</h3>
            <p className={`mt-2 max-w-2xl text-sm leading-relaxed md:text-base ${light ? "text-black/60" : "text-mist"}`}>{it.text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
