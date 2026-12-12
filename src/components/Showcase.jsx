import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { FiMonitor, FiMousePointer, FiSmartphone, FiX } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { BrowserFrame, PhoneFrame } from "./Devices";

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

/* The real website, drawn at desktop size and scaled to fit the frame.
   It drifts down the page by itself until the visitor takes over. */
const W = 1280;
const H = 800;
const TALL = 2400;

function LiveSite({ url, title, using, pan, moving, onReady }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const drift = pan && !using;
  return (
    <div ref={ref} inert={!using} className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        <motion.div
          animate={{ y: drift && moving && ready ? [0, H - TALL] : 0 }}
          transition={drift && moving && ready ? { duration: 28, delay: 2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" } : { duration: 0.6 }}
        >
          <iframe
            src={url}
            title={title}
            // no top navigation: the embedded site can't move the visitor off this page
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => {
              setReady(true);
              onReady();
            }}
            className="block border-0 bg-white"
            style={{ width: W, height: drift ? TALL : H }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/* A project on its devices: the website in a browser, the app on phones */
export function Showcase({ project }) {
  const { t, pick } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: "400px 0px" });
  const visible = useInView(ref);
  // any of these can differ by language, so the preview matches the page
  const local = (device) => device && { ...device, live: t(device.live), screens: t(device.screens) ?? [] };
  const url = t(project.links?.website);
  let web = local(project.web);
  if (!web?.screens.length && !(web?.live && url)) web = null;
  let phone = local(project.phone);
  if (!phone?.screens.length) phone = null;
  const live = Boolean(web?.live && url);

  const [tab, setTab] = useState(web ? "web" : "phone");
  const [ready, setReady] = useState(false);
  const [wantsUse, setUsing] = useState(false);
  const using = wantsUse && live && tab === "web";
  const [i, setI] = useState(0);
  const at = (list, k = 0) => list[(i + k) % list.length];

  useEffect(() => {
    if (reduce || !visible) return;
    const id = setInterval(() => setI((v) => v + 1), 3600);
    return () => clearInterval(id);
  }, [reduce, visible]);
  useEffect(() => {
    if (!visible) setUsing(false);
  }, [visible]);

  // the devices tilt with the mouse, and lie flat while the site is in use
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 120, damping: 20 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), spring);
  const flat = () => {
    mx.set(0);
    my.set(0);
  };
  const onMove = (e) => {
    if (reduce || using || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const float = (delay) =>
    reduce || using || !visible
      ? { animate: { y: 0 } }
      : { animate: { y: [0, -9, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay } };

  if (!web && !phone) return null;

  const stage = (name) => ({
    inert: tab !== name,
    initial: false,
    animate: tab === name ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.82, rotateY: name === "web" ? -35 : 35 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    className: `col-start-1 row-start-1 ${tab === name ? "" : "pointer-events-none"}`,
  });
  const tabs = [web && ["web", FiMonitor, pick("Website", "الموقع")], phone && ["phone", FiSmartphone, t(phone.label)]].filter(Boolean);

  return (
    <div ref={ref}>
      <div dir="ltr" style={{ perspective: 1600 }} onPointerMove={onMove} onPointerLeave={flat}>
        <motion.div className="grid items-center" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
          {web && (
            <motion.div {...stage("web")}>
              <div className="relative pb-[9%] pe-[5%]">
                <motion.div {...float(0)}>
                  <BrowserFrame
                    url={url && new URL(url).host}
                    badge={
                      live &&
                      ready && (
                        <>
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#35d07f]" />
                          {pick("Live", "مباشر")}
                        </>
                      )
                    }
                  >
                    <div className="relative aspect-[16/10]">
                      {web.screens.length > 0 && <Screen src={at(web.screens)} />}
                      {live && near && (
                        <LiveSite url={url} title={t(project.name)} using={using} pan={Boolean(web.pan) && !reduce} moving={visible && tab === "web"} onReady={() => setReady(true)} />
                      )}
                    </div>
                  </BrowserFrame>
                </motion.div>
                {phone && (
                  <motion.div {...float(1.2)} className={`absolute bottom-0 end-0 w-[21%] transition-opacity duration-500 ${using ? "pointer-events-none opacity-0" : ""}`}>
                    <PhoneShot src={at(phone.screens)} />
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
          {phone && (
            <motion.div {...stage("phone")}>
              <div className="relative mx-auto flex aspect-[4/5] max-h-[600px] w-full items-center justify-center sm:aspect-[16/12]">
                {phone.screens.length > 1 && (
                  <motion.div {...float(0.8)} className="absolute left-1/2 h-[76%]" style={{ x: "-140%", rotateY: 18, scale: 0.94 }}>
                    <PhoneShot src={at(phone.screens, 1)} />
                  </motion.div>
                )}
                {phone.screens.length > 2 && (
                  <motion.div {...float(1.6)} className="absolute left-1/2 h-[76%]" style={{ x: "40%", rotateY: -18, scale: 0.94 }}>
                    <PhoneShot src={at(phone.screens, 2)} />
                  </motion.div>
                )}
                <motion.div {...float(0)} className="relative h-[96%]">
                  <PhoneShot src={at(phone.screens)} />
                </motion.div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {tabs.length > 1 && (
          <div className="flex rounded-full border border-white/15 bg-black/40 p-1">
            {tabs.map(([name, Icon, label]) => (
              <button
                key={name}
                onClick={() => {
                  setTab(name);
                  setUsing(false);
                }}
                aria-pressed={tab === name}
                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${tab === name ? "text-white" : "text-mist hover:text-white"}`}
              >
                {tab === name && <motion.span layoutId={`tab-${project.slug}`} className="absolute inset-0 rounded-full bg-brand" />}
                <Icon className="relative h-4 w-4" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        )}
        {/* too small to use on a phone, where the website button does the job */}
        {live && ready && tab === "web" && (
          <button
            onClick={() => {
              flat();
              setUsing(!using);
            }}
            className="hidden items-center gap-2 rounded-full border border-white/30 px-4 py-3 text-sm font-medium transition-colors hover:border-white md:flex"
          >
            {using ? <FiX className="h-4 w-4" /> : <FiMousePointer className="h-4 w-4" />}
            {using ? pick("Stop browsing", "إيقاف التصفح") : pick("Browse it here", "تصفّح الموقع هنا")}
          </button>
        )}
      </div>
    </div>
  );
}
