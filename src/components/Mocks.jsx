import { useEffect, useRef, useState } from "react";

/* ───────────────────────────────────────────────────────────
   Built-in mock screens, used while a project has no real
   screenshots. Each mock is drawn at a fixed base size and
   scaled down to fit its box, so it looks the same everywhere.
   ─────────────────────────────────────────────────────────── */

export function Scaled({ width, height, children, className = "" }) {
  const ref = useRef(null);
  const [k, setK] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio: `${width}/${height}` }}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width, height, transform: `scale(${k})`, visibility: k ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

/* ── phone frame: an iPhone Pro look ────────────────────────
   Titanium edge, thin black bezel, Dynamic Island, side buttons
   and a soft glass reflection. Screen ratio ≈ 1179×2556.      */
export function PhoneFrame({ children, className = "", style }) {
  return (
    <div className={`relative aspect-[716/1466] ${className}`} style={style}>
      <span className="phone-btn left-[-1%] top-[17%] h-[4%]" />
      <span className="phone-btn left-[-1%] top-[24.5%] h-[7.5%]" />
      <span className="phone-btn left-[-1%] top-[34%] h-[7.5%]" />
      <span className="phone-btn right-[-1%] top-[27%] h-[11%]" />
      <div className="phone-body absolute inset-0 p-[1.5%]" style={{ borderRadius: "15.5% / 7.6%" }}>
        <div className="h-full w-full bg-black p-[3%]" style={{ borderRadius: "14.5% / 7%" }}>
          <div className="relative h-full w-full overflow-hidden bg-white" style={{ borderRadius: "12.2% / 5.7%" }}>
            {children}
            <span className="absolute left-1/2 top-[1.7%] z-10 h-[3.4%] w-[31%] -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_#ffffff0d]">
              <span className="absolute right-[14%] top-1/2 h-[42%] aspect-square -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#3a4a6b,#0b0d14_60%)]" />
            </span>
            <span className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(118deg,#ffffff26_0%,#ffffff08_22%,transparent_38%,transparent_75%,#ffffff0d_100%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── browser frame ───────────────────────────────────────── */
export function BrowserFrame({ children, url = "sellmax.app", className = "" }) {
  return (
    <div className={`overflow-hidden rounded-[18px] border border-white/15 bg-[#1b1416] shadow-[0_40px_80px_-30px_#000] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5" dir="ltr">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto w-1/2 truncate rounded-full bg-white/10 px-3 py-1 text-center text-[10px] text-white/60">{url}</span>
      </div>
      <div className="bg-white">{children}</div>
    </div>
  );
}

/* ═════════════════ Sell Max (web) mocks — base 1280×800 ═════════════════ */
const W = 1280;
const H = 800;
const sm = { brand: "#a01c34", dark: "#2a0a10", soft: "#fbeef0" };

function Bar({ w, c = "#e9dfe1", h = 10, r = 6 }) {
  return <span className="block" style={{ width: w, height: h, background: c, borderRadius: r }} />;
}

function Product({ hue, name, price }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
      <div className="h-40" style={{ background: `linear-gradient(140deg, hsl(${hue} 60% 88%), hsl(${hue} 55% 72%))` }}>
        <div className="flex h-full items-center justify-center">
          <span className="h-20 w-20 rounded-full bg-white/60" />
        </div>
      </div>
      <div className="p-4">
        <p className="text-lg font-semibold text-[#1d1214]">{name}</p>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-lg font-bold" style={{ color: sm.brand }}>
            {price} ر.ق
          </p>
          <span className="rounded-full px-3 py-1 text-sm text-white" style={{ background: sm.brand }}>
            أضف
          </span>
        </div>
      </div>
    </div>
  );
}

function SMStore() {
  return (
    <div dir="rtl" className="h-full w-full bg-[#fffafa] font-[Alexandria] text-[#1d1214]" style={{ width: W, height: H }}>
      <header className="flex items-center justify-between px-12 py-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl text-xl font-black text-white" style={{ background: sm.brand }}>
            ن
          </span>
          <span className="text-2xl font-bold">متجر نور</span>
        </div>
        <nav className="flex gap-8 text-lg text-black/60">
          <span>الرئيسية</span>
          <span>المنتجات</span>
          <span>العروض</span>
          <span>تواصل معنا</span>
        </nav>
        <span className="rounded-full border border-black/10 px-5 py-2 text-lg">السلة (2)</span>
      </header>
      <section className="mx-12 grid grid-cols-[1.2fr_1fr] items-center gap-10 rounded-[32px] px-12 py-12" style={{ background: sm.soft }}>
        <div>
          <span className="rounded-full bg-white px-4 py-1.5 text-base" style={{ color: sm.brand }}>
            تشكيلة الشتاء الجديدة
          </span>
          <h3 className="mt-5 text-6xl font-black leading-tight">أناقة تليق بك</h3>
          <p className="mt-4 text-xl text-black/55">خصم حتى 40% على المجموعة الجديدة — لفترة محدودة.</p>
          <div className="mt-8 flex gap-3">
            <span className="rounded-full px-8 py-3.5 text-lg text-white" style={{ background: sm.brand }}>
              تسوق الآن
            </span>
            <span className="rounded-full border border-black/15 px-8 py-3.5 text-lg">العروض</span>
          </div>
        </div>
        <div className="relative h-72">
          <div className="absolute inset-0 rounded-[28px] bg-[linear-gradient(140deg,#f6c9d1,#c2253f)]" />
          <div className="absolute -bottom-6 left-8 rounded-2xl bg-white px-5 py-4 shadow-xl">
            <p className="text-sm text-black/50">طلبات اليوم</p>
            <p className="text-2xl font-bold">+128</p>
          </div>
        </div>
      </section>
      <section className="mx-12 mt-10 grid grid-cols-4 gap-6">
        <Product hue={350} name="فستان سهرة" price="420" />
        <Product hue={20} name="حقيبة جلد" price="260" />
        <Product hue={200} name="ساعة كلاسيك" price="690" />
        <Product hue={140} name="عطر شرقي" price="310" />
      </section>
    </div>
  );
}

function SMBuilder() {
  const blocks = ["الهيدر", "البانر الرئيسي", "المنتجات", "آراء العملاء", "الأسئلة", "الفوتر"];
  return (
    <div dir="rtl" className="flex font-[Alexandria] text-[#1d1214]" style={{ width: W, height: H }}>
      <aside className="w-72 shrink-0 p-6 text-white" style={{ background: sm.dark }}>
        <p className="text-xl font-bold">محرر الصفحة</p>
        <p className="mt-1 text-sm text-white/50">اسحب الأقسام وأفلتها</p>
        <div className="mt-6 space-y-3">
          {blocks.map((b, i) => (
            <div key={b} className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base ${i === 2 ? "bg-white text-[#2a0a10]" : "bg-white/10"}`}>
              {b}
              <span className="text-lg opacity-60">⋮⋮</span>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-white/50">الألوان</p>
        <div className="mt-3 flex gap-2">
          {["#a01c34", "#1d1214", "#f6c9d1", "#ffffff", "#c9a227"].map((c) => (
            <span key={c} className="h-9 w-9 rounded-full border-2 border-white/30" style={{ background: c }} />
          ))}
        </div>
      </aside>
      <div className="flex-1 bg-[#f4eef0] p-8">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-2">
            {["سطح المكتب", "جوال"].map((d, i) => (
              <span key={d} className={`rounded-full px-5 py-2 text-base ${i === 0 ? "bg-white shadow" : "text-black/50"}`}>
                {d}
              </span>
            ))}
          </div>
          <span className="rounded-full px-7 py-2.5 text-base text-white" style={{ background: sm.brand }}>
            نشر الموقع
          </span>
        </div>
        <div className="h-[640px] overflow-hidden rounded-3xl bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <Bar w={140} h={18} c="#1d1214" />
            <div className="flex gap-4">
              <Bar w={60} />
              <Bar w={60} />
              <Bar w={60} />
            </div>
          </div>
          <div className="mt-8 rounded-3xl p-10" style={{ background: sm.soft }}>
            <Bar w={380} h={34} c="#1d1214" r={10} />
            <div className="mt-4">
              <Bar w={300} h={14} c="#d9c3c8" />
            </div>
            <span className="mt-6 inline-block rounded-full px-8 py-3 text-base text-white" style={{ background: sm.brand }}>
              تسوق الآن
            </span>
          </div>
          <div className="relative mt-8 grid grid-cols-3 gap-5 rounded-2xl p-3 outline-dashed outline-2 outline-offset-4" style={{ outlineColor: sm.brand }}>
            <span className="absolute -top-8 right-0 rounded-md px-3 py-1 text-sm text-white" style={{ background: sm.brand }}>
              المنتجات
            </span>
            {[350, 20, 200].map((h) => (
              <div key={h} className="rounded-2xl border border-black/5 p-3">
                <div className="h-28 rounded-xl" style={{ background: `linear-gradient(140deg, hsl(${h} 60% 88%), hsl(${h} 55% 72%))` }} />
                <div className="mt-3 space-y-2">
                  <Bar w="70%" />
                  <Bar w="40%" c="#f0b9c3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SMDashboard() {
  const bars = [38, 52, 44, 70, 62, 88, 76, 94, 81, 99, 90, 112];
  return (
    <div dir="rtl" className="flex bg-[#f7f2f3] font-[Alexandria] text-[#1d1214]" style={{ width: W, height: H }}>
      <aside className="w-64 shrink-0 p-6 text-white" style={{ background: sm.dark }}>
        <p className="text-2xl font-black">Sell Max</p>
        <div className="mt-8 space-y-2 text-base">
          {["الرئيسية", "الطلبات", "المنتجات", "العملاء", "التقارير", "التصميم", "الإعدادات"].map((x, i) => (
            <p key={x} className={`rounded-xl px-4 py-3 ${i === 0 ? "bg-white/15" : "text-white/60"}`}>
              {x}
            </p>
          ))}
        </div>
      </aside>
      <div className="flex-1 p-8">
        <p className="text-3xl font-bold">مرحبًا، متجر نور 👋</p>
        <div className="mt-6 grid grid-cols-4 gap-5">
          {[
            ["المبيعات", "48,250 ر.ق", "+18%"],
            ["الطلبات", "1,284", "+9%"],
            ["الزيارات", "36.4K", "+24%"],
            ["معدل التحويل", "3.5%", "+0.6%"],
          ].map(([l, v, d]) => (
            <div key={l} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-base text-black/50">{l}</p>
              <p className="mt-2 text-3xl font-bold">{v}</p>
              <p className="mt-1 text-sm text-emerald-600">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-[1.6fr_1fr] gap-5">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xl font-semibold">المبيعات الشهرية</p>
            <div className="mt-6 flex h-64 items-end gap-3" dir="ltr">
              {bars.map((b, i) => (
                <span key={i} className="flex-1 rounded-t-lg" style={{ height: `${b * 2}px`, background: i === bars.length - 1 ? sm.brand : "#f0c4cc" }} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xl font-semibold">أحدث الطلبات</p>
            <div className="mt-4 space-y-3">
              {[
                ["#1042", "مكتمل", "#16a34a"],
                ["#1041", "قيد الشحن", "#d97706"],
                ["#1040", "جديد", sm.brand],
                ["#1039", "مكتمل", "#16a34a"],
                ["#1038", "مكتمل", "#16a34a"],
              ].map(([n, s, c]) => (
                <div key={n} className="flex items-center justify-between border-b border-black/5 pb-3 text-base">
                  <span dir="ltr">{n}</span>
                  <span className="rounded-full px-3 py-1 text-sm" style={{ color: c, background: `${c}18` }}>
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SMTemplates() {
  const items = [
    ["أزياء", 350],
    ["مطاعم", 25],
    ["إلكترونيات", 210],
    ["عطور", 300],
    ["عقارات", 160],
    ["خدمات", 260],
  ];
  return (
    <div dir="rtl" className="bg-white px-12 py-10 font-[Alexandria] text-[#1d1214]" style={{ width: W, height: H }}>
      <p className="text-center text-base" style={{ color: sm.brand }}>
        +120 قالب جاهز
      </p>
      <h3 className="mt-2 text-center text-5xl font-black">اختر قالب متجرك</h3>
      <div className="mt-10 grid grid-cols-3 gap-7">
        {items.map(([n, h], i) => (
          <div key={n} className={`overflow-hidden rounded-3xl border ${i === 0 ? "border-2 shadow-xl" : "border-black/10"}`} style={i === 0 ? { borderColor: sm.brand } : undefined}>
            <div className="h-44 p-4" style={{ background: `linear-gradient(150deg, hsl(${h} 55% 92%), hsl(${h} 50% 78%))` }}>
              <div className="h-full rounded-xl bg-white/70 p-3">
                <Bar w="50%" h={10} c="#00000030" />
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((x) => (
                    <span key={x} className="h-16 rounded-lg" style={{ background: `hsl(${h} 45% 80%)` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4">
              <span className="text-xl font-semibold">{n}</span>
              <span className="text-base" style={{ color: sm.brand }}>
                معاينة
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const webMocks = { store: SMStore, builder: SMBuilder, dashboard: SMDashboard, templates: SMTemplates };
export const webMockKeys = Object.keys(webMocks);

export function WebScreen({ name = "store" }) {
  const C = webMocks[name] ?? SMStore;
  return (
    <Scaled width={W} height={H}>
      <C />
    </Scaled>
  );
}

/* ═════════════ Ard w Talab Qatar (app) mocks — base 360×764 ═════════════ */
const PW = 360;
const PH = 764;
const q = { brand: "#8a1538", dark: "#5c0e25", soft: "#f8edf0" };

function StatusBar({ light }) {
  return (
    <div className={`flex items-center justify-between px-6 pb-1 pt-3 text-[11px] font-semibold ${light ? "text-white" : "text-black"}`} dir="ltr">
      <span>9:41</span>
      <span>●●● ▮</span>
    </div>
  );
}

function Ad({ title, price, area, hue, featured }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-white p-2.5 shadow-sm">
      <div className="relative h-[74px] w-[86px] shrink-0 rounded-xl" style={{ background: `linear-gradient(140deg, hsl(${hue} 45% 85%), hsl(${hue} 40% 65%))` }}>
        {featured && (
          <span className="absolute right-1 top-1 rounded-md px-1.5 py-0.5 text-[9px] text-white" style={{ background: q.brand }}>
            مميز
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold">{title}</p>
        <p className="mt-1 text-[11px] text-black/45">📍 {area}</p>
        <p className="mt-1.5 text-[14px] font-bold" style={{ color: q.brand }}>
          {price} ر.ق
        </p>
      </div>
    </div>
  );
}

function TabBar({ active = 0 }) {
  const tabs = ["الرئيسية", "بحث", "＋", "المحادثات", "حسابي"];
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-black/5 bg-white px-2 pb-5 pt-2 text-[10px]">
      {tabs.map((tb, i) =>
        i === 2 ? (
          <span key={tb} className="-mt-6 grid h-12 w-12 place-items-center rounded-full text-2xl text-white shadow-lg" style={{ background: q.brand }}>
            +
          </span>
        ) : (
          <span key={tb} className="flex flex-col items-center gap-1" style={{ color: i === active ? q.brand : "#00000066" }}>
            <span className="h-4 w-4 rounded-md" style={{ background: i === active ? q.brand : "#0000002a" }} />
            {tb}
          </span>
        ),
      )}
    </div>
  );
}

function QHome() {
  const cats = [
    ["سيارات", "🚗"],
    ["عقارات", "🏠"],
    ["إلكترونيات", "📱"],
    ["أثاث", "🛋️"],
    ["وظائف", "💼"],
    ["خدمات", "🛠️"],
    ["أزياء", "👗"],
    ["المزيد", "＋"],
  ];
  return (
    <div dir="rtl" className="relative h-full w-full bg-[#f6f2f3] font-[Alexandria] text-[#1d1214]" style={{ width: PW, height: PH }}>
      <div className="rounded-b-[28px] pb-5 text-white" style={{ background: `linear-gradient(160deg, ${q.brand}, ${q.dark})` }}>
        <StatusBar light />
        <div className="flex items-center justify-between px-5 pt-3">
          <div>
            <p className="text-[11px] text-white/70">مرحبًا بك في</p>
            <p className="text-[19px] font-bold">عرض وطلب قطر</p>
          </div>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-sm">🔔</span>
        </div>
        <div className="mx-5 mt-4 rounded-xl bg-white px-4 py-2.5 text-[12px] text-black/40">ابحث عن سيارة، شقة، جوال…</div>
        <div className="mx-5 mt-3 flex gap-2 text-[11px]">
          <span className="rounded-full bg-white px-4 py-1.5 font-semibold" style={{ color: q.brand }}>
            عروض
          </span>
          <span className="rounded-full bg-white/15 px-4 py-1.5">طلبات</span>
          <span className="rounded-full bg-white/15 px-4 py-1.5">📍 الدوحة</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-y-3 px-4 pt-4 text-center text-[10px]">
        {cats.map(([c, e]) => (
          <div key={c} className="flex flex-col items-center gap-1">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-lg shadow-sm">{e}</span>
            {c}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between px-5 pt-4">
        <p className="text-[14px] font-bold">أحدث الإعلانات</p>
        <p className="text-[11px]" style={{ color: q.brand }}>
          عرض الكل
        </p>
      </div>
      <div className="space-y-2.5 px-4 pt-2">
        <Ad title="لاندكروزر 2022 — فل كامل" price="215,000" area="الدوحة · الدفنة" hue={210} featured />
        <Ad title="شقة 2 غرف للإيجار — مفروشة" price="7,500" area="لوسيل" hue={30} />
        <Ad title="آيفون 15 برو ماكس 256GB" price="3,900" area="الريان" hue={330} />
      </div>
      <TabBar active={0} />
    </div>
  );
}

function QListing() {
  return (
    <div dir="rtl" className="relative h-full w-full bg-white font-[Alexandria] text-[#1d1214]" style={{ width: PW, height: PH }}>
      <div className="relative h-[290px]" style={{ background: "linear-gradient(150deg,#c9d7e6,#5c7fa3)" }}>
        <StatusBar light />
        <div className="flex justify-between px-4 pt-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-sm">→</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-sm">♡</span>
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          <span className="h-1.5 w-5 rounded-full bg-white" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
        </div>
      </div>
      <div className="px-5 pt-4">
        <span className="rounded-md px-2 py-0.5 text-[10px] text-white" style={{ background: q.brand }}>
          إعلان مميز
        </span>
        <p className="mt-2 text-[18px] font-bold leading-snug">لاندكروزر 2022 — فل كامل</p>
        <p className="mt-1 text-[22px] font-black" style={{ color: q.brand }}>
          215,000 ر.ق
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
          {[
            ["الموديل", "2022"],
            ["الممشى", "38,000 كم"],
            ["الناقل", "أوتوماتيك"],
          ].map(([a, b]) => (
            <div key={a} className="rounded-xl py-2" style={{ background: q.soft }}>
              <p className="text-black/45">{a}</p>
              <p className="mt-0.5 font-semibold">{b}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] font-semibold">الوصف</p>
        <p className="mt-1 text-[12px] leading-relaxed text-black/55">سيارة بحالة الوكالة، صيانة دورية، بدون حوادث. السعر قابل للتفاوض البسيط.</p>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-black/5 p-3">
          <span className="h-10 w-10 rounded-full bg-[#e8d4d9]" />
          <div className="flex-1">
            <p className="text-[13px] font-semibold">أبو محمد</p>
            <p className="text-[10px] text-black/45">عضو منذ 2023 · الدفنة</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex gap-2 border-t border-black/5 bg-white p-4 pb-6 text-[13px]">
        <span className="flex-1 rounded-xl py-3 text-center font-semibold text-white" style={{ background: q.brand }}>
          محادثة
        </span>
        <span className="flex-1 rounded-xl bg-[#25d366] py-3 text-center font-semibold text-white">واتساب</span>
        <span className="grid w-12 place-items-center rounded-xl border border-black/10">📞</span>
      </div>
    </div>
  );
}

function QPost() {
  return (
    <div dir="rtl" className="relative h-full w-full bg-[#f6f2f3] font-[Alexandria] text-[#1d1214]" style={{ width: PW, height: PH }}>
      <StatusBar />
      <p className="px-5 pt-3 text-[19px] font-bold">أضف إعلانًا</p>
      <div className="mx-5 mt-4 grid grid-cols-2 rounded-2xl bg-white p-1 text-center text-[13px]">
        <span className="rounded-xl py-2.5 font-semibold text-white" style={{ background: q.brand }}>
          عرض
        </span>
        <span className="py-2.5 text-black/50">طلب</span>
      </div>
      <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
        <span className="grid h-20 place-items-center rounded-2xl border-2 border-dashed text-2xl" style={{ borderColor: q.brand, color: q.brand }}>
          +
        </span>
        <span className="h-20 rounded-2xl" style={{ background: "linear-gradient(140deg,#e6d3c1,#b38b6a)" }} />
        <span className="h-20 rounded-2xl" style={{ background: "linear-gradient(140deg,#d0dde9,#7a98b5)" }} />
      </div>
      <div className="mx-5 mt-4 space-y-3 text-[12px]">
        {[
          ["القسم", "عقارات › شقق للإيجار"],
          ["العنوان", "شقة 2 غرف مفروشة"],
          ["السعر", "7,500 ر.ق / شهريًا"],
          ["المنطقة", "لوسيل"],
        ].map(([a, b]) => (
          <div key={a} className="rounded-xl bg-white px-4 py-3">
            <p className="text-[10px] text-black/40">{a}</p>
            <p className="mt-0.5 font-medium">{b}</p>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3">
          <span className="font-medium">تمييز الإعلان ⭐</span>
          <span className="flex h-6 w-11 items-center rounded-full p-0.5" style={{ background: q.brand }}>
            <span className="h-5 w-5 rounded-full bg-white" />
          </span>
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-8 rounded-2xl py-3.5 text-center text-[14px] font-semibold text-white" style={{ background: q.brand }}>
        نشر الإعلان
      </div>
    </div>
  );
}

function QChat() {
  const msgs = [
    [0, "السلام عليكم، هل الشقة ما زالت متاحة؟"],
    [1, "وعليكم السلام، نعم متاحة 👍"],
    [0, "هل يمكن المعاينة اليوم مساءً؟"],
    [1, "أكيد، الساعة 7 مناسبة؟ أرسل لك الموقع."],
    [1, "📍 لوسيل — مارينا"],
    [0, "ممتاز، أراك هناك. شكرًا!"],
  ];
  return (
    <div dir="rtl" className="relative h-full w-full bg-[#f6f2f3] font-[Alexandria] text-[#1d1214]" style={{ width: PW, height: PH }}>
      <div className="bg-white pb-3">
        <StatusBar />
        <div className="flex items-center gap-3 px-4 pt-2">
          <span className="text-sm">→</span>
          <span className="h-9 w-9 rounded-full bg-[#e8d4d9]" />
          <div>
            <p className="text-[13px] font-semibold">أبو محمد</p>
            <p className="text-[10px] text-emerald-600">متصل الآن</p>
          </div>
        </div>
        <div className="mx-4 mt-3 flex items-center gap-2 rounded-xl p-2" style={{ background: q.soft }}>
          <span className="h-9 w-9 rounded-lg" style={{ background: "linear-gradient(140deg,#e6d3c1,#b38b6a)" }} />
          <div className="text-[11px]">
            <p className="font-semibold">شقة 2 غرف مفروشة</p>
            <p style={{ color: q.brand }}>7,500 ر.ق</p>
          </div>
        </div>
      </div>
      <div className="space-y-2.5 px-4 pt-4 text-[12px]">
        {msgs.map(([me, m], i) => (
          <div key={i} className={`flex ${me ? "justify-end" : "justify-start"}`}>
            <span
              className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${me ? "rounded-tl-sm bg-white" : "rounded-tr-sm text-white"}`}
              style={me ? undefined : { background: q.brand }}
            >
              {m}
            </span>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-white p-3 pb-6">
        <span className="flex-1 rounded-full bg-[#f6f2f3] px-4 py-2.5 text-[12px] text-black/40">اكتب رسالة…</span>
        <span className="grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: q.brand }}>
          ➤
        </span>
      </div>
    </div>
  );
}

const appMocks = { home: QHome, listing: QListing, post: QPost, chat: QChat };
export const appMockKeys = Object.keys(appMocks);

export function AppScreen({ name = "home" }) {
  const C = appMocks[name] ?? QHome;
  return (
    <Scaled width={PW} height={PH} className="h-full">
      <C />
    </Scaled>
  );
}

/* A phone showing either a real screenshot URL or a mock key */
export function Phone({ screen, alt = "", className = "", style }) {
  const isImg = typeof screen === "string" && /[./]/.test(screen);
  return (
    <PhoneFrame className={className} style={style}>
      {isImg ? (
        <img src={screen} alt={alt} loading="lazy" draggable="false" className="h-full w-full object-cover object-top" />
      ) : (
        <AppScreen name={screen} />
      )}
    </PhoneFrame>
  );
}

/* A browser window showing either a real screenshot URL or a mock key */
export function Browser({ screen, alt = "", className = "", url }) {
  const isImg = typeof screen === "string" && /[./]/.test(screen);
  return (
    <BrowserFrame className={className} url={url}>
      {isImg ? <img src={screen} alt={alt} loading="lazy" draggable="false" className="block w-full" /> : <WebScreen name={screen} />}
    </BrowserFrame>
  );
}

/* Screens list for a project: real screenshots if any, otherwise mock keys */
export const screensOf = (p) => (p.screens?.length ? p.screens : p.mock === "web" ? webMockKeys : appMockKeys);
