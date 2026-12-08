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
  { label: { en: "Expertise", ar: "خبراتنا" }, to: "/#expertise" },
  { label: { en: "How we work", ar: "كيف نعمل" }, to: "/#process" },
  { label: { en: "Contact", ar: "تواصل معنا" }, to: "/contact" },
];

export const hero = {
  eyebrow: { en: "646 For Software Solutions · Doha", ar: "646 للحلول البرمجية · الدوحة" },
  title: {
    en: ["We craft", "digital products", "people use daily"],
    ar: ["نصنع منتجات", "رقمية يستخدمها", "الناس كل يوم"],
  },
  text: {
    en: "We design, build and run digital platforms from Qatar — from Ard w Talab Qatar, the classifieds marketplace, to SaleMax, the home of websites and mobile apps.",
    ar: "نصمّم ونطوّر ونشغّل منصات رقمية من قطر — من عرض وطلب قطر، تطبيق البيع والشراء، إلى سيل ماكس لصناعة المواقع وتطبيقات الموبايل.",
  },
  primary: { en: "See our work", ar: "شاهد أعمالنا" },
  secondary: { en: "Who we are", ar: "من نحن" },
};

export const stats = [
  { value: 2, label: { en: "Live digital products", ar: "منتجات رقمية قائمة" } },
  { value: 3, label: { en: "Platforms: Web, Android & iOS", ar: "منصات: الويب وأندرويد وآيفون" } },
  { value: 24, suffix: "/7", label: { en: "Operations & support", ar: "تشغيل ومتابعة" } },
  { value: 100, suffix: "%", label: { en: "Built & run in-house", ar: "تطوير وتشغيل داخلي" } },
];

export const ticker = [
  { en: "646", ar: "646" },
  { en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" },
  { en: "SaleMax", ar: "سيل ماكس" },
  { en: "Mobile apps", ar: "تطبيقات موبايل" },
  { en: "Web platforms", ar: "منصات ويب" },
  { en: "Marketplaces", ar: "أسواق إلكترونية" },
  { en: "UI / UX", ar: "تجربة المستخدم" },
  { en: "Made in Qatar", ar: "من قطر" },
];

export const ticker2 = [
  { en: "Design", ar: "تصميم" },
  { en: "Engineering", ar: "هندسة" },
  { en: "Launch", ar: "إطلاق" },
  { en: "Growth", ar: "نمو" },
  { en: "Support", ar: "دعم" },
  { en: "Arabic first", ar: "العربية أولًا" },
];

// read word-by-word as the visitor scrolls
export const manifesto = {
  en: "A great digital product does not end at launch. We design it with care, build it with precision, and stay with it as it grows — because its success is ours.",
  ar: "المنتج الرقمي الناجح لا ينتهي عند الإطلاق. نصمّمه بعناية، ونبنيه بإتقان، ونبقى معه وهو يكبر — لأن نجاحه هو نجاحنا.",
};

export const about = {
  eyebrow: { en: "Who we are", ar: "من نحن" },
  title: { en: ["A clear idea.", "Crafted well."], ar: ["فكرة واضحة.", "وتنفيذ متقن."] },
  text: {
    en: "646 For Software Solutions is a Qatari software house. We turn real needs into digital products, and we run them ourselves — so every decision is made by people who live with the result every day.",
    ar: "646 للحلول البرمجية بيت برمجيات قطري. نحوّل الاحتياجات الحقيقية إلى منتجات رقمية، ونشغّلها بأنفسنا — فكل قرار يتخذه فريق يعيش النتيجة كل يوم.",
  },
  vision: {
    title: { en: "Our vision", ar: "رؤيتنا" },
    text: {
      en: "Digital products that people and businesses in the region rely on every day.",
      ar: "منتجات رقمية يعتمد عليها الناس والأعمال في المنطقة كل يوم.",
    },
  },
  mission: {
    title: { en: "Our mission", ar: "رسالتنا" },
    text: {
      en: "Build around real needs, with the technology, design and care that let a product grow steadily.",
      ar: "أن نبني حول احتياجات حقيقية، بالتقنية والتصميم والعناية التي تجعل المنتج ينمو بثبات.",
    },
  },
};

// shown in a horizontal, scroll-driven strip
export const expertise = [
  {
    key: "mobile",
    title: { en: "Mobile apps", ar: "تطبيقات الموبايل" },
    text: {
      en: "Native-feeling Android and iOS apps, designed for Arabic users from the first screen.",
      ar: "تطبيقات أندرويد وآيفون بإحساس أصلي، مصممة للمستخدم العربي من أول شاشة.",
    },
  },
  {
    key: "web",
    title: { en: "Web platforms", ar: "منصات الويب" },
    text: {
      en: "Fast websites, stores and dashboards that present the business clearly and scale with it.",
      ar: "مواقع ومتاجر ولوحات تحكم سريعة، تعرض النشاط بوضوح وتكبر معه.",
    },
  },
  {
    key: "market",
    title: { en: "Marketplaces", ar: "الأسواق الإلكترونية" },
    text: {
      en: "Classifieds, offers and requests, chat and payments — the engine of a living marketplace.",
      ar: "إعلانات بيع وشراء وعروض وطلبات ومحادثات ومدفوعات — محرك سوق حيّ.",
    },
  },
  {
    key: "design",
    title: { en: "Design & identity", ar: "التصميم والهوية" },
    text: {
      en: "Interfaces and brands with character, built on a consistent design system.",
      ar: "واجهات وهويات لها شخصية، مبنية على نظام تصميم متّسق.",
    },
  },
  {
    key: "growth",
    title: { en: "Growth & marketing", ar: "النمو والتسويق" },
    text: {
      en: "Campaigns, ad packages and banners that bring users, sellers and advertisers.",
      ar: "حملات وباقات إعلانية وبانرات تجلب المستخدمين والبائعين والمعلنين.",
    },
  },
  {
    key: "ops",
    title: { en: "Operations & support", ar: "التشغيل والدعم" },
    text: {
      en: "Hosting, monitoring and a team that keeps every platform running, around the clock.",
      ar: "استضافة ومراقبة وفريق يُبقي كل منصة تعمل على مدار الساعة.",
    },
  },
];

export const process = [
  {
    title: { en: "Discover", ar: "الاكتشاف" },
    text: {
      en: "We start from the real need: who uses it, what they expect, and what success looks like.",
      ar: "نبدأ من الحاجة الحقيقية: من سيستخدمه، وماذا يتوقع، وكيف يبدو النجاح.",
    },
  },
  {
    title: { en: "Design", ar: "التصميم" },
    text: {
      en: "Flows, screens and identity — tested early, refined until they feel effortless.",
      ar: "رحلات وشاشات وهوية — نختبرها مبكرًا ونصقلها حتى تصبح سهلة بلا مجهود.",
    },
  },
  {
    title: { en: "Build", ar: "التطوير" },
    text: {
      en: "Clean, secure engineering across web, Android and iOS, shipped in short cycles.",
      ar: "هندسة نظيفة وآمنة على الويب وأندرويد وآيفون، تُسلَّم على مراحل قصيرة.",
    },
  },
  {
    title: { en: "Launch", ar: "الإطلاق" },
    text: {
      en: "Store listings, hosting, analytics and a launch plan — ready from day one.",
      ar: "نشر على المتاجر واستضافة وتحليلات وخطة إطلاق — جاهزين من اليوم الأول.",
    },
  },
  {
    title: { en: "Grow", ar: "النمو" },
    text: {
      en: "We keep improving with real data, new features and steady support.",
      ar: "نواصل التحسين بالبيانات الحقيقية والمزايا الجديدة والدعم المستمر.",
    },
  },
];

export const values = [
  {
    title: { en: "Ownership", ar: "الملكية" },
    text: { en: "We own and run what we build, long after launch.", ar: "نملك ما نبنيه وندير تشغيله بعد الإطلاق بوقت طويل." },
  },
  {
    title: { en: "Quality", ar: "الجودة" },
    text: { en: "Products people enjoy using, every single day.", ar: "منتجات يستمتع الناس باستخدامها كل يوم." },
  },
  {
    title: { en: "Arabic first", ar: "العربية أولًا" },
    text: { en: "Experiences designed for Arabic-speaking users from the start.", ar: "تجارب مصممة للمستخدم العربي من البداية." },
  },
  {
    title: { en: "Transparency", ar: "الشفافية" },
    text: { en: "Clear with our customers, partners and team.", ar: "وضوح مع عملائنا وشركائنا وفريقنا." },
  },
  {
    title: { en: "Steady growth", ar: "النمو المستدام" },
    text: { en: "Products that grow for years, not months.", ar: "منتجات تنمو لسنوات لا لأشهر." },
  },
  {
    title: { en: "Partnership", ar: "الشراكة" },
    text: { en: "We grow together with the people who trust us.", ar: "ننمو مع من يثقون بنا." },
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
