export const PROJECT_ORDER = [
  "codeforces-translator",
  "helpdesk",
  "smart-dentist",
  "stationery-store",
  "education-platform"
];

export const projects = {
  "codeforces-translator": {
    number: "01",
    cover: "/projects/codeforces-translator.jpg",
    status: "complete",
    stack: ["Next.js", "Translation API", "JavaScript"],
    live: "https://codeforces-translator-helli1.vercel.app/",
    github: null,
    en: {
      name: "Tarjoman",
      subtitle: "Codeforces Translator",
      category: "Competitive programming tool",
      description:
        "A Persian translation tool that makes Codeforces problem statements easier to access for Iranian problem solvers.",
      role: "Developer and owner",
      features: [
        "Persian problem translation",
        "Dark and light appearance",
        "Local translation history",
        "Server-side handling of translation requests"
      ],
      challenge:
        "The main technical challenge was handling translation requests without exposing private API information in the browser.",
      solution:
        "Requests are handled away from the client, while non-sensitive history is stored locally in the user’s browser.",
      limits:
        "Translation quality depends on the external model and should not be treated as a perfect technical translation.",
      next:
        "Create a browser extension that can translate supported Codeforces pages with fewer manual steps.",
      imageAlt:
        "Tarjoman interface translating a Codeforces problem statement into Persian"
    },
    fa: {
      name: "ترجمان",
      subtitle: "مترجم Codeforces",
      category: "ابزار برنامه‌نویسی رقابتی",
      description:
        "ابزاری برای ترجمه فارسی صورت‌مسئله‌های Codeforces و ساده‌ترکردن دسترسی کاربران ایرانی.",
      role: "توسعه‌دهنده و مالک پروژه",
      features: [
        "ترجمه فارسی صورت‌مسئله",
        "حالت روشن و تاریک",
        "تاریخچه محلی ترجمه‌ها",
        "مدیریت درخواست ترجمه در سمت سرور"
      ],
      challenge:
        "چالش اصلی، مدیریت درخواست‌های ترجمه بدون نمایش اطلاعات خصوصی API در مرورگر بود.",
      solution:
        "درخواست‌ها خارج از محیط مرورگر مدیریت می‌شوند و تاریخچه غیرحساس به‌صورت محلی ذخیره می‌شود.",
      limits:
        "کیفیت ترجمه به مدل خارجی وابسته است و نباید به‌عنوان ترجمه فنی بدون خطا معرفی شود.",
      next:
        "ساخت افزونه مرورگر برای ترجمه صفحات پشتیبانی‌شده Codeforces با مراحل کمتر.",
      imageAlt:
        "رابط ترجمان در حال نمایش ترجمه فارسی یک مسئله Codeforces"
    }
  },

  helpdesk: {
    number: "02",
    cover: "/projects/helpdesk.jpg",
    status: "prototype",
    stack: [
      "Next.js",
      "Django REST Framework",
      "PostgreSQL",
      "Redis",
      "Docker"
    ],
    live: "https://helpdesk-psi-liard.vercel.app/",
    github: "https://github.com/amirm9097/helpdesk",
    en: {
      name: "HelpDesk",
      subtitle: "Support workspace",
      category: "Full-stack support application",
      description:
        "A customer-support workspace for handling tickets, users, teams, assignments, reports and administration.",
      role: "Developer and owner",
      features: [
        "Ticket and customer management",
        "Teams and ticket assignments",
        "Administration interface",
        "Email-related workflows",
        "PostgreSQL data storage",
        "Redis-backed infrastructure"
      ],
      challenge:
        "The most difficult part was correcting the data structure and keeping related support records organised.",
      solution:
        "PostgreSQL was used for the relational data model, with Redis supporting application workflows where appropriate.",
      limits:
        "The live project is a working prototype. Bugs and security improvements remain before production use.",
      next:
        "Complete the security review, fix remaining bugs and strengthen deployment reliability.",
      imageAlt:
        "HelpDesk dashboard showing customer-support ticket management"
    },
    fa: {
      name: "HelpDesk",
      subtitle: "فضای کاری پشتیبانی",
      category: "برنامه فول‌استک پشتیبانی",
      description:
        "فضای کاری پشتیبانی مشتری برای مدیریت تیکت‌ها، کاربران، تیم‌ها، مسئولیت‌ها، گزارش‌ها و مدیریت سامانه.",
      role: "توسعه‌دهنده و مالک پروژه",
      features: [
        "مدیریت تیکت و مشتری",
        "تیم‌ها و تخصیص مسئولیت",
        "رابط مدیریت",
        "فرایندهای مرتبط با ایمیل",
        "ذخیره‌سازی با PostgreSQL",
        "زیرساخت مبتنی بر Redis"
      ],
      challenge:
        "سخت‌ترین بخش، اصلاح ساختار داده و منظم نگه‌داشتن رکوردهای مرتبط با پشتیبانی بود.",
      solution:
        "برای مدل رابطه‌ای از PostgreSQL و برای جریان‌های مناسب برنامه از Redis استفاده شد.",
      limits:
        "نسخه زنده یک نمونه عملیاتی است و پیش از استفاده تولیدی به رفع باگ و بهبود امنیت نیاز دارد.",
      next:
        "تکمیل بررسی امنیتی، رفع باگ‌های باقی‌مانده و افزایش پایداری استقرار.",
      imageAlt:
        "داشبورد HelpDesk با رابط مدیریت تیکت‌های پشتیبانی"
    }
  },

  "smart-dentist": {
    number: "03",
    cover: "/projects/smart-dentist.jpg",
    status: "development",
    stack: ["Django", "Django REST Framework", "PostgreSQL"],
    live: null,
    github: "https://github.com/amirm9097/Smart-Dentist",
    en: {
      name: "Smart Dentist",
      subtitle: "Dental assistance platform",
      category: "Healthcare development project",
      description:
        "A team project exploring accessible dental-information and preliminary assistance workflows.",
      role: "Developer and administrator in a team",
      features: [
        "Registration and login",
        "User panel",
        "Dental-information forms",
        "Administration panel",
        "Light and dark appearance"
      ],
      challenge:
        "Deployment remains the main unresolved technical challenge.",
      solution:
        "The application foundations were developed with Django, Django REST Framework and PostgreSQL.",
      limits:
        "The project is not deployed and must not be represented as a medical diagnosis service.",
      next:
        "Prepare a safe deployment and add clear privacy and medical-use boundaries.",
      imageAlt:
        "Smart Dentist development interface for dental-information forms"
    },
    fa: {
      name: "Smart Dentist",
      subtitle: "پلتفرم دستیار دندان‌پزشکی",
      category: "پروژه توسعه نرم‌افزار سلامت",
      description:
        "پروژه‌ای تیمی برای بررسی جریان‌های دسترس‌پذیر اطلاعات و کمک اولیه مرتبط با دندان‌پزشکی.",
      role: "توسعه‌دهنده و مدیر در یک تیم",
      features: [
        "ثبت‌نام و ورود",
        "پنل کاربری",
        "فرم‌های اطلاعات دندان‌پزشکی",
        "پنل مدیریت",
        "حالت روشن و تاریک"
      ],
      challenge:
        "استقرار پروژه همچنان چالش فنی حل‌نشده اصلی است.",
      solution:
        "پایه برنامه با Django، Django REST Framework و PostgreSQL توسعه یافته است.",
      limits:
        "پروژه مستقر نشده و نباید به‌عنوان سرویس تشخیص پزشکی معرفی شود.",
      next:
        "آماده‌سازی استقرار ایمن و افزودن مرزبندی روشن برای حریم خصوصی و استفاده پزشکی.",
      imageAlt:
        "رابط در حال توسعه Smart Dentist برای فرم‌های اطلاعات دندان‌پزشکی"
    }
  },

  "stationery-store": {
    number: "04",
    cover: "/projects/stationery-store.jpg",
    status: "development",
    stack: ["Next.js", "Python", "Docker"],
    live: null,
    github: null,
    en: {
      name: "Stationery Store",
      subtitle: "E-commerce exercise",
      category: "Web development project",
      description:
        "An in-development online stationery store used to practise connected storefront and administration workflows.",
      role: "Developer and owner",
      features: [
        "Registration and login interfaces",
        "Product-oriented shopping flow",
        "Administration panel",
        "Docker development environment"
      ],
      challenge:
        "Several shopping and security workflows still need testing and correction.",
      solution:
        "The project is being developed in smaller verified sections instead of presenting unfinished features as complete.",
      limits:
        "Complete payment, order management and production security are not claimed.",
      next:
        "Fix known bugs, test shopping flows and complete the security work.",
      imageAlt:
        "Stationery Store project showing products and store navigation"
    },
    fa: {
      name: "فروشگاه لوازم‌التحریر",
      subtitle: "تمرین فروشگاه اینترنتی",
      category: "پروژه توسعه وب",
      description:
        "فروشگاه اینترنتی در حال توسعه برای تمرین ارتباط میان رابط فروشگاه و بخش مدیریت.",
      role: "توسعه‌دهنده و مالک پروژه",
      features: [
        "رابط ثبت‌نام و ورود",
        "جریان خرید مبتنی بر محصول",
        "پنل مدیریت",
        "محیط توسعه Docker"
      ],
      challenge:
        "چند جریان خرید و امنیتی همچنان به آزمایش و اصلاح نیاز دارند.",
      solution:
        "پروژه در بخش‌های کوچک و قابل‌بررسی توسعه داده می‌شود تا قابلیت ناتمام به‌عنوان قابلیت کامل معرفی نشود.",
      limits:
        "تکمیل پرداخت، مدیریت سفارش و امنیت محیط تولید ادعا نمی‌شود.",
      next:
        "رفع باگ‌ها، آزمایش جریان خرید و تکمیل کارهای امنیتی.",
      imageAlt:
        "پروژه فروشگاه لوازم‌التحریر با محصولات و ناوبری فروشگاه"
    }
  },

  "education-platform": {
    number: "05",
    cover: "/projects/education-platform.jpg",
    status: "development",
    stack: ["Django", "HTML", "CSS", "JavaScript"],
    live: null,
    github: null,
    en: {
      name: "Education Platform",
      subtitle: "Learning and self-development",
      category: "Education web project",
      description:
        "An in-development platform connecting educational content with account, dashboard, shopping and donation workflows.",
      role: "Developer and owner",
      features: [
        "Registration and login",
        "User dashboard",
        "Shopping-related workflow",
        "Advertising features",
        "Donation workflow"
      ],
      challenge:
        "The challenge is coordinating several product areas without making the application difficult to maintain.",
      solution:
        "The application is organised around Django with a JavaScript-based frontend.",
      limits:
        "The platform is unfinished and has no public production deployment.",
      next:
        "Complete the remaining workflows, fix bugs and carry out security checks.",
      imageAlt:
        "Education platform dashboard under active development"
    },
    fa: {
      name: "پلتفرم آموزشی",
      subtitle: "یادگیری و توسعه فردی",
      category: "پروژه وب آموزشی",
      description:
        "پلتفرمی در حال توسعه که محتوای آموزشی را به حساب کاربری، داشبورد، خرید و حمایت مالی متصل می‌کند.",
      role: "توسعه‌دهنده و مالک پروژه",
      features: [
        "ثبت‌نام و ورود",
        "داشبورد کاربر",
        "فرایند مرتبط با خرید",
        "قابلیت‌های تبلیغات",
        "فرایند حمایت مالی"
      ],
      challenge:
        "چالش پروژه، هماهنگی چند بخش محصول بدون دشوارکردن نگهداری برنامه است.",
      solution:
        "برنامه بر پایه Django و یک رابط مبتنی بر JavaScript سازمان‌دهی شده است.",
      limits:
        "پلتفرم کامل نشده و استقرار عمومی تولیدی ندارد.",
      next:
        "تکمیل جریان‌ها، رفع باگ‌ها و انجام بررسی‌های امنیتی.",
      imageAlt:
        "داشبورد در حال توسعه پلتفرم آموزشی"
    }
  }
};

export const content = {
  en: {
    meta: {
      title: "Amirmahdi Moserzadeh — Web & Software Developer",
      description:
        "Portfolio of Amirmahdi Moserzadeh, a developer focused on web applications, algorithms and problem solving."
    },
    nav: {
      projects: "Projects",
      about: "About",
      skills: "Skills",
      direction: "Direction",
      contact: "Contact",
      language: "فارسی",
      menu: "Open navigation",
      theme: "Change colour theme"
    },
    story: {
      aria: "Interactive introduction",
      hint: "Scroll to run",
      hover: "Move your pointer over the F5 key",
      card: {
        name: "Amirmahdi Moserzadeh",
        role: "Web & Software Developer",
        location: "Tehran, Iran",
        focus: "Algorithms · C++ · Full-stack",
        profile: "Codeforces · A.MSR"
      },
      languages: ["C++", "Python"],
      codeTitle: "solution.cpp",
      output: [
        "$ g++ -O2 solution.cpp -o solution",
        "$ ./solution",
        "42",
        "Demo execution complete"
      ],
      projectCue: "Selected projects"
    },
    projects: {
      eyebrow: "Selected projects",
      title: "Software built to solve, test and learn.",
      intro:
        "Real projects shown with their current status, implemented features and remaining limits.",
      open: "View project",
      live: "Live",
      source: "Source",
      statuses: {
        complete: "Completed",
        prototype: "Live prototype",
        development: "In development"
      }
    },
    about: {
      eyebrow: "About",
      title: "I build practical software and study difficult problems.",
      text: [
        "I am a web and software developer in Tehran, interested in useful applications, algorithms and understanding how software systems fit together.",
        "Alongside my independent projects, I study at Allame Helli 1. My current focus is C++, competitive programming and stronger full-stack development."
      ],
      note:
        "This portfolio separates completed work, active prototypes and planned improvements instead of presenting everything as finished."
    },
    skills: {
      eyebrow: "Technical toolkit",
      title: "The technologies behind my projects.",
      groups: [
        ["Languages", ["C++", "Python"]],
        ["Frontend", ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"]],
        ["Backend", ["Django", "Django REST Framework"]],
        ["Data", ["PostgreSQL", "Redis"]],
        ["Environment", ["Git", "GitHub", "Linux", "Docker", "VS Code"]]
      ]
    },
    direction: {
      eyebrow: "Current direction",
      title: "Learning with a clear target.",
      items: [
        [
          "Competitive programming",
          "Training in C++ and algorithmic problem solving for future ICPC participation, with a long-term goal of earning a gold medal."
        ],
        [
          "Full-stack depth",
          "Improving application architecture, security, testing and deployment instead of stopping when a prototype runs."
        ],
        [
          "Currently learning",
          "Strengthening JavaScript, Node.js, Docker and deployment knowledge."
        ]
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Open to internships and thoughtful collaboration.",
      text:
        "For a useful software project, internship or learning opportunity, email is the best way to contact me.",
      email: "Send an email",
      github: "GitHub profile",
      codeforces: "Codeforces profile"
    },
    case: {
      back: "Back to projects",
      role: "Role",
      status: "Status",
      technology: "Technology",
      features: "Implemented features",
      challenge: "Technical challenge",
      solution: "Approach",
      limits: "Current limits",
      next: "Next improvement",
      live: "Open live project",
      source: "View repository"
    }
  },

  fa: {
    meta: {
      title: "امیرمهدی مصرزاده — توسعه‌دهنده وب و نرم‌افزار",
      description:
        "نمونه‌کار امیرمهدی مصرزاده با تمرکز بر توسعه وب، الگوریتم و حل مسئله."
    },
    nav: {
      projects: "پروژه‌ها",
      about: "درباره من",
      skills: "مهارت‌ها",
      direction: "مسیر فعلی",
      contact: "ارتباط",
      language: "English",
      menu: "بازکردن منو",
      theme: "تغییر تم رنگی"
    },
    story: {
      aria: "معرفی تعاملی",
      hint: "برای اجرا اسکرول کنید",
      hover: "نشانگر را روی کلید F5 حرکت دهید",
      card: {
        name: "امیرمهدی مصرزاده",
        role: "توسعه‌دهنده وب و نرم‌افزار",
        location: "تهران، ایران",
        focus: "الگوریتم · C++ · فول‌استک",
        profile: "Codeforces · A.MSR"
      },
      languages: ["C++", "Python"],
      codeTitle: "solution.cpp",
      output: [
        "$ g++ -O2 solution.cpp -o solution",
        "$ ./solution",
        "42",
        "Demo execution complete"
      ],
      projectCue: "پروژه‌های منتخب"
    },
    projects: {
      eyebrow: "پروژه‌های منتخب",
      title: "نرم‌افزارهایی برای حل‌کردن، آزمودن و یادگرفتن.",
      intro:
        "پروژه‌های واقعی با وضعیت فعلی، قابلیت‌های پیاده‌سازی‌شده و محدودیت‌های باقی‌مانده.",
      open: "مشاهده پروژه",
      live: "نسخه زنده",
      source: "کد پروژه",
      statuses: {
        complete: "تکمیل‌شده",
        prototype: "نمونه زنده",
        development: "در حال توسعه"
      }
    },
    about: {
      eyebrow: "درباره من",
      title: "نرم‌افزار کاربردی می‌سازم و مسائل دشوار را مطالعه می‌کنم.",
      text: [
        "من توسعه‌دهنده وب و نرم‌افزار در تهران هستم و به برنامه‌های کاربردی، الگوریتم و درک ارتباط بخش‌های مختلف سیستم علاقه دارم.",
        "در کنار پروژه‌های مستقل، در علامه حلی ۱ تحصیل می‌کنم. تمرکز فعلی من روی C++، برنامه‌نویسی رقابتی و توسعه عمیق‌تر فول‌استک است."
      ],
      note:
        "این نمونه‌کار، پروژه‌های تکمیل‌شده، نمونه‌های فعال و بهبودهای برنامه‌ریزی‌شده را از یکدیگر جدا می‌کند."
    },
    skills: {
      eyebrow: "ابزارهای فنی",
      title: "فناوری‌های پشت پروژه‌ها.",
      groups: [
        ["زبان‌ها", ["C++", "Python"]],
        ["فرانت‌اند", ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"]],
        ["بک‌اند", ["Django", "Django REST Framework"]],
        ["داده", ["PostgreSQL", "Redis"]],
        ["محیط و ابزار", ["Git", "GitHub", "Linux", "Docker", "VS Code"]]
      ]
    },
    direction: {
      eyebrow: "مسیر فعلی",
      title: "یادگیری با یک هدف روشن.",
      items: [
        [
          "برنامه‌نویسی رقابتی",
          "تمرین C++ و حل مسائل الگوریتمی برای حضور آینده در ICPC، با هدف بلندمدت کسب مدال طلا."
        ],
        [
          "عمق فول‌استک",
          "بهبود معماری، امنیت، آزمایش و استقرار برنامه به‌جای توقف در مرحله اجرای نمونه اولیه."
        ],
        [
          "در حال یادگیری",
          "تقویت JavaScript، Node.js، Docker و دانش استقرار."
        ]
      ]
    },
    contact: {
      eyebrow: "ارتباط",
      title: "آماده فرصت کارآموزی و همکاری هدفمند.",
      text:
        "برای پروژه نرم‌افزاری مفید، فرصت کارآموزی یا مسیر یادگیری، ایمیل بهترین راه ارتباط با من است.",
      email: "ارسال ایمیل",
      github: "پروفایل GitHub",
      codeforces: "پروفایل Codeforces"
    },
    case: {
      back: "بازگشت به پروژه‌ها",
      role: "نقش",
      status: "وضعیت",
      technology: "فناوری‌ها",
      features: "قابلیت‌های پیاده‌سازی‌شده",
      challenge: "چالش فنی",
      solution: "رویکرد",
      limits: "محدودیت فعلی",
      next: "بهبود بعدی",
      live: "مشاهده نسخه زنده",
      source: "مشاهده مخزن"
    }
  }
};

export function getContent(locale) {
  return content[locale] || content.fa;
}

export function getProject(slug, locale) {
  const project = projects[slug];

  if (!project) return null;

  return {
    ...project,
    ...project[locale]
  };
}
