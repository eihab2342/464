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
          <p className="eyebrow">{ar ? "أعمال نملكها وندير تشغيلها" : "Businesses we own and run"}</p>
          <SplitTitle key={lang} as="h1" onMount lines={ar ? ["أعمالنا"] : ["Our", "work"]} letterClass="text-chrome-light" className="mt-6 text-[clamp(2rem,4.6vw,3.75rem)]" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            {ar
              ? "عرض وطلب قطر وسيل ماكس من أعمال 646 للحلول البرمجية. لكلٍّ منهما هويته وفريقه وجمهوره، وتقف 646 خلفهما بالإدارة والتقنية والتشغيل."
              : "Ard w Talab Qatar and SaleMax are businesses of 646 For Software Solutions. Each has its own identity, team and audience — and 646 stands behind both with management, technology and operations."}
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
