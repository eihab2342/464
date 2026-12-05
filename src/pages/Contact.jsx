import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiSend, FiShield } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { company, contactForm, whatsappLink } from "../data/company";
import { Reveal, SplitTitle } from "../components/motion";
import { Footer } from "../components/Layout";

const field =
  "w-full rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-3.5 text-white placeholder:text-slate outline-none transition-colors focus:border-accent focus:bg-white/[0.06]";

function Choice({ options, value, onChange, multi }) {
  const { t } = useLang();
  const toggle = (v) => {
    if (!multi) return onChange(value === v ? "" : v);
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const v = t(o);
        const on = multi ? value.includes(v) : value === v;
        return (
          <button
            key={v}
            type="button"
            onClick={() => toggle(v)}
            aria-pressed={on}
            className={`rounded-full border px-4 py-2.5 text-sm transition-colors ${on ? "border-accent bg-accent/15 text-white" : "border-white/15 text-mist hover:border-white/50"}`}
          >
            {v}
          </button>
        );
      })}
    </div>
  );
}

export default function Contact() {
  const { t, ar, lang, pick } = useLang();
  const [form, setForm] = useState({ name: "", company: "", country: "", phone: "", email: "", types: [], budget: "", details: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e?.target ? e.target.value : e }));

  useEffect(() => {
    document.title = ar ? "اطلب عرض سعر | 646 للحلول البرمجية" : "Request a quote | 646 For Software Solutions";
  }, [ar]);

  const message = () =>
    [
      pick("Hello 646, I would like a quote for a project.", "مرحبًا 646، أرغب في عرض سعر لمشروع."),
      "",
      `${pick("Name", "الاسم")}: ${form.name}`,
      form.company && `${pick("Company", "الشركة")}: ${form.company}`,
      form.country && `${pick("Country", "الدولة")}: ${form.country}`,
      `${pick("Phone", "الجوال")}: ${form.phone}`,
      form.email && `${pick("Email", "البريد")}: ${form.email}`,
      form.types.length > 0 && `${pick("Project type", "نوع المشروع")}: ${form.types.join("، ")}`,
      form.budget && `${pick("Budget", "الميزانية")}: ${form.budget}`,
      "",
      `${pick("Details", "التفاصيل")}: ${form.details}`,
    ]
      .filter((x) => typeof x === "string")
      .join("\n");

  // TODO (backend phase): POST the form to the dashboard API instead of WhatsApp / email
  const submit = (e) => {
    e.preventDefault();
    window.open(whatsappLink(message()), "_blank", "noopener");
  };
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(pick("Project quote request", "طلب عرض سعر لمشروع"))}&body=${encodeURIComponent(message())}`;

  const Label = ({ children }) => <span className="mb-2 block text-sm text-mist">{children}</span>;

  return (
    <main className="pt-28 md:pt-36">
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <p className="eyebrow">{pick("Free consultation · Fixed quote", "استشارة مجانية · عرض سعر واضح")}</p>
          <SplitTitle key={lang} as="h1" onMount lines={pick(["Start your", "project"], ["ابدأ", "مشروعك"])} letterClass="text-chrome-light" className="mt-6 text-[clamp(2.55rem,9.35vw,7.22rem)]" />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <form onSubmit={submit} className="space-y-8 rounded-[32px] border border-white/10 bg-ink-2 p-6 md:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <Label>{pick("Full name *", "الاسم الكامل *")}</Label>
                <input required value={form.name} onChange={set("name")} className={field} autoComplete="name" />
              </label>
              <label className="block">
                <Label>{pick("Company", "الشركة")}</Label>
                <input value={form.company} onChange={set("company")} className={field} autoComplete="organization" />
              </label>
              <label className="block">
                <Label>{pick("Phone / WhatsApp *", "الجوال / واتساب *")}</Label>
                <input required type="tel" dir="ltr" value={form.phone} onChange={set("phone")} className={`${field} rtl:text-right`} autoComplete="tel" placeholder="+974" />
              </label>
              <label className="block">
                <Label>{pick("Email", "البريد الإلكتروني")}</Label>
                <input type="email" dir="ltr" value={form.email} onChange={set("email")} className={`${field} rtl:text-right`} autoComplete="email" />
              </label>
              <label className="block sm:col-span-2">
                <Label>{pick("Country", "الدولة")}</Label>
                <select value={form.country} onChange={set("country")} className={`${field} appearance-none`}>
                  <option value="" className="bg-ink">
                    {pick("Select a country", "اختر الدولة")}
                  </option>
                  {contactForm.countries.map((c) => (
                    <option key={c.en} value={t(c)} className="bg-ink">
                      {t(c)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <fieldset>
              <legend className="mb-3 text-sm text-mist">{pick("What do you need?", "ماذا تحتاج؟")}</legend>
              <Choice options={contactForm.types} value={form.types} onChange={set("types")} multi />
            </fieldset>
            <fieldset>
              <legend className="mb-3 text-sm text-mist">{pick("Estimated budget", "الميزانية التقريبية")}</legend>
              <Choice options={contactForm.budgets} value={form.budget} onChange={set("budget")} />
            </fieldset>
            <label className="block">
              <Label>{pick("Tell us about your project *", "أخبرنا عن مشروعك *")}</Label>
              <textarea
                required
                rows={5}
                value={form.details}
                onChange={set("details")}
                className={field}
                placeholder={pick("The idea, who it is for and the main features…", "الفكرة والفئة المستهدفة وأهم المزايا…")}
              />
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn-glow flex-1 !py-4">
                <FaWhatsapp className="h-4 w-4" /> {pick("Send on WhatsApp", "أرسل عبر واتساب")}
              </button>
              <a href={mailto} className="btn-ghost flex-1 !py-4">
                <FiSend className="h-4 w-4 rtl:-scale-x-100" /> {pick("Send by email", "أرسل بالبريد")}
              </a>
            </div>
            <p className="flex items-center gap-2 text-xs text-slate">
              <FiShield className="h-4 w-4 shrink-0 text-accent" />
              {pick("Your idea stays confidential. We sign an NDA before discussing details.", "فكرتك في أمان. نوقّع اتفاقية سرية قبل مناقشة التفاصيل.")}
            </p>
          </form>

          <aside className="space-y-5">
            <div className="rounded-[32px] bg-[linear-gradient(160deg,#b3223b,#680313)] p-8 text-white">
              <p className="eyebrow !text-white/60">{pick("Fastest reply", "أسرع رد")}</p>
              <p className="mt-3 text-2xl font-semibold">{pick("Chat with us on WhatsApp", "تواصل معنا عبر واتساب")}</p>
              <a
                href={whatsappLink(pick("Hello 646, I would like to discuss a project.", "مرحبًا 646، أرغب في مناقشة مشروع."))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-medium text-white"
              >
                <FaWhatsapp className="h-5 w-5 text-[#25d366]" />
                <span dir="ltr">{company.phone}</span>
              </a>
            </div>
            <ul className="divide-y divide-white/10 rounded-[32px] border border-white/10 px-8">
              {[
                [FiPhone, company.phone, `tel:${company.phoneHref}`, pick("Phone", "هاتف")],
                [FiMail, company.email, `mailto:${company.email}`],
                [FiMapPin, t(company.city), company.mapUrl, pick("Headquarters", "المقر الرئيسي")],
              ].map(([I, label, href, note]) => (
                <li key={href}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-5 text-mist hover:text-white"
                  >
                    <I className="h-4 w-4 shrink-0" />
                    <span className="break-all" dir={label.startsWith("+") ? "ltr" : undefined}>
                      {label}
                    </span>
                    {note && <span className="ms-auto text-xs text-slate">{note}</span>}
                  </a>
                </li>
              ))}
            </ul>
            <div className="rounded-[32px] border border-white/10 p-8">
              <p className="font-semibold">{pick("What happens next?", "ماذا يحدث بعد ذلك؟")}</p>
              <ol className="mt-4 space-y-3 text-sm text-mist">
                {[
                  pick("We reply to schedule a free discovery call.", "نرد عليك لتحديد موعد جلسة استكشاف مجانية."),
                  pick("We study your idea and suggest the best solution.", "ندرس فكرتك ونقترح أفضل حل."),
                  pick("You receive a clear scope, timeline and quote.", "تستلم نطاق عمل وجدولًا زمنيًا وعرض سعر واضحًا."),
                ].map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/30 text-xs text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
      <Footer cta={false} />
    </main>
  );
}
