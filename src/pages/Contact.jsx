import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone, FiSend, FiShield } from "react-icons/fi";
import { useLang } from "../lib/i18n";
import { Link } from "react-router-dom";
import { company, contactTopics, whatsappLink } from "../data/company";
import { companies } from "../data/companies";
import { CompanyBadge } from "../components/Project";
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
  const { t, ar, lang, pick, to } = useLang();
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", topic: "", details: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e?.target ? e.target.value : e }));

  useEffect(() => {
    document.title = ar ? "تواصل معنا | 646" : "Contact | 646";
  }, [ar]);

  const message = () =>
    [
      pick("Hello 646, I would like to get in touch.", "مرحبًا 646، أرغب في التواصل معكم."),
      "",
      `${pick("Name", "الاسم")}: ${form.name}`,
      form.company && `${pick("Company", "الشركة")}: ${form.company}`,
      `${pick("Phone", "الجوال")}: ${form.phone}`,
      form.email && `${pick("Email", "البريد")}: ${form.email}`,
      form.topic && `${pick("Topic", "الموضوع")}: ${form.topic}`,
      "",
      `${pick("Message", "الرسالة")}: ${form.details}`,
    ]
      .filter((x) => typeof x === "string")
      .join("\n");

  // TODO (backend phase): POST the form to the dashboard API instead of WhatsApp / email
  const submit = (e) => {
    e.preventDefault();
    window.open(whatsappLink(message()), "_blank", "noopener");
  };
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(form.topic || pick("Message to 646", "رسالة إلى 646"))}&body=${encodeURIComponent(message())}`;

  const Label = ({ children }) => <span className="mb-2 block text-sm text-mist">{children}</span>;

  return (
    <main className="pt-28 md:pt-36">
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <p className="eyebrow">{pick("Partnerships · Investment · Careers · Media", "شراكات · استثمار · توظيف · إعلام")}</p>
          <SplitTitle key={lang} as="h1" onMount lines={pick(["Get in", "touch"], ["تواصل", "معنا"])} letterClass="text-chrome-light" className="mt-6 text-[clamp(2rem,4.6vw,3.75rem)]" />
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
            </div>
            <fieldset>
              <legend className="mb-3 text-sm text-mist">{pick("What is it about?", "بخصوص ماذا؟")}</legend>
              <Choice options={contactTopics} value={form.topic} onChange={set("topic")} />
            </fieldset>
            <label className="block">
              <Label>{pick("Your message *", "رسالتك *")}</Label>
              <textarea
                required
                rows={5}
                value={form.details}
                onChange={set("details")}
                className={field}
                placeholder={pick("How can we help?", "كيف يمكننا مساعدتك؟")}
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
              {pick("Your details stay private and are only used to reply to you.", "بياناتك في أمان ولا تُستخدم إلا للرد عليك.")}
            </p>
          </form>

          <aside className="space-y-5">
            <div className="rounded-[32px] bg-[linear-gradient(160deg,#b3223b,#680313)] p-8 text-white">
              <p className="eyebrow !text-white/60">{pick("Fastest reply", "أسرع رد")}</p>
              <p className="mt-3 text-2xl font-semibold">{pick("Chat with us on WhatsApp", "تواصل معنا عبر واتساب")}</p>
              <a
                href={whatsappLink(pick("Hello 646, I would like to get in touch.", "مرحبًا 646، أرغب في التواصل معكم."))}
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
              <p className="font-semibold">{pick("Our companies", "شركاتنا")}</p>
              <ul className="mt-4 space-y-3">
                {companies.map((c) => (
                  <li key={c.slug}>
                    <Link to={to(`/companies/${c.slug}`)} className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-white/5">
                      <CompanyBadge company={c} className="h-11 w-11" />
                      <span>
                        <span className="block text-sm font-semibold text-white">{t(c.name)}</span>
                        <span className="block text-xs text-slate">{t(c.sector)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <Footer cta={false} />
    </main>
  );
}
