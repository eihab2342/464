// ─────────────────────────────────────────────────────────────
// Portfolio projects. Every text field is bilingual { ar, en }.
// `cover` and `screens` take image URLs. While they are empty the site
// draws a built-in mock UI (`mock`: "web" | "app") so the page never looks empty.
// Later this list comes from the dashboard API with the same shape.
// ⚠️ Details are draft copy until the real project details are sent.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: "salemax",
    name: { en: "SaleMax", ar: "سيل ماكس" },
    category: { en: "Web & app development", ar: "تطوير المواقع والتطبيقات" },
    tagline: {
      en: "Websites. Mobile apps. One focus: your project.",
      ar: "مواقع إلكترونية. تطبيقات موبايل. هدف واحد: نجاح مشروعك.",
    },
    challenge: {
      en: "SaleMax needed a website that explains its web and mobile services clearly, shows its work and turns visitors into real project requests — in Arabic and English.",
      ar: "احتاجت SaleMax إلى موقع يشرح خدمات تطوير المواقع والتطبيقات بوضوح، ويعرض أعمالها، ويحوّل الزوار إلى طلبات مشاريع حقيقية — بالعربية والإنجليزية.",
    },
    description: {
      en: "SaleMax designs and develops websites and mobile apps — from business websites and online stores to iPhone and Android apps. We built its bilingual website: clear service pages for web and mobile, a portfolio section, a step-by-step journey from idea to launch, an interactive builder where visitors pick the features they need (payments, bookings, delivery, WhatsApp, orders, reports) and send them as a project request, and a quick quote request on every page.",
      ar: "سيل ماكس تصمّم وتطوّر المواقع الإلكترونية وتطبيقات الموبايل — من مواقع الشركات والمتاجر الإلكترونية إلى تطبيقات iPhone وAndroid. بنينا موقعها بلغتين: صفحات خدمات واضحة للمواقع والتطبيقات، وقسم للأعمال، ورحلة خطوة بخطوة من الفكرة حتى الإطلاق، وأداة تفاعلية يختار فيها الزائر الوظائف التي يحتاجها (الدفع، الحجوزات، التوصيل، واتساب، الطلبات، التقارير) ويرسلها كطلب مشروع، مع طلب عرض سعر سريع من أي صفحة.",
    },
    features: [
      {
        title: { en: "Arabic & English", ar: "عربي وإنجليزي" },
        text: {
          en: "A full bilingual experience with right-to-left layouts and a one-tap language switch.",
          ar: "تجربة كاملة بلغتين مع واجهات من اليمين لليسار وتبديل اللغة بلمسة.",
        },
      },
      {
        title: { en: "Web & mobile services", ar: "خدمات المواقع والتطبيقات" },
        text: {
          en: "Dedicated pages for website development and mobile app development, each with its own solutions.",
          ar: "صفحات مخصصة لتطوير المواقع وتطوير تطبيقات الموبايل، لكل منها حلولها.",
        },
      },
      {
        title: { en: "Project builder", ar: "ركّب تصور مشروعك" },
        text: {
          en: "Visitors pick features like payments, bookings and delivery, watch their project take shape and send it to the team.",
          ar: "يختار الزائر وظائف مثل الدفع والحجوزات والتوصيل، ويرى تصور مشروعه يتكوّن أمامه، ثم يرسله للفريق.",
        },
      },
      {
        title: { en: "Idea-to-launch journey", ar: "رحلة من الفكرة للإطلاق" },
        text: {
          en: "An interactive four-step timeline that shows how an idea becomes a working product.",
          ar: "خط زمني تفاعلي من أربع مراحل يوضح كيف تتحول الفكرة إلى منتج يعمل.",
        },
      },
      {
        title: { en: "Portfolio showcase", ar: "عرض الأعمال" },
        text: {
          en: "Project cards with details and screens, including Ard w Talab Qatar.",
          ar: "بطاقات للمشاريع بتفاصيلها وشاشاتها، ومنها عرض وطلب قطر.",
        },
      },
      {
        title: { en: "Quote requests", ar: "طلب عرض سعر" },
        text: {
          en: "A clear call to discuss a project or request a quote from every section of the site.",
          ar: "دعوة واضحة لمناقشة المشروع أو طلب عرض سعر من كل أقسام الموقع.",
        },
      },
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel", "Responsive", "RTL / Arabic", "SEO"],
    platforms: { en: "Web", ar: "الويب" },
    services: { en: "Design · Development · Launch", ar: "تصميم · تطوير · إطلاق" },
    status: "live", // "live" | "development"
    color: "#e0144c",
    mock: "web",
    url: "https://salemax.vercel.app/",
    googlePlay: "",
    appStore: "",
    cover: "",
    screens: [
      "/projects/salemax/1-home.webp",
      "/projects/salemax/2-services.webp",
      "/projects/salemax/3-core-services.webp",
      "/projects/salemax/4-journey.webp",
    ],
  },
  {
    slug: "ard-w-talab-qatar",
    name: { en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" },
    category: { en: "Classifieds marketplace", ar: "سوق إعلانات مبوبة" },
    tagline: {
      en: "Everything to sell, buy or request in Qatar — in one place.",
      ar: "كل ما تريد بيعه أو شراءه أو طلبه في قطر — في مكان واحد.",
    },
    challenge: {
      en: "Buyers and sellers in Qatar were scattered across social media groups, with no organised place to post an offer or ask for what they need.",
      ar: "كان البائعون والمشترون في قطر متفرقين بين مجموعات التواصل الاجتماعي، دون مكان منظم لنشر عرض أو طلب ما يحتاجونه.",
    },
    description: {
      en: "Ard w Talab Qatar is a classifieds marketplace that connects people across Qatar. Users post offers for what they sell or rent and requests for what they need, browse categories from cars and real estate to electronics and services, filter by area and price, chat with the advertiser, save favourites and promote their ads — while the team runs everything from an admin dashboard.",
      ar: "عرض وطلب قطر سوق إعلانات مبوبة يجمع الناس في قطر. ينشر المستخدم عرضًا لما يبيعه أو يؤجره وطلبًا لما يحتاجه، ويتصفح الأقسام من السيارات والعقارات إلى الإلكترونيات والخدمات، ويفلتر حسب المنطقة والسعر، ويتواصل مع المعلن، ويحفظ المفضلة، ويميّز إعلاناته — بينما يدير الفريق كل شيء من لوحة تحكم.",
    },
    features: [
      {
        title: { en: "Offers & requests", ar: "عروض وطلبات" },
        text: {
          en: "Post what you sell or rent, or tell sellers exactly what you are looking for.",
          ar: "انشر ما تبيعه أو تؤجره، أو أخبر البائعين بما تبحث عنه بالضبط.",
        },
      },
      {
        title: { en: "Categories & search", ar: "الأقسام والبحث" },
        text: {
          en: "Cars, real estate, electronics, furniture, jobs and services with smart search.",
          ar: "سيارات وعقارات وإلكترونيات وأثاث ووظائف وخدمات مع بحث ذكي.",
        },
      },
      {
        title: { en: "Area & price filters", ar: "فلترة بالمنطقة والسعر" },
        text: {
          en: "Find ads near you across Qatar's areas and within your budget.",
          ar: "اعثر على الإعلانات القريبة منك في مناطق قطر وضمن ميزانيتك.",
        },
      },
      {
        title: { en: "Chat & call", ar: "محادثة واتصال" },
        text: {
          en: "Message the advertiser in the app, call or continue on WhatsApp.",
          ar: "راسل المعلن داخل التطبيق أو اتصل به أو أكمل عبر واتساب.",
        },
      },
      {
        title: { en: "Featured ads", ar: "إعلانات مميزة" },
        text: {
          en: "Promote an ad to the top of its category and reach more people.",
          ar: "ميّز إعلانك ليظهر في أعلى القسم ويصل إلى عدد أكبر من الناس.",
        },
      },
      {
        title: { en: "Admin dashboard", ar: "لوحة تحكم الإدارة" },
        text: {
          en: "Review ads, manage users, categories and reports from one place.",
          ar: "مراجعة الإعلانات وإدارة المستخدمين والأقسام والبلاغات من مكان واحد.",
        },
      },
    ],
    tech: ["Flutter", "Laravel", "MySQL", "REST APIs", "Firebase", "Push notifications", "Google Maps", "RTL / Arabic"],
    platforms: { en: "Android · iOS · Web", ar: "أندرويد · آيفون · الويب" },
    services: { en: "Design · Development · Launch", ar: "تصميم · تطوير · نشر" },
    status: "live",
    color: "#8a1538",
    mock: "app",
    url: "", // TODO
    googlePlay: "", // TODO
    appStore: "", // TODO
    cover: "",
    screens: [
      "/projects/ard-w-talab-qatar/1-home.webp",
      "/projects/ard-w-talab-qatar/2-my-ads.webp",
      "/projects/ard-w-talab-qatar/3-chat.webp",
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
