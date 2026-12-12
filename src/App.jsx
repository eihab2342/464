import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LangProvider, useLang } from "./lib/i18n";
import { SiteProvider, useSite } from "./lib/site";
import { Footer, Header, ScrollManager } from "./components/Layout";
import { Ambient, ScrollProgress } from "./components/Ambient";
import { Hero } from "./components/Hero";
import { ProjectSection } from "./components/Project";

/* One page: a simple hero, then one section per project */
function Page() {
  const { company, projects } = useSite();
  const { t } = useLang();
  const title = [t(company.name), projects.map((p) => t(p.name)).join(" · ")].join(" | ");
  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <main>
      <Hero />
      {projects.map((p, i) => (
        <ProjectSection key={p.slug} project={p} flip={i % 2 === 1} />
      ))}
    </main>
  );
}

/* Old links (/work/salemax, /contact …) lead to the matching section */
function Legacy() {
  const { projects } = useSite();
  const { pathname } = useLocation();
  const home = pathname.startsWith("/en/") ? "/en" : "/";
  const p = projects.find((x) => pathname.split("/").includes(x.slug));
  return <Navigate replace to={p ? `${home}#${p.slug}` : home} />;
}

export default function App() {
  return (
    <LangProvider>
      <Ambient />
      <SiteProvider>
        <ScrollProgress />
        <ScrollManager />
        <Header />
        <Routes>
          <Route path="/" element={<Page />} />
          <Route path="/en" element={<Page />} />
          <Route path="*" element={<Legacy />} />
        </Routes>
        <Footer />
      </SiteProvider>
    </LangProvider>
  );
}
