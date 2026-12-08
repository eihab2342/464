// ─────────────────────────────────────────────────────────────
// 646 — the parent company. All text is bilingual: { ar, en }.
// Later this file is replaced by data coming from the dashboard API.
// ⚠️ Contact values below are placeholders until the real ones are sent.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: "646",
  fullName: { en: "646 For Software Solutions", ar: "646 للحلول البرمجية" },
  short: { en: "646 Group", ar: "مجموعة 646" },
  email: "info@646.software", // TODO: real email
  phone: "+974 0000 0000", // TODO: real phone (display)
  phoneHref: "+97400000000", // TODO: real phone (tel:)
  whatsapp: "97400000000", // TODO: real WhatsApp number (digits only)
  city: { en: "Doha, Qatar", ar: "الدوحة، قطر" }, // TODO: real address
  mapUrl: "https://maps.google.com/?q=Doha,Qatar",
  linkedin: "https://www.linkedin.com/", // TODO
  logo: "/logo-646.png",
};

export const whatsappLink = (text) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: { en: "About", ar: "من نحن" }, to: "/#about" },
  { label: { en: "Our companies", ar: "شركاتنا" }, to: "/companies" },
  { label: { en: "Values", ar: "قيمنا" }, to: "/#values" },
  { label: { en: "Our role", ar: "دورنا" }, to: "/#role" },
  { label: { en: "Contact", ar: "تواصل معنا" }, to: "/contact" },
];

export const hero = {
  eyebrow: { en: "The parent company · 646", ar: "الشركة الأم · 646" },
  title: {
    en: ["We build", "digital companies", "that last"],
    ar: ["نبني شركات", "رقمية", "تصنع الفرق"],
  },
  text: {
    en: "646 is the parent company of a group of digital businesses. We found, build and run our companies — from Ard w Talab Qatar, the classifieds marketplace, to SaleMax, the website and app studio.",
    ar: "646 هي الشركة الأم لمجموعة من الشركات الرقمية. نؤسس شركاتنا ونبنيها وندير نموها — من عرض وطلب قطر، سوق الإعلانات المبوبة، إلى سيل ماكس لتطوير المواقع والتطبيقات.",
  },
  primary: { en: "Explore our companies", ar: "تعرّف على شركاتنا" },
  secondary: { en: "Who we are", ar: "من نحن" },
};

export const stats = [
  { value: 2, label: { en: "Companies in the group", ar: "شركات تابعة" } },
  { value: 3, label: { en: "Platforms: Web, Android & iOS", ar: "منصات: الويب وأندرويد وآيفون" } },
  { value: 24, suffix: "/7", label: { en: "Operations & support", ar: "تشغيل ومتابعة" } },
  { value: 100, suffix: "%", label: { en: "Built & run in-house", ar: "تطوير وتشغيل داخلي" } },
];

export const ticker = [
  { en: "646", ar: "646" },
  { en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" },
  { en: "SaleMax", ar: "سيل ماكس" },
  { en: "Digital companies", ar: "شركات رقمية" },
  { en: "Classifieds", ar: "إعلانات مبوبة" },
  { en: "Websites & apps", ar: "مواقع وتطبيقات" },
  { en: "Made in Qatar", ar: "من قطر" },
];

export const about = {
  eyebrow: { en: "Who we are", ar: "من نحن" },
  title: { en: ["One parent.", "Two companies."], ar: ["شركة أم.", "وشركتان."] },
  text: {
    en: "646 For Software Solutions is the parent company behind Ard w Talab Qatar and SaleMax. We believe great digital companies are built, not just launched — so we give each of our companies the strategy, technology and people it needs, and let it focus on serving its customers.",
    ar: "646 للحلول البرمجية هي الشركة الأم وراء عرض وطلب قطر وسيل ماكس. نؤمن أن الشركات الرقمية الناجحة تُبنى ولا تُطلق فقط — لذلك نمنح كل شركة من شركاتنا الاستراتيجية والتقنية والفريق الذي تحتاجه، لتتفرغ هي لخدمة عملائها.",
  },
  vision: {
    title: { en: "Our vision", ar: "رؤيتنا" },
    text: {
      en: "A group of leading digital companies that people and businesses in the region use every day.",
      ar: "مجموعة من الشركات الرقمية الرائدة التي يعتمد عليها الناس والأعمال في المنطقة كل يوم.",
    },
  },
  mission: {
    title: { en: "Our mission", ar: "رسالتنا" },
    text: {
      en: "Start companies around real needs, and give them the technology, team and management to grow steadily.",
      ar: "أن نؤسس شركات حول احتياجات حقيقية، ونمنحها التقنية والفريق والإدارة لتنمو بثبات.",
    },
  },
};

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
    text: { en: "Clear with our customers, partners and teams.", ar: "وضوح مع عملائنا وشركائنا وفرقنا." },
  },
  {
    title: { en: "Steady growth", ar: "النمو المستدام" },
    text: { en: "Building companies that grow for years, not months.", ar: "شركات تنمو لسنوات لا لأشهر." },
  },
  {
    title: { en: "Partnership", ar: "الشراكة" },
    text: { en: "We grow together with the people who trust us.", ar: "ننمو مع من يثقون بنا." },
  },
];

// what 646 gives each of its companies
export const role = [
  {
    title: { en: "Strategy & leadership", ar: "الاستراتيجية والقيادة" },
    text: {
      en: "Direction, planning and governance shared across the group.",
      ar: "التوجيه والتخطيط والحوكمة على مستوى المجموعة.",
    },
  },
  {
    title: { en: "Technology & engineering", ar: "التقنية والهندسة" },
    text: {
      en: "One engineering standard for building, securing and scaling every product.",
      ar: "معيار هندسي واحد لبناء كل منتج وتأمينه وتوسيعه.",
    },
  },
  {
    title: { en: "Design & brand", ar: "التصميم والهوية" },
    text: {
      en: "Each company gets its own identity, built on a shared design discipline.",
      ar: "لكل شركة هويتها الخاصة، مبنية على منهج تصميم مشترك.",
    },
  },
  {
    title: { en: "Growth & marketing", ar: "النمو والتسويق" },
    text: {
      en: "Reaching customers, partners and advertisers in the markets we serve.",
      ar: "الوصول إلى العملاء والشركاء والمعلنين في الأسواق التي نخدمها.",
    },
  },
  {
    title: { en: "Operations & support", ar: "التشغيل والدعم" },
    text: {
      en: "Shared teams that keep every platform running smoothly, around the clock.",
      ar: "فرق مشتركة تُبقي كل منصة تعمل بسلاسة على مدار الساعة.",
    },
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
