import { FiGlobe } from "react-icons/fi";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { useLang } from "../lib/i18n";
import { Reveal, SplitTitle } from "./motion";
import { Showcase } from "./Showcase";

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
  const { t, pick } = useLang();
  const list = [
    [links.appStore, FaApple, pick("Download on the", "حمّل من"), "App Store"],
    [links.googlePlay, FaGooglePlay, pick("Get it on", "حمّل من"), "Google Play"],
    [links.website, FiGlobe, pick("Visit the", "زيارة"), pick("Website", "الموقع")],
  ]
    .map(([href, ...rest]) => [t(href), ...rest])
    .filter(([href]) => href);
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

/* One project's profile: who it is, its links, its screens, its features */
export function ProjectSection({ project: p, flip }) {
  const { t, lang } = useLang();
  return (
    <section id={p.slug} className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-16 sm:px-8 md:pb-24">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-ink-2 md:rounded-[44px]">
        <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(900px 600px at ${flip ? "85%" : "15%"} 20%, ${p.color}66, transparent 70%)` }} />
        <div className="relative p-6 sm:p-10 lg:p-14">
          <div className={`grid items-center gap-12 ${flip ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1fr_1.35fr]"}`}>
            <Reveal className={flip ? "lg:order-2" : ""}>
              <ProjectIcon project={p} wide className="h-20 w-44 !rounded-2xl !p-3" />
              <SplitTitle key={lang} lines={t(p.name)} letterClass="text-chrome-light" className="mt-7 normal-case text-[clamp(1.9rem,3.8vw,3rem)]" />
              <p className="mt-3 text-lg text-steel md:text-xl">{t(p.tagline)}</p>
              <p className="mt-5 max-w-xl leading-relaxed text-mist">{t(p.about)}</p>
              <ProjectLinks links={p.links} />
            </Reveal>
            <Reveal delay={0.1} className="min-w-0">
              <Showcase key={lang} project={p} />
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
