// ─────────────────────────────────────────────────────────────
// 646 For Software Solutions. All text is bilingual: { ar, en }.
// Later this file is replaced by data coming from the dashboard API.
// ⚠️ Contact values below are placeholders until the real ones are sent.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: "646",
  fullName: { en: "646 For Software Solutions", ar: "646 للحلول البرمجية" },
  email: "info@646.software", // TODO: real email
  phone: "+974 0000 0000", // TODO: real phone (display)
  phoneHref: "+97400000000", // TODO: real phone (tel:)
  whatsapp: "97400000000", // TODO: real WhatsApp number (digits only)
  city: { en: "Zone 55, Al Rayyan — Doha, Qatar", ar: "منطقة 55، الريان — الدوحة، قطر" },
  mapUrl: "https://maps.google.com/?q=Doha,Qatar",
  linkedin: "https://www.linkedin.com/", // TODO
  logo: "/logo-646.png",
};

export const whatsappLink = (text) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: { en: "About", ar: "من نحن" }, to: "/#about" },
  { label: { en: "Our work", ar: "أعمالنا" }, to: "/work" },
  { label: { en: "What we do", ar: "ما نقدّمه" }, to: "/#expertise" },
  { label: { en: "How we build", ar: "كيف نبني" }, to: "/#process" },
  { label: { en: "Contact", ar: "تواصل معنا" }, to: "/contact" },
];

export const hero = {
  eyebrow: { en: "646 For Software Solutions · Doha, Qatar", ar: "646 للحلول البرمجية · الدوحة، قطر" },
  title: {
    en: ["We build", "digital businesses", "and run them"],
    ar: ["نبني أعمالًا", "رقمية ناجحة", "ونديرها بأنفسنا"],
  },
  text: {
    en: "646 For Software Solutions is a Qatari company that builds, owns and runs digital businesses. Our work today: Ard w Talab Qatar, the app for buying and selling anything in Qatar, and SaleMax, for websites and mobile apps.",
    ar: "646 للحلول البرمجية شركة قطرية تؤسس الأعمال الرقمية وتملكها وتديرها. ومن أعمالنا اليوم: عرض وطلب قطر، تطبيق البيع والشراء في قطر، وسيل ماكس لتطوير المواقع وتطبيقات الموبايل.",
  },
  primary: { en: "Explore our work", ar: "تعرّف على أعمالنا" },
  secondary: { en: "Who we are", ar: "من نحن" },
};

export const stats = [
  { value: 2, label: { en: "Live digital businesses", ar: "أعمال رقمية قائمة" } },
  { value: 3, label: { en: "Platforms: Web, Android & iOS", ar: "منصات: الويب وأندرويد وآيفون" } },
  { value: 24, suffix: "/7", label: { en: "Operations & support", ar: "تشغيل ومتابعة" } },
  { value: 100, suffix: "%", label: { en: "Owned & run by 646", ar: "ملكية وإدارة 646" } },
];

export const ticker = [
  { en: "646", ar: "646" },
  { en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" },
  { en: "SaleMax", ar: "سيل ماكس" },
  { en: "Buy & sell app", ar: "تطبيق بيع وشراء" },
  { en: "Websites & apps", ar: "مواقع وتطبيقات" },
  { en: "Management & operations", ar: "إدارة وتشغيل" },
  { en: "Digital ventures", ar: "استثمار رقمي" },
  { en: "Made in Qatar", ar: "من قطر" },
];

export const ticker2 = [
  { en: "Vision", ar: "رؤية" },
  { en: "Management", ar: "إدارة" },
  { en: "Technology", ar: "تقنية" },
  { en: "Operations", ar: "تشغيل" },
  { en: "Growth", ar: "نمو" },
  { en: "Partnership", ar: "شراكة" },
];

// read word-by-word as the visitor scrolls
export const manifesto = {
  en: "We don't just launch digital businesses. We run them, improve them and grow them every day — because their success is ours.",
  ar: "لا نكتفي بإطلاق الأعمال الرقمية، بل نديرها ونطوّرها وننمّيها يومًا بعد يوم — لأن نجاحها هو نجاحنا.",
};

export const about = {
  eyebrow: { en: "Who we are", ar: "من نحن" },
  title: { en: ["A clear vision.", "Ventures that grow."], ar: ["رؤية واضحة.", "وأعمال تكبر."] },
  text: {
    en: "646 For Software Solutions is a Qatari company based in Doha that builds, owns and runs digital businesses. We give each one what it needs to succeed — management, technology, design, marketing and operations — while it keeps its own identity, team and audience.",
    ar: "646 للحلول البرمجية شركة قطرية مقرها الدوحة، تؤسس الأعمال الرقمية وتملكها وتديرها. نوفّر لكل عمل ما يحتاجه لينجح — الإدارة والتقنية والتصميم والتسويق والتشغيل — ويحتفظ كل عمل بهويته وفريقه وجمهوره.",
  },
  vision: {
    title: { en: "Our vision", ar: "رؤيتنا" },
    text: {
      en: "To build, from Qatar, digital businesses that people and companies in the region rely on every day.",
      ar: "أن نبني من قطر أعمالًا رقمية يعتمد عليها الناس والشركات في المنطقة كل يوم.",
    },
  },
  mission: {
    title: { en: "Our mission", ar: "رسالتنا" },
    text: {
      en: "To start businesses around real needs, and back them with the expertise, technology and management that let them grow steadily.",
      ar: "أن نؤسس أعمالًا حول احتياجات حقيقية، وندعمها بالخبرة والتقنية والإدارة حتى تنمو بثبات.",
    },
  },
};

// what 646 gives each of its businesses — horizontal, scroll-driven strip
export const expertise = [
  {
    key: "strategy",
    title: { en: "Management & strategy", ar: "الإدارة والاستراتيجية" },
    text: {
      en: "We set each business's plan and goals, follow its performance and make the big decisions with it.",
      ar: "نضع لكل عمل خطته وأهدافه، ونتابع أداءه، ونتخذ معه القرارات المهمة.",
    },
  },
  {
    key: "tech",
    title: { en: "Technology", ar: "التقنية والتطوير" },
    text: {
      en: "One tech team builds and improves the websites and apps of all our businesses, on web, Android and iOS.",
      ar: "فريق تقني واحد يبني ويطوّر مواقع وتطبيقات كل أعمالنا على الويب وأندرويد وآيفون.",
    },
  },
  {
    key: "design",
    title: { en: "Brand & design", ar: "الهوية والتصميم" },
    text: {
      en: "Its own identity for every business, and an experience designed for Arabic-speaking users.",
      ar: "هوية مستقلة لكل عمل، وتجربة استخدام مصمّمة للمستخدم العربي.",
    },
  },
  {
    key: "growth",
    title: { en: "Marketing & growth", ar: "التسويق والنمو" },
    text: {
      en: "Campaigns, partnerships and content that bring users and customers, and build each brand's presence.",
      ar: "حملات وشراكات ومحتوى تجلب المستخدمين والعملاء، وتبني حضور كل علامة في السوق.",
    },
  },
  {
    key: "ops",
    title: { en: "Operations & support", ar: "التشغيل والدعم" },
    text: {
      en: "Hosting, monitoring and customer care that keep every platform running around the clock.",
      ar: "استضافة ومراقبة وخدمة عملاء تُبقي كل منصة تعمل على مدار الساعة.",
    },
  },
  {
    key: "ventures",
    title: { en: "New ventures", ar: "فرص جديدة" },
    text: {
      en: "We study new ideas and opportunities in the market, and turn the right ones into real businesses.",
      ar: "ندرس الأفكار والفرص الجديدة في السوق، ونحوّل الأنسب منها إلى أعمال قائمة.",
    },
  },
];

// how 646 takes a business from idea to a standing company
export const process = [
  {
    title: { en: "Opportunity", ar: "الفرصة" },
    text: {
      en: "We start from a real need in the market, and study whether it is worth building before taking any step.",
      ar: "نبدأ من حاجة حقيقية في السوق، وندرس جدواها قبل أي خطوة.",
    },
  },
  {
    title: { en: "Foundation", ar: "التأسيس" },
    text: {
      en: "We set the plan, the identity and the team, and define what makes the business stand out.",
      ar: "نضع الخطة والهوية والفريق، ونحدد ما يميّز العمل عن غيره.",
    },
  },
  {
    title: { en: "Build", ar: "البناء" },
    text: {
      en: "We build the platform on web, Android and iOS, to a quality that can carry its growth.",
      ar: "نطوّر المنصة على الويب وأندرويد وآيفون، بجودة تتحمّل النمو.",
    },
  },
  {
    title: { en: "Launch", ar: "الإطلاق" },
    text: {
      en: "We take the business to market with marketing and support ready from day one.",
      ar: "نطلق العمل في السوق بخطة تسويق ودعم جاهزة من اليوم الأول.",
    },
  },
  {
    title: { en: "Growth", ar: "النمو" },
    text: {
      en: "We follow the numbers, improve and expand until the business has firmly found its place.",
      ar: "نتابع الأداء بالأرقام، ونطوّر ونوسّع حتى يثبت العمل مكانه.",
    },
  },
];

export const values = [
  {
    title: { en: "Ownership", ar: "الملكية" },
    text: { en: "We own our businesses and run them ourselves, so we answer for the results.", ar: "نملك أعمالنا وندير تشغيلها بأنفسنا، فنتحمّل نتائجها." },
  },
  {
    title: { en: "Quality", ar: "الجودة" },
    text: { en: "One standard of quality for everything we launch.", ar: "معيار واحد للجودة في كل ما نطلقه." },
  },
  {
    title: { en: "Arabic first", ar: "العربية أولًا" },
    text: { en: "Experiences designed for Arabic-speaking users from the start.", ar: "تجارب مصممة للمستخدم العربي من البداية." },
  },
  {
    title: { en: "Transparency", ar: "الشفافية" },
    text: { en: "Clear with our partners, customers and team.", ar: "وضوح مع شركائنا وعملائنا وفريقنا." },
  },
  {
    title: { en: "Steady growth", ar: "النمو المستدام" },
    text: { en: "Businesses built to grow for years, not months.", ar: "نبني أعمالًا تنمو لسنوات، لا لأشهر." },
  },
  {
    title: { en: "Partnership", ar: "الشراكة" },
    text: { en: "We welcome partners and investors who share our vision.", ar: "نرحّب بالشركاء والمستثمرين الذين يشاركوننا الرؤية." },
  },
];

export const contactTopics = [
  { en: "Partnership / investment", ar: "شراكة / استثمار" },
  { en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" },
  { en: "SaleMax", ar: "سيل ماكس" },
  { en: "Careers", ar: "التوظيف" },
  { en: "Media", ar: "الإعلام" },
  { en: "Other", ar: "أخرى" },
];
