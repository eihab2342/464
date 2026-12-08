// ─────────────────────────────────────────────────────────────
// Our work (products built and run by 646). Every text field is bilingual { ar, en }.
// `screens` are the product screenshots, `gallery` extra brand visuals.
// If `screens` is empty the site draws a built-in mock (`mock`: "web" | "app").
// Later this list comes from the dashboard API with the same shape.
// ─────────────────────────────────────────────────────────────

export const companies = [
  {
    slug: "ard-w-talab-qatar",
    name: { en: "Ard w Talab Qatar", ar: "عرض وطلب قطر" },
    logo: "/projects/ard-w-talab-qatar/logo.png",
    sector: { en: "Classifieds marketplace", ar: "سوق إعلانات مبوبة" },
    tagline: {
      en: "Qatar's marketplace to post, find and ask for anything.",
      ar: "سوق قطر لعرض أي شيء وطلبه والعثور عليه.",
    },
    about: {
      en: "Ard w Talab Qatar is a classifieds marketplace that brings buyers, sellers and businesses in Qatar together in one app. People post what they sell or rent, ask for what they need, browse categories from property to vehicles, chat and make price offers directly — while businesses build their presence with stories, banners and ad packages.",
      ar: "عرض وطلب قطر سوق للإعلانات المبوبة يجمع المشترين والبائعين والشركات في قطر داخل تطبيق واحد. ينشر الناس ما يبيعونه أو يؤجرونه، ويطلبون ما يحتاجونه، ويتصفحون الأقسام من العقارات إلى المركبات، ويتحاورون ويقدّمون عروض الأسعار مباشرة — بينما تبني الشركات حضورها عبر الحالات والبانرات وباقات الإعلانات.",
    },
    highlights: [
      { en: "Offers & requests", ar: "عروض وطلبات" },
      { en: "Business stories", ar: "حالات الشركات" },
      { en: "Loyalty rewards", ar: "مكافآت الولاء" },
    ],
    offering: [
      {
        title: { en: "Offers & requests", ar: "عروض وطلبات" },
        text: {
          en: "Post what you sell or rent, or tell sellers exactly what you are looking for.",
          ar: "انشر ما تبيعه أو تؤجره، أو أخبر البائعين بما تبحث عنه بالضبط.",
        },
      },
      {
        title: { en: "Categories for everything", ar: "أقسام لكل شيء" },
        text: {
          en: "Business & property, vehicles, retail and more — with rentals, sales, land and freelance.",
          ar: "الأعمال والعقارات والمركبات والتجزئة وغيرها — إيجار وبيع وأراضٍ وأعمال حرة.",
        },
      },
      {
        title: { en: "Business stories", ar: "حالات الشركات" },
        text: {
          en: "Real-estate companies and stores share statuses that appear at the top of the app.",
          ar: "تنشر شركات العقارات والمتاجر حالات تظهر في أعلى التطبيق.",
        },
      },
      {
        title: { en: "Chat & price offers", ar: "محادثة وعروض أسعار" },
        text: {
          en: "Talk to the advertiser about a listing and send your own price offer in the chat.",
          ar: "تحدّث مع المعلن عن الإعلان وأرسل عرض السعر الخاص بك داخل المحادثة.",
        },
      },
      {
        title: { en: "Loyalty & ad packages", ar: "الولاء وباقات الإعلانات" },
        text: {
          en: "Earn points for every ad and a reward at the target, or boost reach with ad packages.",
          ar: "اكسب نقطة مع كل إعلان ومكافأة عند الوصول للهدف، أو وسّع انتشارك بباقات الإعلانات.",
        },
      },
      {
        title: { en: "Banners & promotion", ar: "بانرات وترويج" },
        text: {
          en: "Featured banners on the home page and across the app for businesses that want to stand out.",
          ar: "بانرات مميزة في الصفحة الرئيسية وباقي التطبيق للشركات التي تريد التميّز.",
        },
      },
    ],
    market: { en: "Qatar", ar: "قطر" },
    platforms: { en: "Android · iOS", ar: "أندرويد · آيفون" },
    color: "#8a1538",
    mock: "app",
    url: "", // TODO: website / store links
    googlePlay: "",
    appStore: "",
    cover: "",
    screens: [
      "/projects/ard-w-talab-qatar/1-home.webp",
      "/projects/ard-w-talab-qatar/2-my-ads.webp",
      "/projects/ard-w-talab-qatar/3-chat.webp",
    ],
    gallery: [],
  },
  {
    slug: "salemax",
    name: { en: "SaleMax", ar: "سيل ماكس" },
    logo: "/projects/salemax/logo.png",
    mark: "/projects/salemax/mark.png",
    sector: { en: "Websites & mobile apps", ar: "تطوير المواقع والتطبيقات" },
    tagline: {
      en: "Websites. Mobile apps. One focus: your project.",
      ar: "مواقع إلكترونية. تطبيقات موبايل. هدف واحد: نجاح مشروعك.",
    },
    about: {
      en: "SaleMax designs and develops websites and mobile apps — from business websites and online stores to iPhone and Android apps. It takes each idea from the first conversation to launch: understanding the business, designing the experience, building and connecting it, then launching with room to grow.",
      ar: "سيل ماكس تصمّم وتطوّر المواقع الإلكترونية وتطبيقات الموبايل — من مواقع الشركات والمتاجر الإلكترونية إلى تطبيقات آيفون وأندرويد. تأخذ كل فكرة من أول حديث حتى الإطلاق: فهم النشاط، ثم تصميم التجربة، ثم التطوير والربط، ثم الإطلاق مع مساحة للنمو.",
    },
    highlights: [
      { en: "Websites", ar: "مواقع إلكترونية" },
      { en: "iPhone & Android apps", ar: "تطبيقات آيفون وأندرويد" },
      { en: "Idea to launch", ar: "من الفكرة للإطلاق" },
    ],
    offering: [
      {
        title: { en: "Website design & development", ar: "تصميم وتطوير المواقع" },
        text: {
          en: "Company websites, online stores and platforms that present the business clearly.",
          ar: "مواقع شركات ومتاجر ومنصات تعرض النشاط بوضوح وتسهّل وصول العميل للخدمة.",
        },
      },
      {
        title: { en: "Mobile app development", ar: "تطوير تطبيقات الموبايل" },
        text: {
          en: "iPhone and Android apps for shopping, booking, delivery and services.",
          ar: "تطبيقات آيفون وأندرويد للتسوق والحجز والتوصيل والخدمات.",
        },
      },
      {
        title: { en: "Arabic & English experiences", ar: "تجربة بالعربي والإنجليزي" },
        text: {
          en: "Right-to-left aware interfaces that work on mobile, tablet and desktop.",
          ar: "واجهات تراعي اتجاه الكتابة وتعمل على الموبايل والتابلت والكمبيوتر.",
        },
      },
      {
        title: { en: "Connected features", ar: "وظائف متكاملة" },
        text: {
          en: "Online payments, bookings, delivery, WhatsApp, order management and reports.",
          ar: "الدفع الإلكتروني والحجوزات والتوصيل وواتساب وإدارة الطلبات والتقارير.",
        },
      },
      {
        title: { en: "A clear journey", ar: "رحلة واضحة" },
        text: {
          en: "Four stages — idea, experience, build, launch — with a clear scope from day one.",
          ar: "أربع مراحل — الفكرة، التجربة، التطوير، الإطلاق — بنطاق واضح من اليوم الأول.",
        },
      },
    ],
    market: { en: "Qatar", ar: "قطر" },
    platforms: { en: "Web · Android · iOS", ar: "الويب · أندرويد · آيفون" },
    color: "#d10a3c",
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
    gallery: [
      "/projects/salemax/banner-web.webp",
      "/projects/salemax/banner-delivery.webp",
      "/projects/salemax/banner-android.webp",
      "/projects/salemax/banner-ebook.webp",
      "/projects/salemax/banner-web-ar.webp",
      "/projects/salemax/banner-mobile-ar.webp",
    ],
  },
];

export const getCompany = (slug) => companies.find((c) => c.slug === (slug === "sell-max" ? "salemax" : slug));
