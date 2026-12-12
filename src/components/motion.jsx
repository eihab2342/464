import { Fragment } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
                <Fragment key={wi}>
                <span className="inline-block whitespace-nowrap" dir={rtl ? "rtl" : "ltr"}>
                  {(rtl ? [word] : [...word]).map((ch) => {
                    const n = i++;
                    return (
                      <motion.span
                        key={n}
                        className={`inline-block origin-bottom ${rtl ? "-mb-[0.3em] pb-[0.3em]" : ""} ${letterClass}`}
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
                </span>
                {wi < words.length - 1 && " "}
                </Fragment>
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
