import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { company } from "../data/company";
import { useLang } from "../lib/i18n";
import { Rings } from "./motion";

/* Logo lockup: round 646 badge + wordmark */
export function Logo({ size = "md" }) {
  const { t } = useLang();
  const big = size === "lg";
  return (
    <span className="inline-flex items-center gap-3" dir="ltr">
      <img
        src={company.logo}
        alt="646"
        className={`${big ? "h-12 w-12" : "h-10 w-10"} shrink-0 rounded-full bg-white object-contain p-0.5 shadow-[0_0_0_1px_#ffffff22,0_6px_20px_-6px_#e0405a88]`}
        width="40"
        height="40"
      />
      <span className="leading-none">
        <span className={`block font-[Kanit] font-black tracking-tight text-white ${big ? "text-3xl" : "text-2xl"}`}>646</span>
        <span className="mt-0.5 block text-[0.55rem] font-medium uppercase tracking-[0.22em] text-steel">
          {t({ en: "Software Solutions", ar: "Software Solutions" })}
        </span>
      </span>
    </span>
  );
}

/* Gear outline path centred at (cx, cy) */
function gearPath(cx, cy, teeth, rRoot, rTip, rHole) {
  const step = (Math.PI * 2) / teeth;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const w = step * 0.22;
    pts.push([a - step / 2 + w, rRoot], [a - w * 1.2, rTip], [a + w * 1.2, rTip], [a + step / 2 - w, rRoot]);
  }
  const d = pts
    .map(([a, r], i) => `${i ? "L" : "M"}${(cx + Math.cos(a) * r).toFixed(2)} ${(cy + Math.sin(a) * r).toFixed(2)}`)
    .join(" ");
  const hole = rHole
    ? ` M${cx + rHole} ${cy} A${rHole} ${rHole} 0 1 0 ${cx - rHole} ${cy} A${rHole} ${rHole} 0 1 0 ${cx + rHole} ${cy} Z`
    : "";
  return `${d} Z${hole}`;
}

const outerGear = gearPath(50, 50, 22, 43.5, 48, 39.5);
const smallGear = gearPath(30, 33, 8, 7, 9.2, 3.2);
const midGear = gearPath(46, 27, 10, 9.5, 12, 4.6);

/* The 646 emblem as flat SVG. `fill` can be a colour or a gradient url */
function EmblemSVG({ fill, id, spin = false }) {
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {id && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#ffd5dc" />
            <stop offset="0.3" stopColor="#ff6f86" />
            <stop offset="0.52" stopColor="#a01c34" />
            <stop offset="0.6" stopColor="#c2253f" />
            <stop offset="0.82" stopColor="#ff94a5" />
            <stop offset="1" stopColor="#8a1538" />
          </linearGradient>
        </defs>
      )}
      <path d={outerGear} fill={fill} fillRule="evenodd" />
      <g className={spin ? "gear-spin" : ""}>
        <path d={midGear} fill={fill} fillRule="evenodd" />
      </g>
      <g className={spin ? "gear-spin-rev" : ""}>
        <path d={smallGear} fill={fill} fillRule="evenodd" />
      </g>
      {/* CPU chip */}
      <g fill={fill}>
        <rect x="58" y="24" width="14" height="11" rx="1.5" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={`t${i}`} x={59.5 + i * 3.3} y="20.5" width="1.2" height="3" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`b${i}`} x={59.5 + i * 3.3} y="35.5" width="1.2" height="3" />
        ))}
        <rect x="72.5" y="26.5" width="4" height="1.2" />
        <rect x="72.5" y="30.5" width="5" height="1.2" />
      </g>
      <text
        x="50"
        y="71"
        textAnchor="middle"
        fontFamily="Kanit, sans-serif"
        fontWeight="900"
        fontSize="30"
        letterSpacing="-1"
        fill={fill}
      >
        646
      </text>
      <text x="50" y="81" textAnchor="middle" fontFamily="Kanit, sans-serif" fontWeight="600" fontSize="4.2" letterSpacing="0.6" fill={fill}>
        FOR SOFTWARE SOLUTIONS
      </text>
    </svg>
  );
}

const LAYERS = 16;

/* Big extruded 3D 646 emblem for the hero — follows the mouse */
export function Emblem({ className = "" }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-28, 28]), { stiffness: 80, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-1, 1], [18, -18]), { stiffness: 80, damping: 18 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <div
      className={`relative grid place-items-center ${className}`}
      style={{ perspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,#e0405a55,transparent)] blur-2xl" />
      <div className="pointer-events-none absolute inset-[2%] opacity-60">
        <Rings className="h-full w-full" />
      </div>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="absolute inset-[14%]">
        <div className="emblem-swing absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
          {Array.from({ length: LAYERS }, (_, i) => {
            const front = i === LAYERS - 1;
            const shade = Math.round(30 + (i / LAYERS) * 60);
            return (
              <div
                key={i}
                className="absolute inset-0"
                style={{
                  transform: `translateZ(${(i - LAYERS) * 1.6}px)`,
                  filter: front ? "drop-shadow(0 0 18px #e0405a77)" : undefined,
                }}
              >
                <EmblemSVG fill={front ? "url(#emblem-front)" : `rgb(${shade + 40}, ${Math.round(shade / 6)}, ${Math.round(shade / 4)})`} id={front ? "emblem-front" : undefined} spin={false} />
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
