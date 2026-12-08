import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LangProvider } from "./lib/i18n";
import { Header, ScrollManager, WhatsAppFab } from "./components/Layout";
import { Ambient, ScrollProgress } from "./components/Ambient";
import Home from "./pages/Home";
import Work from "./pages/Work";
import CompanyPage from "./pages/CompanyPage";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Arabic routes at "/", English routes under "/en"
const pages = [
  ["", <Home />],
  ["work", <Work />],
  ["work/:slug", <CompanyPage />],
  ["contact", <Contact />],
];

// old links (/companies, /companies/salemax …) → /work
function Legacy() {
  const { pathname } = useLocation();
  const en = pathname.startsWith("/en");
  const slug = pathname.split("/companies/")[1];
  return <Navigate replace to={`${en ? "/en" : ""}/work${slug ? `/${slug}` : ""}`} />;
}

export default function App() {
  return (
    <LangProvider>
      <Ambient />
      <ScrollProgress />
      <ScrollManager />
      <Header />
      <Routes>
        {pages.map(([path, el]) => (
          <Route key={path} path={`/${path}`} element={el} />
        ))}
        {pages.map(([path, el]) => (
          <Route key={`en-${path}`} path={`/en${path ? `/${path}` : ""}`} element={el} />
        ))}
        {["/companies", "/companies/:slug", "/en/companies", "/en/companies/:slug"].map((p) => (
          <Route key={p} path={p} element={<Legacy />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <WhatsAppFab />
    </LangProvider>
  );
}
