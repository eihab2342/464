import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LangProvider } from "./lib/i18n";
import { Header, ScrollManager, WhatsAppFab } from "./components/Layout";
import Home from "./pages/Home";
import Companies from "./pages/Companies";
import CompanyPage from "./pages/CompanyPage";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Arabic routes at "/", English routes under "/en"
const pages = [
  ["", <Home />],
  ["companies", <Companies />],
  ["companies/:slug", <CompanyPage />],
  ["contact", <Contact />],
];

// old portfolio links (/work, /work/sell-max …) → companies
function LegacyWork() {
  const { pathname } = useLocation();
  const en = pathname.startsWith("/en");
  const slug = pathname.split("/work/")[1];
  const fixed = slug === "sell-max" ? "salemax" : slug;
  return <Navigate replace to={`${en ? "/en" : ""}/companies${fixed ? `/${fixed}` : ""}`} />;
}

export default function App() {
  return (
    <LangProvider>
      <ScrollManager />
      <Header />
      <Routes>
        {pages.map(([path, el]) => (
          <Route key={path} path={`/${path}`} element={el} />
        ))}
        {pages.map(([path, el]) => (
          <Route key={`en-${path}`} path={`/en${path ? `/${path}` : ""}`} element={el} />
        ))}
        {["/work", "/work/:slug", "/en/work", "/en/work/:slug"].map((p) => (
          <Route key={p} path={p} element={<LegacyWork />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <WhatsAppFab />
    </LangProvider>
  );
}
