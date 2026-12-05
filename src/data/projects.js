// ─────────────────────────────────────────────────────────────
// Portfolio projects. Every text field is bilingual { ar, en }.
// `cover` and `screens` take image URLs. While they are empty the site
// draws a built-in mock UI (`mock`: "web" | "app") so the page never looks empty.
// Later this list comes from the dashboard API with the same shape.
// ⚠️ Details are draft copy until the real project details are sent.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: "sell-max",
    name: { en: "Sell Max", ar: "سيل ماكس" },
    category: { en: "Website builder", ar: "منصة إنشاء المواقع" },
    tagline: {
      en: "Launch your website and online store in minutes.",
      ar: "أطلق موقعك ومتجرك الإلكتروني في دقائق.",
    },
    challenge: {
      en: "Small businesses needed a professional website and online store without hiring developers, paying high costs or waiting for weeks.",
      ar: "احتاجت المشاريع الصغيرة إلى موقع ومتجر إلكتروني احترافي دون توظيف مبرمجين أو دفع تكاليف عالية أو الانتظار لأسابيع.",
    },
    description: {
      en: "Sell Max is a platform for building websites and online stores without code. Merchants pick a ready template, customise it with a visual editor, add products and categories, connect payment and shipping, link their own domain and manage orders and customers from one dashboard — in a fast, fully Arabic experience.",
      ar: "سيل ماكس منصة لإنشاء المواقع والمتاجر الإلكترونية بدون برمجة. يختار التاجر قالبًا جاهزًا، ويعدّله بمحرر مرئي، ويضيف منتجاته وأقسامه، ويربط الدفع والشحن، ويربط نطاقه الخاص، ويدير الطلبات والعملاء من لوحة تحكم واحدة — في تجربة عربية سريعة بالكامل.",
    },
    features: [
      {
        title: { en: "Ready templates", ar: "قوالب جاهزة" },
        text: {
          en: "Professional templates for every kind of business, ready to publish in minutes.",
          ar: "قوالب احترافية لكل أنواع الأنشطة، جاهزة للنشر خلال دقائق.",
        },
      },
      {
        title: { en: "Visual editor", ar: "محرر مرئي" },
        text: {
          en: "Edit sections, colours, text and images by dragging and dropping — no code.",
          ar: "عدّل الأقسام والألوان والنصوص والصور بالسحب والإفلات — بدون كود.",
        },
      },
      {
        title: { en: "Products & orders", ar: "المنتجات والطلبات" },
        text: {
          en: "Add products, variants and stock, then follow every order from payment to delivery.",
          ar: "أضف المنتجات وخياراتها والمخزون، وتابع كل طلب من الدفع حتى التوصيل.",
        },
      },
      {
        title: { en: "Payments & shipping", ar: "الدفع والشحن" },
        text: {
          en: "Online payment gateways, cash on delivery and shipping zones out of the box.",
          ar: "بوابات دفع إلكتروني والدفع عند الاستلام ومناطق الشحن جاهزة مباشرة.",
        },
      },
      {
        title: { en: "Domain & SEO", ar: "النطاق وتحسين الظهور" },
        text: {
          en: "Connect your own domain with SSL, and fine-tune titles and links for Google.",
          ar: "اربط نطاقك الخاص مع شهادة SSL، وحسّن العناوين والروابط لمحركات البحث.",
        },
      },
      {
        title: { en: "Sales dashboard", ar: "لوحة المبيعات" },
        text: {
          en: "Sales, visitors, best sellers and customers in clear live reports.",
          ar: "المبيعات والزيارات والأكثر مبيعًا والعملاء في تقارير مباشرة وواضحة.",
        },
      },
    ],
    tech: ["Laravel", "PHP", "React", "MySQL", "REST APIs", "Payment gateways", "SEO", "RTL / Arabic"],
    platforms: { en: "Web", ar: "الويب" },
    services: { en: "Product · Design · Development", ar: "منتج · تصميم · تطوير" },
    status: "live", // "live" | "development"
    color: "#c2253f",
    mock: "web",
    url: "", // TODO: live website link
    googlePlay: "",
    appStore: "",
    cover: "",
    screens: [],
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
