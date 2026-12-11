/* =========================================================
   config.js — ملف الإعدادات المركزي للبورتفوليو
   كل المحتوى يُعدَّل من هنا فقط (شهادات / معرض / مشاريع)
   ========================================================= */

/* مسار صورة بديلة عند غياب أي صورة (SVG مدمج) */
const PLACEHOLDER_IMG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>" +
  "<rect width='800' height='600' fill='#0b0e17'/>" +
  "<rect x='16' y='16' width='768' height='568' rx='18' fill='none' stroke='#3b82f6' stroke-opacity='0.35' stroke-width='2' stroke-dasharray='10 8'/>" +
  "<circle cx='400' cy='255' r='56' fill='#3b82f6' fill-opacity='0.15'/>" +
  "<path d='M371 277 l21 -36 14 22 10 -14 14 28 z' fill='#60a5fa' opacity='0.9'/>" +
  "<text x='400' y='372' font-family='Cairo, Arial, sans-serif' font-size='26' fill='#9ca3af' text-anchor='middle'>No Image</text>" +
  "</svg>"
);

const CONFIG = {

  /* ---------- ملف CV ---------- */
  cv: {
    file: "assets/cv/4-Ahmed-Mahmoud-CV.pdf",
    downloadName: "Ahmed-Mahmoud-CV.pdf"
  },

  /* ---------- كلمات Typewriter ---------- */
  typewriter: {
    ar: ["طالب BIS", "UI/UX Designer", "Data Analyst", "Web Developer"],
    en: ["BIS Student", "UI/UX Designer", "Data Analyst", "Web Developer"]
  },

  /* ---------- المشاريع ---------- */
  projects: [
    {
      icon: "fas fa-book-open",
      image: "assets/images/projects/moqarrarati-shot.svg",
      title: { ar: "مقرراتي الدراسية — منصة مقررات الجامعة", en: "Moqarrarati — University Courses Platform" },
      description: {
        ar: "مشروع Full-Stack: منصة مقرراتي الدراسية اللي بستعملها في الكلية، فيها 5 مقررات و9 دكاترة و106 ملف ومحتوى — PDF وعروض تقديمية وتسجيلات صوتية وفيديوهات وروابط لصفحات المقررات على بوابة الجامعة. كل مقرر له صفحة فيها الوصف والدكاترة وعدد المسجلين، وقايمة محتوى بتنزّل منها الملفات، وزرار ملخص بيطلع أهم الجمل والعناوين من نص الملف نفسه، واختبارات بتوقيت ونتيجة وعدد محاولات محدد، وخطة مذاكرة بمواعيد، وصفحة نتائجي اللي بتتسجل تلقائي. الدخول بكود الطالب وكلمة السر، وفيه لوحة تحكم للمشرف تدير المقررات والدكاترة والاختبارات والطلاب والإعلانات، والواجهة عربي من اليمين للشمال ومتوافقة مع الموبايل.",
        en: "Full-stack project: the course platform I actually use for my college semester, with 5 courses, 9 professors and 106 items of content — PDFs, slide decks, audio recordings, videos and links to each course's page on the university portal. Every course has its own page with the description, the professors and the enrolment count, a content list you can download from, a summary button that pulls the key sentences and headings out of the file's own text, timed quizzes with a pass mark and a capped number of attempts, a study plan with scheduled sessions, and a results page that logs every attempt. Students sign in with their university code and a password, and an admin panel manages courses, professors, quizzes, students and announcements. Fully right-to-left Arabic and mobile-friendly."
      },
      tags: ["Node.js", "Express", "SQLite", "REST API", "PDF Summaries", "RTL"],
      link: "https://moqarrarati-five.vercel.app"
    },
    {
      icon: "fas fa-utensils",
      image: "assets/images/projects/stars-restaurant-shot.svg",
      title: { ar: "مطعم النجوم — موقع مأكولات بحرية", en: "Stars Restaurant — Seafood Restaurant Website" },
      description: {
        ar: "مشروع تطوير ويب: موقع كامل لمطعم مأكولات بحرية من عشر صفحات، فيه المنيو وصواني العزومات والعروض ومعرض الصور وحجز الطاولات والطلب مع تتبع الطلب والأسئلة الشائعة والتواصل، ولوحة تحكم، وسلة مشتريات بعدّاد في شريط التنقل. الواجهة عربية من اليمين للشمال ومتوافقة مع الموبايل، وبيانات الأطباق والعروض والتقييمات مجمّعة في ملف إعدادات واحد يسهّل التعديل.",
        en: "Web development project: a ten-page seafood restaurant site with menu, party trays, offers, photo gallery, table reservations, online ordering with order tracking, FAQ, contact and an admin dashboard, plus a shopping cart with a badge in the navbar. Fully right-to-left Arabic and mobile-friendly, with the dishes, offers and reviews kept in one config file so the content is easy to update."
      },
      tags: ["HTML", "CSS", "JavaScript", "RTL", "Cart & Orders", "Dashboard"],
      link: "https://alqtahmd075-sys.github.io/food/index.html"
    },
    {
      icon: "fas fa-prescription-bottle-medical",
      image: "assets/images/projects/pharmacy-shot.svg",
      title: { ar: "ALHADY Pharmacy — تطبيق توصيل الأدوية", en: "ALHADY Pharmacy — Medicine Delivery App" },
      description: {
        ar: "تطبيق ويب كامل لصيدلية الهادي بالعربي من اليمين للشمال ومصمم للموبايل أولًا: كتالوج فيه 84 منتج بصور حقيقية وأسعارهم بالجنيه على 7 أقسام، مع بحث وسلة وشراء لحد تأكيد الطلب ورقم طلب وتتبعه، ورفع روشتة، ودخول بحساب Google، ولوحة إدارة للطلبات والمنتجات والمخزون والروشتات. الواجهة HTML وCSS وJavaScript من غير أي فريمورك، والباك إند Express بواجهة REST API.",
        en: "A full web app for ALHADY Pharmacy in Arabic, right-to-left and built mobile-first: a real catalogue of 84 products with their own photos and EGP prices across 7 departments, plus search, a working cart and checkout through to order confirmation and tracking, prescription upload, Google sign-in, and an admin dashboard for orders, products, stock and prescriptions. Vanilla HTML, CSS and JavaScript on the front end, with an Express REST API behind it."
      },
      tags: ["JavaScript", "Express", "REST API", "RTL", "Cart & Checkout", "Admin Dashboard"],
      link: "https://alhady-pharmacy.vercel.app"
    },
    {
      icon: "fas fa-briefcase",
      image: "assets/images/projects/waziftak-shot.svg",
      title: { ar: "وظفتك — منصة توظيف مصرية", en: "WAZIFTAK — Egyptian Recruitment Platform" },
      description: {
        ar: "منصة توظيف مصرية: الوظائف المتاحة والشركات المسجلة، والتقديم على الوظيفة من الموقع، مع حساب للمستخدم. الواجهة عربي مع تبديل للإنجليزي.",
        en: "An Egyptian recruitment platform: available jobs and registered companies, applications from the site, and a user account. Arabic interface with an English toggle."
      },
      tags: ["HTML", "CSS", "JavaScript", "REST API", "RTL"],
      link: "https://waziftak.vercel.app"
    },
    {
      icon: "fas fa-chart-pie",
      image: "assets/images/projects/insightiq-shot.svg",
      title: { ar: "InsightIQ", en: "InsightIQ" },
      description: {
        ar: "مشروع Business Intelligence / تحليل بيانات بيركز على تحويل البيانات الخام للوحة معلومات واحدة واضحة تدعم اتخاذ القرار. الشغل بيبدأ بتنظيف البيانات وربط الجداول وبناء المقاييس، وبعدها لوحة فيها مؤشرات الأداء الرئيسية (KPI) للإيراد وعدد الطلبات ومتوسط السلة وتنبيهات المخزون، واتجاه الإيراد شهر بشهر، وتوزيع المبيعات على الأقسام، وحركة المخزون لكل فرع، مع فلاتر تفاعلية تخلي صاحب القرار يوصل للسبب ورا أي رقم في ثواني بدل تقارير ورقية.",
        en: "A business intelligence and data analysis project that turns raw data into one clear dashboard built for decisions. The work starts with cleaning and modelling the data and defining the measures, then a dashboard with KPI cards for revenue, orders, average basket and stock alerts, a month-by-month revenue trend, a sales split by category, stock movement per branch, and interactive filters that let a decision maker see the reason behind any number in seconds instead of reading static reports."
      },
      tags: ["Data Analysis", "Power BI", "Dashboards"],
      link: "https://insightiq-seven.vercel.app"
    },
    {
      icon: "fas fa-car-side",
      image: "assets/images/projects/elkot-automotive-shot.svg",
      title: { ar: "El Kot Automotive Palace — معرض سيارات فاخرة", en: "El Kot Automotive Palace — Luxury Car Dealership" },
      description: {
        ar: "مشروع Full-Stack: منصة كاملة لمعرض سيارات فاخرة بالعربي، فيها معرض بـ 12 عربية بفلاتر بحث وترتيب، وصفحة تفاصيل لكل عربية بمعرض صور والألوان والمواصفات، وسلة وشراء بـ 3 خطوات وأربع طرق دفع، وتتبع الطلب برقمه، وتسجيل دخول بـ JWT، ولوحة تحكم للأدمن لإدارة السيارات والطلبات والرسائل والعملاء. الواجهة HTML وCSS وJavaScript من غير أي فريمورك، والباك إند Node.js وExpress وقاعدة بيانات SQLite، ومتوافقة مع الموبايل وبالعربي من اليمين للشمال.",
        en: "Full-stack project: a complete luxury car dealership platform in Arabic, with a 12-car catalogue with search and sorting, a detail page per car with gallery, colours and specs, a three-step cart and checkout with four payment methods, order tracking by number, JWT authentication, and an admin dashboard for cars, orders, messages and customers. Vanilla HTML, CSS and JavaScript on the front end, Node.js, Express and SQLite on the back end, fully right-to-left and mobile-friendly."
      },
      tags: ["Node.js", "Express", "SQLite", "REST API", "JWT", "RTL"],
      link: "https://elkot-automotive-palace.vercel.app"
    },
    {
      icon: "fas fa-graduation-cap",
      image: "assets/images/projects/timebank-shot.svg",
      title: { ar: "بنك الوقت والمهارات", en: "Time & Skills Bank" },
      description: {
        ar: "مشروع تخرج: منصة تبادل مهارات بين طلاب الجامعة، ساعة تعليم = ساعة تعلّم بدون أي مقابل مادي. الطالب بيعلّم مهارة عشان يكسب ساعات، ويصرفها في تعلّم مهارة تانية. فيها مطابقة بين المعلّم والمتعلّم على أساس المهارات والمواعيد والتقييم، ومحفظة ساعات، وحجز جلسات، ومحادثة، وتقييمات، ولوحة إدارة. تسع شاشات وتسع جداول بيانات، عربي بالكامل و RTL وموبايل أولًا، مبنية بـ Node.js و Express على قاعدة بيانات SQLite مستضافة على Turso.",
        en: "Graduation project: a skill-swap platform for university students where one hour taught earns one hour learned, with no money involved. Matching by skills, availability and rating, an hours wallet, session booking, chat, reviews and an admin panel. Nine screens and nine tables, fully Arabic RTL and mobile-first, built with Node.js and Express on a SQLite database hosted on Turso."
      },
      tags: ["Graduation Project", "Node.js", "Express", "Turso", "RTL", "Matching"],
      link: "https://timebank-phi-sepia.vercel.app"
    },
    {
      icon: "fas fa-paw",
      image: "assets/images/projects/vetcare-shot.svg",
      title: { ar: "ڤيت كير — عيادة بيطرية وصيدلية حيوانات", en: "Vet Care — Veterinary Clinic & Pet Pharmacy" },
      description: {
        ar: "تطبيق عيادة بيطرية: متجر منتجات للحيوانات الأليفة، وملف لكل حيوان بيتابع تطعيماته ومواعيده، وحجز مواعيد العيادة. الواجهة عربي من اليمين للشمال ومتوافقة مع الموبايل.",
        en: "Vet clinic app: a pet products store, a file for each animal that keeps its vaccines and appointments, and clinic booking. Arabic right-to-left and mobile-friendly."
      },
      tags: ["HTML", "CSS", "JavaScript", "RTL", "Pet Profiles", "Booking"],
      link: "https://vetcare-lake.vercel.app"
    }
  ]
};

CONFIG.certificates = [
  /* لإضافة شهادة جديدة: انسخ عنصرًا بنفس الحقول داخل المصفوفة.
     الحقول: title / organization / date / duration / description / image / certificateLink
     كل حقل يقبل نصًا واحدًا "..." أو ثنائي اللغة { ar:"...", en:"..." }.
     اترك image فارغًا "" لعرض صورة بديلة تلقائيًا. */
  {
    title: { ar: "HCIA-AI V4.0 Course — Certificate of Completion", en: "HCIA-AI V4.0 Course — Certificate of Completion" },
    organization: { ar: "Huawei ICT Academy — IFCE", en: "Huawei ICT Academy — IFCE" },
    date: "2026",
    duration: "",
    description: {
      ar: "دورة ذكاء اصطناعي من أكاديمية Huawei ICT Academy تغطي أساسيات الذكاء الاصطناعي والتعلم الآلي وتطبيقاته العملية.",
      en: "An AI course from Huawei ICT Academy covering AI fundamentals, machine learning concepts, and practical applications."
    },
   image: "assets/images/certificates/hcia-ai-huawei.png",
    certificateLink: ""
  },
  {
    title: {
      ar: "شهادة إتمام — الذكاء الاصطناعي",
      en: "Artificial Intelligence — Certificate of Completion"
    },
    organization: {
      ar: "Microsoft / تَوَر كاير / وزارة الشباب والرياضة",
      en: "Microsoft / TawarCayar / Ministry of Youth and Sports"
    },
    date: "18/04/2026 – 20/04/2026",
    duration: "3 Days",
    description: {
      ar: "شهادة إتمام في مجال الذكاء الاصطناعي ضمن برنامج تدريبي مقدم بالتعاون مع Microsoft وTawarCayar ووزارة الشباب والرياضة، خلال الفترة من 18/04/2026 إلى 20/04/2026.",
      en: "Certificate of Completion in Artificial Intelligence from a training program delivered with Microsoft, TawarCayar, and the Ministry of Youth and Sports, completed from 18/04/2026 to 20/04/2026."
    },
    image: "assets/images/certificates/ai-microsoft-tawarcayar.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "UI/UX Design Program — Creativa / ITIDA / TIEC", en: "UI/UX Design Program — Creativa / ITIDA / TIEC" },
    organization: { ar: "Creativa / ITIDA / TIEC", en: "Creativa / ITIDA / TIEC" },
    date: "2026",
    duration: "",
    description: {
      ar: "برنامج تدريبي في تصميم المنتجات الرقمية وتجربة المستخدم ضمن مبادرات Creativa / ITIDA / TIEC، مع بناء نماذج أولية تفاعلية.",
      en: "Digital product and UX design training within Creativa / ITIDA / TIEC initiatives, including interactive prototyping."
    },
    image: "assets/images/certificates/creativa-uiux.jpeg",
    certificateLink: ""
  },
  {
    title: "Introduction to Microsoft SQL Server Databases",
    organization: { ar: "منصة إدراك — Edraak", en: "Edraak" },
    date: "2026-03-13",
    duration: "",
    description: {
      ar: "شهادة معتمدة من منصة إدراك برعاية البنك العربي، تغطي أساسيات قواعد البيانات والاستعلامات وأنواع البيانات والفهرسة والجداول.",
      en: "Certified course from Edraak covering database fundamentals, queries, data types, indexing, and tables."
    },
    image: "assets/images/certificates/sql-server-edraak.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "تطوير تطبيقات قواعد البيانات باستخدام Java (JDBC)", en: "Java Database Applications (JDBC)" },
    organization: { ar: "معهد تكنولوجيا المعلومات (ITI) — مهارة تك", en: "ITI — Maharatech" },
    date: "2026-03-14",
    duration: "",
    description: {
      ar: "دورة تطبيقية من ITI عبر منصة مهارة تك، متخصصة في ربط لغة Java بقواعد البيانات باستخدام JDBC بكفاءة عالية.",
      en: "Applied course from ITI via Maharatech, specialized in connecting Java applications to databases efficiently using JDBC."
    },
    image: "assets/images/certificates/java-jdbc-iti.jpeg",
    certificateLink: ""
  },
  {
    title: "Microsoft Excel Professional Course",
    organization: { ar: "منصة معارف", en: "Maaref Platform" },
    date: "2026-03-09",
    duration: "",
    description: {
      ar: "شهادة إنجاز واحتراف لبرنامج Microsoft Excel من منصة معارف، تشمل جداول البيانات والتحليل المالي والمعادلات المتقدمة.",
      en: "Achievement certificate for Microsoft Excel from Maaref Platform covering spreadsheets, financial analysis, and advanced formulas."
    },
    image: "assets/images/certificates/excel-maaref.jpeg",
    certificateLink: ""
  },
  {
    title: {
      ar: "شهادة حضور — Build with AI Masr Edition",
      en: "Build with AI Masr Edition — Certificate of Attendance"
    },
    organization: {
      ar: "Google for Developers — Information Technology",
      en: "Google for Developers — Information Technology"
    },
    date: "",
    duration: "",
    description: {
      ar: "شهادة حضور للمشاركة المسجلة في جلسات Build with AI Masr Edition الافتراضية، ضمن فعالية Build with AI Masr Edition.",
      en: "Certificate of Attendance awarded for participating as a registered participant in the virtual sessions of the Build with AI Masr Edition."
    },
    image: "assets/images/certificates/build-with-ai-masr-google.jpeg",
    certificateLink: ""
  },
  {
    title: {
      ar: "أساسيات تصميم تجربة المستخدم",
      en: "UX Design Fundamentals"
    },
    organization: {
      ar: "منصة مهارة تك — منصة معهد تكنولوجيا المعلومات (ITI)",
      en: "Mahara-Tech — Information Technology Institute Platform"
    },
    date: "05/06/26",
    duration: {
      ar: "ساعة و23 دقيقة",
      en: "1 Hour, 23 Minutes"
    },
    description: {
      ar: "شهادة إتمام لدورة UX Design Fundamentals من منصة معهد تكنولوجيا المعلومات (ITI) عبر Mahara-Tech، بإجمالي مدة تعلم 1 ساعة و23 دقيقة، وتم إتمامها بتاريخ 05/06/2026. ",
      en: "Certificate of Completion for the UX Design Fundamentals course on the Information Technology Institute platform via Mahara-Tech, with a total course time of 1 hour and 23 minutes, completed on 05/06/2026."
    },
    image: "assets/images/certificates/ux-fundamentals-maharatech.jpeg",
    certificateLink: ""
  },
  {
    title: {
      ar: "الذكاء الاصطناعي التوليدي لمهام الموارد البشرية — توصيف الوظائف والمقابلات والتغذية الراجعة",
      en: "Generative AI for HR Tasks — Job Descriptions, Interviews & Feedback"
    },
    organization: {
      ar: "وزارة الاتصالات وتكنولوجيا المعلومات — معهد تكنولوجيا المعلومات (ITI) — منصة مهارة تك",
      en: "Ministry of Communications and Information Technology — Information Technology Institute (ITI) — Mahara-Tech"
    },
    date: "04/06/2026",
    duration: {
      ar: "ساعة ودقيقتان",
      en: "1 hour 2 minutes"
    },
    description: {
      ar: "شهادة إتمام لدورة Generative AI for HR Tasks حول استخدام الذكاء الاصطناعي التوليدي في توصيف الوظائف والمقابلات والتغذية الراجعة عبر منصة معهد تكنولوجيا المعلومات (ITI) – Mahara-Tech، بإجمالي مدة ساعة ودقيقتين، وتم إتمامها في 04/06/2026.",
      en: "Certificate of Completion for the Generative AI for HR Tasks course, covering generative AI applications in job descriptions, interviews, and feedback through the ITI Platform – Mahara-Tech, with a total duration of 1 hour and 2 minutes, completed on June 4, 2026."
    },
    image: "assets/images/certificates/generative-ai-hr-iti.png",
    certificateLink: ""
  },
  {
    title: { ar: "Claude Code 101", en: "Claude Code 101" },
    organization: { ar: "Anthropic", en: "Anthropic" },
    date: "2026",
    duration: "",
    description: {
      ar: "شهادة إتمام دورة Claude Code 101 المقدمة من شركة Anthropic، والتي تثبت إتمام البرنامج التدريبي والتعرف على Claude Code وأساسيات استخدامه في تطوير البرمجيات وإنجاز المهام البرمجية بمساعدة الذكاء الاصطناعي.",
      en: "Certificate of Completion for Claude Code 101 by Anthropic, covering the program training, getting acquainted with Claude Code, and its fundamentals in software development and completing programming tasks with AI assistance."
    },
    image: "assets/images/certificates/claude-code-101-anthropic.png",
    certificateLink: ""
  },
  {
    title: {
      ar: "الذكاء الاصطناعي (AI) — أكاديمية المواهب المصرية NTI/Huawei",
      en: "Artificial Intelligence (AI) — NTI/Huawei Egyptian Talent Academy"
    },
    organization: {
      ar: "المعهد القومي للاتصالات (NTI) / Huawei — وزارة الاتصالات وتكنولوجيا المعلومات",
      en: "National Telecommunication Institute (NTI) / Huawei — Ministry of Communications and Information Technology"
    },
    date: "06/09/2026 – 21/09/2026",
    duration: {
      ar: "80 ساعة",
      en: "80 hours"
    },
    description: {
      ar: "شهادة إتمام مسار الذكاء الاصطناعي ضمن أكاديمية المواهب المصرية NTI/Huawei، بإجمالي 80 ساعة تدريبية خلال الفترة من 06/09/2026 إلى 21/09/2026، وبتقدير 100%.",
      en: "Certificate of Completion for the Artificial Intelligence track of the NTI/Huawei Egyptian Talent Academy, totaling 80 training hours from 06/09/2026 to 21/09/2026, with a score of 100%."
    },
    image: "assets/images/certificates/nti-huawei-eta-ai.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Introduction to AI", en: "Introduction to AI" },
    organization: { ar: "Google — عبر Coursera", en: "Google — via Coursera" },
    date: "15/11/2026",
    duration: "",
    description: {
      ar: "شهادة إتمام دورة Introduction to AI المقدمة من Google عبر منصة Coursera، تغطي أساسيات الذكاء الاصطناعي ومفاهيمه الرئيسية.",
      en: "Course Certificate for Introduction to AI, offered by Google on Coursera, covering the fundamentals and key concepts of artificial intelligence."
    },
    image: "assets/images/certificates/intro-to-ai-google-coursera.jpeg",
    certificateLink: "https://coursera.org/verify/EZ2RD6NKVIWD"
  },
  {
    title: { ar: "Introduction to Back-End Development", en: "Introduction to Back-End Development" },
    organization: { ar: "Meta — عبر Coursera", en: "Meta — via Coursera" },
    date: "16/11/2026",
    duration: "",
    description: {
      ar: "شهادة إتمام دورة Introduction to Back-End Development المقدمة من Meta عبر منصة Coursera، تغطي أساسيات تطوير الواجهة الخلفية (Back-End) للتطبيقات.",
      en: "Course Certificate for Introduction to Back-End Development, offered by Meta on Coursera, covering the fundamentals of back-end application development."
    },
    image: "assets/images/certificates/intro-backend-meta-coursera.jpeg",
    certificateLink: "https://coursera.org/verify/VLTF1W60YBRE"
  },
  {
    title: { ar: "Preparing Data for Analysis with Microsoft Excel", en: "Preparing Data for Analysis with Microsoft Excel" },
    organization: { ar: "Microsoft — عبر Coursera", en: "Microsoft — via Coursera" },
    date: "18/11/2026",
    duration: "",
    description: {
      ar: "شهادة إتمام دورة Preparing Data for Analysis with Microsoft Excel المقدمة من Microsoft عبر منصة Coursera، تغطي تجهيز البيانات وتنظيفها للتحليل باستخدام Microsoft Excel.",
      en: "Course Certificate for Preparing Data for Analysis with Microsoft Excel, offered by Microsoft on Coursera, covering how to prepare and clean data for analysis using Microsoft Excel."
    },
    image: "assets/images/certificates/preparing-data-excel-microsoft-coursera.jpeg",
    certificateLink: "https://coursera.org/verify/8QQI24XZ95I3"
  },
  {
    title: { ar: "شهادة مشاركة — 7D Summit 2026", en: "7D Summit 2026 — Certificate of Participation" },
    organization: { ar: "7D Summit / ZaWolf", en: "7D Summit / ZaWolf" },
    date: "24/11/2026",
    duration: "",
    description: {
      ar: "شهادة مشاركة في فعالية 7D Summit 2026 بشراكة رئيسية مع ZaWolf، وهي تجمع يضم خبراء الصناعة والتكنولوجيا والمبتكرين ورواد الأعمال لمناقشة تطورات الذكاء الاصطناعي وفرص التقنية وريادة الأعمال، وأُقيمت بتاريخ 24 نوفمبر 2026.",
      en: "Certificate of Participation in 7D Summit 2026, with ZaWolf as its Main Partner, a gathering of industry leaders, technology experts, innovators, and entrepreneurs dedicated to advancing Artificial Intelligence, held on 24 November 2026."
    },
    image: "assets/images/certificates/7d-summit-zawolf.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "English Speaking", en: "English Speaking" },
    organization: { ar: "Mindluster", en: "Mindluster" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة English Speaking صادرة عن Mindluster، بتاريخ 30/11/2026.",
      en: "Certificate: English Speaking. Issued by Mindluster on 30/11/2026."
    },
    image: "assets/images/certificates/english-speaking-mindluster.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Align objects to cells in Excel", en: "Align objects to cells in Excel" },
    organization: { ar: "Mindluster", en: "Mindluster" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Align objects to cells in Excel صادرة عن Mindluster، بتاريخ 30/11/2026.",
      en: "Certificate: Align objects to cells in Excel. Issued by Mindluster on 30/11/2026."
    },
    image: "assets/images/certificates/excel-align-objects-mindluster.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Data Storytelling Basics", en: "Data Storytelling Basics" },
    organization: { ar: "HP LIFE — HP Foundation", en: "HP LIFE — HP Foundation" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Data Storytelling Basics صادرة عن HP LIFE — HP Foundation، بتاريخ 30/11/2026.",
      en: "Certificate: Data Storytelling Basics. Issued by HP LIFE — HP Foundation on 30/11/2026."
    },
    image: "assets/images/certificates/data-storytelling-hp-life.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "HTML", en: "HTML" },
    organization: { ar: "TeraCourses", en: "TeraCourses" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة HTML صادرة عن TeraCourses، بتاريخ 30/11/2026.",
      en: "Certificate: HTML. Issued by TeraCourses on 30/11/2026."
    },
    image: "assets/images/certificates/html-teracourses.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "An introduction to software development", en: "An introduction to software development" },
    organization: { ar: "OpenLearn — The Open University", en: "OpenLearn — The Open University" },
    date: "30/11/2026",
    duration: { ar: "6 ساعات", en: "6 hours" },
    description: {
      ar: "شهادة An introduction to software development صادرة عن OpenLearn — The Open University، بتاريخ 30/11/2026.",
      en: "Certificate: An introduction to software development. Issued by OpenLearn — The Open University on 30/11/2026."
    },
    image: "assets/images/certificates/intro-software-development-openlearn.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "How do I Nurture Neurodivergent Talent in an Inclusive Workplace?", en: "How do I Nurture Neurodivergent Talent in an Inclusive Workplace?" },
    organization: { ar: "UNICEF — Agora", en: "UNICEF — Agora" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة How do I Nurture Neurodivergent Talent in an Inclusive Workplace? صادرة عن UNICEF — Agora، بتاريخ 30/11/2026.",
      en: "Certificate: How do I Nurture Neurodivergent Talent in an Inclusive Workplace?. Issued by UNICEF via Agora on 30/11/2026."
    },
    image: "assets/images/certificates/agora-neurodivergent-talent-unicef.jpeg",
    certificateLink: "https://agora.unicef.org/admin/tool/certificate/view.php?code=4576521997AI"
  },
  {
    title: { ar: "Fundamentals of Agents — Hugging Face Agents Course", en: "Fundamentals of Agents — Hugging Face Agents Course" },
    organization: { ar: "Hugging Face", en: "Hugging Face" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Fundamentals of Agents — Hugging Face Agents Course صادرة عن Hugging Face، بتاريخ 30/11/2026.",
      en: "Certificate: Fundamentals of Agents — Hugging Face Agents Course. Issued by Hugging Face on 30/11/2026."
    },
    image: "assets/images/certificates/huggingface-agents-fundamentals.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "UI and UX Design Associate", en: "UI and UX Design Associate" },
    organization: { ar: "insiderOne University", en: "insiderOne University" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة UI and UX Design Associate صادرة عن insiderOne University، بتاريخ 30/11/2026.",
      en: "Certificate: UI and UX Design Associate. Issued by insiderOne University on 30/11/2026."
    },
    image: "assets/images/certificates/insiderone-uiux-associate.jpeg",
    certificateLink: "https://insiderone.in/c/IO-UXD-3FVL5G4X"
  },
  {
    title: { ar: "Getting Started with Semrush", en: "Getting Started with Semrush" },
    organization: { ar: "Semrush Academy", en: "Semrush Academy" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Getting Started with Semrush صادرة عن Semrush Academy، بتاريخ 30/11/2026.",
      en: "Certificate: Getting Started with Semrush. Issued by Semrush Academy on 30/11/2026."
    },
    image: "assets/images/certificates/semrush-getting-started.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Coronavirus - What you need to know", en: "Coronavirus - What you need to know" },
    organization: { ar: "Alison", en: "Alison" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Coronavirus - What you need to know صادرة عن Alison، بتاريخ 30/11/2026.",
      en: "Certificate: Coronavirus - What you need to know. Issued by Alison on 30/11/2026."
    },
    image: "assets/images/certificates/alison-coronavirus.jpeg",
    certificateLink: "https://alison.com/verify/99ac7e5044"
  },
  {
    title: { ar: "Introduction to Child Protection", en: "Introduction to Child Protection" },
    organization: { ar: "UNICEF — DisasterReady", en: "UNICEF — DisasterReady" },
    date: "30/11/2026",
    duration: { ar: "30 دقيقة", en: "30 minutes" },
    description: {
      ar: "شهادة Introduction to Child Protection صادرة عن UNICEF — DisasterReady، بتاريخ 30/11/2026.",
      en: "Certificate: Introduction to Child Protection. Issued by UNICEF via DisasterReady on 30/11/2026."
    },
    image: "assets/images/certificates/disasterready-child-protection-unicef.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Encoder-Decoder Architecture", en: "Encoder-Decoder Architecture" },
    organization: { ar: "Google Cloud — Simplilearn SkillUP", en: "Google Cloud — Simplilearn SkillUP" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Encoder-Decoder Architecture صادرة عن Google Cloud — Simplilearn SkillUP، بتاريخ 30/11/2026.",
      en: "Certificate: Encoder-Decoder Architecture. Issued by Google Cloud — Simplilearn SkillUP on 30/11/2026."
    },
    image: "assets/images/certificates/simplilearn-encoder-decoder-google-cloud.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Social Media Certified", en: "Social Media Certified" },
    organization: { ar: "HubSpot Academy", en: "HubSpot Academy" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Social Media Certified صادرة عن HubSpot Academy، بتاريخ 30/11/2026.",
      en: "Certificate: Social Media Certified. Issued by HubSpot Academy on 30/11/2026."
    },
    image: "assets/images/certificates/hubspot-social-media-certified.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "PRDV251: Introduction to HTML and CSS", en: "PRDV251: Introduction to HTML and CSS" },
    organization: { ar: "Saylor University", en: "Saylor University" },
    date: "30/11/2026",
    duration: { ar: "15 ساعة", en: "15 hours" },
    description: {
      ar: "شهادة PRDV251: Introduction to HTML and CSS صادرة عن Saylor University، بتاريخ 30/11/2026.",
      en: "Certificate: PRDV251: Introduction to HTML and CSS. Issued by Saylor University on 30/11/2026."
    },
    image: "assets/images/certificates/saylor-html-css-prdv251.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "Data Analytics Essentials", en: "Data Analytics Essentials" },
    organization: { ar: "Cisco Networking Academy", en: "Cisco Networking Academy" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة Data Analytics Essentials صادرة عن Cisco Networking Academy، بتاريخ 30/11/2026.",
      en: "Certificate: Data Analytics Essentials. Issued by Cisco Networking Academy on 30/11/2026."
    },
    image: "assets/images/certificates/data-analytics-essentials-cisco.jpeg",
    certificateLink: ""
  },
  {
    title: { ar: "What We Stand For: Essentials of Children's Rights", en: "What We Stand For: Essentials of Children's Rights" },
    organization: { ar: "UNICEF — عبر منصة Agora", en: "UNICEF via Agora" },
    date: "30/11/2026",
    duration: "",
    description: {
      ar: "شهادة What We Stand For: Essentials of Children's Rights صادرة عن UNICEF — عبر منصة Agora، بتاريخ 30/11/2026.",
      en: "Certificate: What We Stand For: Essentials of Children's Rights. Issued by UNICEF via Agora on 30/11/2026."
    },
    image: "assets/images/certificates/childrens-rights-unicef-agora.jpg",
    certificateLink: "https://agora.unicef.org/admin/tool/certificate/view.php?code=5168056733AI"
  }
  /* ---------- قالب شهادة جديدة (انسخه وألصقه داخل المصفوفة أعلاه) ----------
  ,
  {
    title: { ar: "اسم الشهادة", en: "Certificate Title" },
    organization: { ar: "الجهة المانحة", en: "Provider" },
    date: "2026-01-15",
    duration: { ar: "20 ساعة", en: "20 hours" },
    description: { ar: "وصف مختصر للشهادة.", en: "Short certificate description." },
    image: "assets/images/certificates/my-certificate.jpg",
    certificateLink: ""
  }
  --------------------------------------------------------------------- */
];

/* ---------- معرض اللحظات ----------
   ضع الصور في: assets/images/gallery/  (احتفظ بأسماء الملفات كما هي)
   category: official | leisure | friends | childhood | work | university | ai
   لتغيير صورة: عدّل image فقط. لتغيير العنوان أو الوصف: عدّل title / description. */
CONFIG.gallery = {
  categories: [
    { id: "all",        label: { ar: "الكل", en: "All" } },
    { id: "official",   label: { ar: "الصفحة الرسمية", en: "Official" } },
    { id: "leisure",    label: { ar: "وقت الترفيه", en: "Leisure" } },
    { id: "friends",    label: { ar: "مع الأصدقاء", en: "Friends" } },
    { id: "childhood",  label: { ar: "وأنا صغير", en: "Childhood" } },
    { id: "work",       label: { ar: "وأنا في العمل", en: "Work" } },
    { id: "university", label: { ar: "في الجامعة", en: "University" } },
    { id: "ai",         label: { ar: "AI Generate", en: "AI Generate" } }
  ],
  items: [
    { image: "assets/images/gallery/official-1.jpg",                                                                          category: "official",   title: { ar: "من الصفحة الرسمية", en: "From the official page" },   description: { ar: "لحظة من محتوى الصفحة الرسمية.", en: "A moment from the official page content." } },
    { image: "assets/images/gallery/leisure-1.jpg",                                                    category: "leisure",    title: { ar: "وقت الترفيه", en: "Leisure time" },                   description: { ar: "لحظة من وقت الترفيه والراحة.", en: "A moment of leisure and rest." } },
    { image: "assets/images/gallery/friends-1.jpg",                                                     category: "friends",    title: { ar: "مع الأصدقاء", en: "With friends" },                   description: { ar: "وقت جميل مع الأصدقاء.", en: "A great time with friends." } },
    { image: "assets/images/gallery/childhood-1.jpg",                                                    category: "childhood",  title: { ar: "ذكريات الطفولة", en: "Childhood memories" },          description: { ar: "صورة من أيام الطفولة.", en: "A photo from childhood days." } },
    { image: "assets/images/gallery/work-1.jpg",                                                     category: "work",       title: { ar: "وأنا في العمل", en: "At work" },                      description: { ar: "من موقع العمل أو أثناء إنجاز مهمة.", en: "From the workplace or while finishing a task." } },
    { image: "assets/images/gallery/university-1.jpg",                                                                                     category: "university", title: { ar: "في الجامعة", en: "University days" },                 description: { ar: "من يوم داخل المعهد.", en: "From a day at the institute." } },
    { image: "assets/images/gallery/ai-1.png",                                             category: "ai",         title: { ar: "صورة بالذكاء الاصطناعي", en: "AI generated artwork" }, description: { ar: "صورة تم إنشاؤها بأدوات الذكاء الاصطناعي.", en: "An image created using AI tools." } },
    { image: "assets/images/gallery/ai-2.png",                   category: "ai",         title: { ar: "إبداع بالذكاء الاصطناعي", en: "AI creativity" },       description: { ar: "تجربة أخرى مع أدوات توليد الصور.", en: "Another experiment with image generation tools." } }
  ]
};

/* ---------- المهارات ---------- */
CONFIG.skills = [
  { icon: "fas fa-pen-ruler", title: { ar: "UI/UX Design", en: "UI/UX Design" },
    items: ["User Research", "Information Architecture", "Personas", "User Flows", "Wireframing", "Prototyping", "UI Design", "Usability Testing", "Figma", "Responsive Design"] },
  { icon: "fas fa-chart-line", title: { ar: "تحليل البيانات", en: "Data Analysis" },
    items: ["Microsoft Excel", "Power BI", "Data Cleaning", "Data Visualization", "Data Analysis", "SQL", "Python", "Pandas"] },
  { icon: "fas fa-code", title: { ar: "تطوير الويب", en: "Web Development" },
    items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "REST APIs"] },
  { icon: "fas fa-database", title: { ar: "قواعد البيانات", en: "Databases" },
    items: ["MySQL", "SQL Server", "SQL", "MongoDB", "Database Design"] },
  { icon: "fas fa-toolbox", title: { ar: "أدوات", en: "Tools" },
    items: ["Git", "GitHub", "Figma", "Postman", "VS Code"] },
  { icon: "fas fa-robot", title: { ar: "الذكاء الاصطناعي", en: "AI" },
    items: ["Generative AI", "AI-assisted Development", "Prompt Engineering", "AI Tools"] },
  { icon: "fas fa-plus", title: { ar: "مهارات إضافية (من الموقع الأصلي)", en: "Additional Skills (from original site)" },
    items: ["Java / JDBC", "C++ / Logic", "Digital Marketing"] }
];
