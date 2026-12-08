import { useEffect } from "react";
import { useLang } from "../lib/i18n";
import { companies } from "../data/companies";
import { Reveal, SplitTitle } from "../components/motion";
import { ProjectCard } from "../components/Project";
import { WorkChapters } from "../components/Group";
import { Footer } from "../components/Layout";

export default function Work() {
  const { ar, lang } = useLang();

  useEffect(() => {
    document.title = ar ? "أعمالنا | 646" : "Our work | 646";
  }, [ar]);

  return (
    <main className="pt-28 md:pt-36">
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <p className="eyebrow">{ar ? "منتجات صنعناها ونشغّلها" : "Products we build and run"}</p>
          <SplitTitle key={lang} as="h1" onMount lines={ar ? ["أعمالنا"] : ["Our", "work"]} letterClass="text-chrome-light" className="mt-6 text-[clamp(2rem,4.6vw,3.75rem)]" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            {ar
              ? "منصات رقمية صمّمناها وطوّرناها، ونشغّلها ونطوّرها كل يوم — لكلٍّ منها هويتها وجمهورها، ويجمعها معيار واحد في الجودة."
              : "Digital platforms we designed and built, and keep running and improving every day — each with its own identity and audience, sharing one standard of quality."}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {companies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <ProjectCard project={c} large />
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <WorkChapters companies={companies} />
        </div>
      </section>
      <Footer />
    </main>
  );
}
