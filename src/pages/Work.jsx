import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../lib/i18n";
import { projects } from "../data/projects";
import { Reveal, SplitTitle } from "../components/motion";
import { ProjectCard } from "../components/Project";
import { Footer } from "../components/Layout";

const filters = [
  { key: "all", label: { en: "All", ar: "الكل" }, match: () => true },
  { key: "web", label: { en: "Web platforms", ar: "منصات ويب" }, match: (p) => p.mock === "web" },
  { key: "app", label: { en: "Mobile apps", ar: "تطبيقات جوال" }, match: (p) => p.mock === "app" },
];

export default function Work() {
  const { t, ar, lang } = useLang();
  const [f, setF] = useState("all");
  const list = projects.filter(filters.find((x) => x.key === f).match);

  useEffect(() => {
    document.title = ar ? "أعمالنا | 646 للحلول البرمجية" : "Our work | 646 For Software Solutions";
  }, [ar]);

  return (
    <main className="pt-28 md:pt-36">
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <p className="eyebrow">{ar ? `${projects.length} مشاريع · منصات وتطبيقات` : `${projects.length} projects · platforms & apps`}</p>
          <SplitTitle key={lang} as="h1" onMount lines={ar ? ["أعمالنا"] : ["Our", "work"]} letterClass="text-chrome-light" className="mt-6 text-[clamp(2.55rem,9.35vw,7.22rem)]" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            {ar
              ? "منتجات رقمية نبنيها ونشغّلها — من منصات الويب إلى تطبيقات الجوال ولوحات التحكم."
              : "Digital products we build and run — from web platforms to mobile apps and dashboards."}
          </p>
        </Reveal>
        <div className="mt-12 flex flex-wrap gap-2">
          {filters.map((x) => (
            <button
              key={x.key}
              onClick={() => setF(x.key)}
              aria-pressed={f === x.key}
              className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                f === x.key ? "border-accent bg-accent/15 text-white" : "border-white/15 text-mist hover:border-white/50"
              }`}
            >
              {t(x.label)}
            </button>
          ))}
        </div>
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectCard project={p} large />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <Footer />
    </main>
  );
}
