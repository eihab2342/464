import { useEffect } from "react";
import { useLang } from "../lib/i18n";
import { companies } from "../data/companies";
import { Reveal, SplitTitle } from "../components/motion";
import { ProjectCard } from "../components/Project";
import { GroupTree } from "../components/Group";
import { Footer } from "../components/Layout";

export default function Companies() {
  const { ar, lang } = useLang();

  useEffect(() => {
    document.title = ar ? "شركاتنا | 646" : "Our companies | 646";
  }, [ar]);

  return (
    <main className="pt-28 md:pt-36">
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <p className="eyebrow">{ar ? `${companies.length} شركات تحت مظلة 646` : `${companies.length} companies under the 646 umbrella`}</p>
          <SplitTitle key={lang} as="h1" onMount lines={ar ? ["شركاتنا"] : ["Our", "companies"]} letterClass="text-chrome-light" className="mt-6 text-[clamp(2rem,4.6vw,3.75rem)]" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            {ar
              ? "لكل شركة في مجموعة 646 هويتها وعملاؤها وفريقها — ويجمعها معيار واحد في الجودة والتقنية."
              : "Every company in the 646 group has its own identity, customers and team — united by one standard of quality and technology."}
          </p>
        </Reveal>

        <div className="mt-16 rounded-[32px] border border-white/10 bg-ink-2/60 px-4 py-14 md:rounded-[44px] md:px-10">
          <GroupTree companies={companies} dark />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {companies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <ProjectCard project={c} large />
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
