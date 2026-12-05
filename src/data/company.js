// ─────────────────────────────────────────────────────────────
// Company info. All text is bilingual: { ar, en }.
// Later this file is replaced by data coming from the dashboard API.
// ⚠️ Contact values below are placeholders until the real ones are sent.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: "646",
  fullName: { en: "646 For Software Solutions", ar: "646 للحلول البرمجية" },
  short: { en: "646 Software", ar: "646 للبرمجيات" },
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
  { label: { en: "Services", ar: "خدماتنا" }, to: "/#services" },
  { label: { en: "Work", ar: "أعمالنا" }, to: "/work" },
  { label: { en: "Process", ar: "طريقة العمل" }, to: "/#process" },
  { label: { en: "About", ar: "من نحن" }, to: "/#about" },
  { label: { en: "FAQ", ar: "الأسئلة الشائعة" }, to: "/#faq" },
];

export const hero = {
  eyebrow: {
    en: "Software solutions company · 646",
    ar: "شركة حلول برمجية · 646",
  },
  title: {
    en: ["We build", "digital products", "that grow business"],
    ar: ["نبني منتجات", "رقمية تنمّي", "أعمالك"],
  },
  text: {
    en: "646 designs, builds and launches websites, web platforms, mobile apps and business systems — from the first idea to launch day and beyond.",
    ar: "في 646 نصمّم ونبني ونطلق المواقع والمنصات الإلكترونية وتطبيقات الجوال وأنظمة إدارة الأعمال — من الفكرة الأولى حتى الإطلاق وما بعده.",
  },
  primary: { en: "Get a free consultation", ar: "احصل على استشارة مجانية" },
  secondary: { en: "Explore our work", ar: "شاهد أعمالنا" },
};

export const stats = [
  { value: 2, label: { en: "Flagship products", ar: "منتجات رئيسية" } },
  {
    value: 3,
    label: { en: "Platforms: Web, Android & iOS", ar: "منصات: الويب وأندرويد وآيفون" },
  },
  { value: 24, suffix: "/7", label: { en: "Support & monitoring", ar: "دعم ومتابعة" } },
  {
    value: 100,
    suffix: "%",
    label: { en: "Source code ownership for you", ar: "ملكية الكود المصدري لك" },
  },
];

export const services = [
  {
    key: "web",
    title: { en: "Web Development", ar: "تطوير المواقع والمنصات" },
    text: {
      en: "Corporate websites and large web platforms that load fast, rank on Google and scale with your business.",
      ar: "مواقع للشركات ومنصات ويب كبيرة سريعة التحميل، متوافقة مع محركات البحث وقابلة للتوسع مع نمو أعمالك.",
    },
    points: {
      en: ["Web platforms", "Corporate sites", "SEO-ready"],
      ar: ["منصات ويب", "مواقع شركات", "متوافقة مع SEO"],
    },
  },
  {
    key: "mobile",
    title: { en: "Mobile App Development", ar: "تطوير تطبيقات الجوال" },
    text: {
      en: "High-quality apps for Android and iOS from one codebase, with fast performance, clean design and full Arabic support.",
      ar: "تطبيقات أندرويد وآيفون بجودة عالية من كود واحد، بأداء سريع وتصميم أنيق ودعم كامل للغة العربية.",
    },
    points: {
      en: ["Android & iOS", "Cross-platform", "Store publishing"],
      ar: ["أندرويد وآيفون", "متعددة المنصات", "النشر على المتاجر"],
    },
  },
  {
    key: "ecommerce",
    title: { en: "E-commerce Solutions", ar: "حلول التجارة الإلكترونية" },
    text: {
      en: "Online stores, marketplaces and classifieds with carts, payments, order tracking and a dashboard for every seller.",
      ar: "متاجر وأسواق إلكترونية ومنصات إعلانات بسلة مشتريات ودفع وتتبع للطلبات ولوحة تحكم لكل تاجر.",
    },
    points: {
      en: ["Marketplaces", "Payments", "Classifieds"],
      ar: ["أسواق إلكترونية", "بوابات دفع", "إعلانات مبوبة"],
    },
  },
  {
    key: "business",
    title: { en: "Business Management Systems", ar: "أنظمة إدارة الأعمال" },
    text: {
      en: "Admin dashboards and internal systems that manage orders, inventory, staff, bookings and reports in one place.",
      ar: "لوحات تحكم وأنظمة داخلية تدير الطلبات والمخزون والموظفين والحجوزات والتقارير من مكان واحد.",
    },
    points: {
      en: ["Dashboards", "Inventory", "Reports"],
      ar: ["لوحات تحكم", "مخزون", "تقارير"],
    },
  },
  {
    key: "custom",
    title: { en: "Custom Software & SaaS", ar: "برمجيات مخصصة و SaaS" },
    text: {
      en: "Software shaped around how your company works — website builders, SaaS products, booking platforms and more.",
      ar: "برمجيات مصممة حول طريقة عمل شركتك — منصات إنشاء المواقع، منتجات SaaS، منصات حجز وغيرها.",
    },
    points: {
      en: ["SaaS", "Website builders", "Integrations"],
      ar: ["SaaS", "منصات إنشاء مواقع", "ربط الأنظمة"],
    },
  },
  {
    key: "support",
    title: { en: "Maintenance & Support", ar: "الصيانة والدعم الفني" },
    text: {
      en: "We keep your product fast and secure after launch — updates, new features, monitoring and new releases.",
      ar: "نحافظ على منتجك سريعًا وآمنًا بعد الإطلاق — تحديثات وميزات جديدة ومتابعة مستمرة وإصدارات جديدة.",
    },
    points: {
      en: ["Updates", "New features", "Monitoring"],
      ar: ["تحديثات", "ميزات جديدة", "متابعة"],
    },
  },
];

export const industries = [
  { en: "Website builders", ar: "منصات إنشاء المواقع" },
  { en: "E-commerce", ar: "التجارة الإلكترونية" },
  { en: "Classifieds & marketplaces", ar: "الإعلانات والأسواق" },
  { en: "Real estate", ar: "العقارات" },
  { en: "Cars", ar: "السيارات" },
  { en: "Business systems", ar: "أنظمة الأعمال" },
  { en: "Startups & SaaS", ar: "الشركات الناشئة و SaaS" },
  { en: "Services", ar: "الخدمات" },
];

export const process = [
  {
    title: { en: "Discovery", ar: "الاكتشاف" },
    text: { en: "We learn your business, your users and your goals.", ar: "نفهم نشاطك وعملاءك وأهدافك." },
  },
  {
    title: { en: "Planning", ar: "التخطيط" },
    text: { en: "A clear scope, timeline and fixed quote you can trust.", ar: "نطاق عمل وجدول زمني وعرض سعر واضح." },
  },
  {
    title: { en: "Design", ar: "التصميم" },
    text: { en: "Screens and flows you approve before a line of code.", ar: "شاشات ورحلة مستخدم توافق عليها قبل البرمجة." },
  },
  {
    title: { en: "Development", ar: "التطوير" },
    text: { en: "Clean, scalable code with weekly progress updates.", ar: "كود نظيف وقابل للتوسع مع تحديثات أسبوعية." },
  },
  {
    title: { en: "Testing", ar: "الاختبار" },
    text: { en: "Every feature tested on real devices and browsers.", ar: "نختبر كل ميزة على أجهزة ومتصفحات حقيقية." },
  },
  {
    title: { en: "Launch", ar: "الإطلاق" },
    text: { en: "We publish to the web, Google Play and the App Store.", ar: "ننشر على الويب ومتاجر التطبيقات." },
  },
  {
    title: { en: "Support", ar: "الدعم" },
    text: { en: "Updates, new features and growth after launch.", ar: "تحديثات وميزات جديدة ونمو بعد الإطلاق." },
  },
];

export const whyUs = [
  {
    title: { en: "Products, not just projects", ar: "منتجات لا مجرد مشاريع" },
    text: {
      en: "We build and run our own products like Sell Max and Ard w Talab Qatar, so we know what it takes to grow one.",
      ar: "نبني ونشغّل منتجاتنا الخاصة مثل سيل ماكس وعرض وطلب قطر، لذلك نعرف ما يحتاجه المنتج لينمو.",
    },
  },
  {
    title: { en: "Arabic-first experience", ar: "تجربة عربية أولًا" },
    text: {
      en: "Right-to-left interfaces that feel natural to customers in the Gulf and the Arab world.",
      ar: "واجهات من اليمين لليسار يشعر عملاؤك في الخليج والعالم العربي بأنها صُممت لهم.",
    },
  },
  {
    title: { en: "Built to scale", ar: "مبنية للتوسع" },
    text: {
      en: "Clean architecture and tested code that grows with your business instead of slowing it down.",
      ar: "بنية نظيفة وكود مُختبَر ينمو مع أعمالك بدل أن يبطئها.",
    },
  },
  {
    title: { en: "One team, idea to launch", ar: "فريق واحد من الفكرة للإطلاق" },
    text: {
      en: "Design, web, apps, dashboards, integrations and publishing — no juggling vendors.",
      ar: "تصميم ومواقع وتطبيقات ولوحات تحكم وربط بالأنظمة ونشر — بدون تعدد الموردين.",
    },
  },
  {
    title: { en: "Clear and on time", ar: "وضوح والتزام بالمواعيد" },
    text: {
      en: "A fixed scope, weekly updates and a delivery date you can plan around.",
      ar: "نطاق عمل محدد وتحديثات أسبوعية وموعد تسليم يمكنك الاعتماد عليه.",
    },
  },
  {
    title: { en: "Your code, your data", ar: "الكود والبيانات ملكك" },
    text: {
      en: "We sign an NDA before we start, and you own the full source code at the end.",
      ar: "نوقّع اتفاقية سرية قبل البدء، وتستلم الكود المصدري كاملًا في النهاية.",
    },
  },
];

export const about = {
  eyebrow: { en: "Who we are", ar: "من نحن" },
  title: { en: "646 For Software Solutions", ar: "646 للحلول البرمجية" },
  role: { en: "Engineering · Design · Product", ar: "هندسة · تصميم · منتجات" },
  text: {
    en: "646 is a software company that turns ideas into working digital products. We design, engineer and run web platforms and apps — and we build our own products too, so every client gets a team that thinks like a product owner.",
    ar: "646 شركة برمجيات تحوّل الأفكار إلى منتجات رقمية تعمل فعلًا. نصمّم ونطوّر ونشغّل المنصات والتطبيقات — ونبني منتجاتنا الخاصة أيضًا، ليحصل كل عميل على فريق يفكر كصاحب منتج.",
  },
  teamTitle: { en: "A specialist team for every project", ar: "فريق متخصص حسب كل مشروع" },
  teamText: {
    en: "Developers, designers and testers chosen for each project, so your product gets exactly the expertise it needs.",
    ar: "مطورون ومصممون ومختبرون نختارهم حسب احتياجات كل مشروع، ليحصل مشروعك على الخبرة المناسبة تمامًا.",
  },
};

export const tech = [
  "Laravel",
  "PHP",
  "React",
  "Vue.js",
  "Flutter",
  "MySQL",
  "REST APIs",
  "Payment gateways",
  "Push notifications",
  "Admin dashboards",
  "Clean Architecture",
  "CI/CD",
];

export const faq = [
  {
    q: { en: "How much does a project cost?", ar: "كم تكلفة المشروع؟" },
    a: {
      en: "It depends on the features and platforms. Tell us about your idea and we will send a clear, fixed quote — the consultation is free.",
      ar: "تعتمد التكلفة على المزايا والمنصات المطلوبة. أخبرنا بفكرتك ونرسل لك عرض سعر واضحًا ومحددًا — والاستشارة مجانية.",
    },
  },
  {
    q: { en: "How long does it take?", ar: "كم يستغرق تنفيذ المشروع؟" },
    a: {
      en: "Most first versions launch in a few months. After the discovery call you get a timeline with clear milestones.",
      ar: "معظم الإصدارات الأولى تُطلق خلال أشهر قليلة. بعد جلسة الاكتشاف تحصل على جدول زمني بمراحل واضحة.",
    },
  },
  {
    q: { en: "Do you build websites and apps?", ar: "هل تبنون مواقع وتطبيقات معًا؟" },
    a: {
      en: "Yes. We build web platforms, Android and iOS apps and the dashboards that run them — as one connected product.",
      ar: "نعم. نبني منصات الويب وتطبيقات أندرويد وآيفون ولوحات التحكم التي تديرها — كمنتج واحد مترابط.",
    },
  },
  {
    q: { en: "Will I own the source code?", ar: "هل أمتلك الكود المصدري؟" },
    a: {
      en: "Yes. The full source code, design files and accounts belong to you.",
      ar: "نعم. الكود المصدري كاملًا وملفات التصميم والحسابات ملك لك.",
    },
  },
  {
    q: { en: "Do you sign an NDA?", ar: "هل توقعون اتفاقية سرية؟" },
    a: { en: "Yes, before we discuss the details of your idea.", ar: "نعم، قبل مناقشة تفاصيل فكرتك." },
  },
  {
    q: { en: "What happens after launch?", ar: "ماذا بعد الإطلاق؟" },
    a: {
      en: "We offer maintenance and support plans: updates, fixes, new features and new releases.",
      ar: "نقدم باقات صيانة ودعم: تحديثات وإصلاحات وميزات جديدة وإصدارات جديدة.",
    },
  },
];

export const contactForm = {
  types: [
    { en: "Website / web platform", ar: "موقع / منصة ويب" },
    { en: "Mobile app", ar: "تطبيق جوال" },
    { en: "E-commerce", ar: "تجارة إلكترونية" },
    { en: "Management system", ar: "نظام إدارة" },
    { en: "Maintenance", ar: "صيانة وتطوير" },
    { en: "Other", ar: "أخرى" },
  ],
  budgets: [
    { en: "Under $5,000", ar: "أقل من 5,000$" },
    { en: "$5,000 – $15,000", ar: "5,000$ – 15,000$" },
    { en: "$15,000 – $30,000", ar: "15,000$ – 30,000$" },
    { en: "Over $30,000", ar: "أكثر من 30,000$" },
    { en: "Not sure yet", ar: "غير محدد بعد" },
  ],
  countries: [
    { en: "Qatar", ar: "قطر" },
    { en: "Saudi Arabia", ar: "السعودية" },
    { en: "UAE", ar: "الإمارات" },
    { en: "Kuwait", ar: "الكويت" },
    { en: "Bahrain", ar: "البحرين" },
    { en: "Oman", ar: "عُمان" },
    { en: "Egypt", ar: "مصر" },
    { en: "Other", ar: "دولة أخرى" },
  ],
};
