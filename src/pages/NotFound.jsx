import { Link } from "react-router-dom";
import { useLang } from "../lib/i18n";

export default function NotFound() {
  const { to, pick } = useLang();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="display text-chrome text-[clamp(5.1rem,21.25vw,13.6rem)]">404</h1>
      <p className="mt-4 text-mist">{pick("This page doesn't exist.", "هذه الصفحة غير موجودة.")}</p>
      <Link to={to("/")} className="btn-glow mt-10">
        {pick("Back home", "العودة للرئيسية")}
      </Link>
    </main>
  );
}
