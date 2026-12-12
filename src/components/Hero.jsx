import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { useSite } from "../lib/site";
import { Emblem } from "./Brand";
import { Floaters, SplitTitle } from "./motion";
import { ProjectIcon } from "./Project";

const ease = [0.22, 1, 0.36, 1];

/* Emblem, name, one line, and a shortcut to each project */
export function Hero() {
  const { hero, projects } = useSite();
  const { t, to, lang } = useLang();
  return (
    <section className="bg-grid relative flex min-h-svh items-center overflow-hidden pb-14 pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_50%_30%,#e0405a26,transparent_70%),linear-gradient(to_bottom,transparent_70%,#0d0709)]" />
      <Floaters />
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
          className="aspect-square w-[min(62vw,38svh,340px)]"
        >
          <Emblem className="h-full w-full" />
        </motion.div>
        <SplitTitle key={lang} as="h1" onMount lines={t(hero.title)} letterClass="text-chrome-light" className="mt-4 text-[clamp(2rem,4.6vw,3.75rem)]" />
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-5 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
          {t(hero.text)}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          {projects.map((p) => (
            <Link
              key={p.slug}
              to={to(`/#${p.slug}`)}
              className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-ink-2 p-3 pe-5 text-start transition-colors hover:border-white/50"
            >
              <ProjectIcon project={p} className="h-12 w-12" />
              <span className="flex-1 font-semibold">{t(p.name)}</span>
              <FiArrowDown className="h-4 w-4 text-mist transition-transform group-hover:translate-y-1" />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
