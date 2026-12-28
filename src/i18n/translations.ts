export const translations = {
  en: {
    navigation: {
      home: "Home",
      about: "About",
      products: "Products",
      services: "Services",
      contact: "Contact",
      language: "العربية",
    },

    hero: {
      eyebrow: "Technology built around real needs",
      title: "Building practical digital solutions for a connected world.",
      description:
        "Owlozan Technologies develops software and digital platforms that help businesses, institutions, and communities work more effectively.",
      primaryAction: "Explore our products",
      secondaryAction: "Learn about Owlozan",
    },

    about: {
      title: "Technology with a practical purpose",
      description:
        "We focus on creating useful, reliable, and adaptable digital solutions, with an understanding of local needs and a vision for broader markets.",
    },

    products: {
      title: "Our products and platforms",
      description:
        "A growing portfolio of software and digital platforms across different sectors.",
      items: {
        diagnostics: {
          name: "KodNaQi Diagnostics",
          description:
            "Desktop-first medical laboratory management software with mobile support and offline capabilities.",
        },
        diagnosticsOffline: {
          name: "KodNaQi Diagnostics Offline",
          description:
            "A dedicated offline product for medical laboratory workflows.",
        },
        academy: {
          name: "KodNaQi Academy Platform",
          description:
            "An online educational platform for structured learning and knowledge sharing.",
        },
        pharmacy: {
          name: "KodNaQi Pharmacy",
          description:
            "A pharmacy management platform. Product readiness and availability are subject to confirmation.",
        },
        multistore: {
          name: "Multistore",
          description:
            "A multi-store commerce system currently under development.",
        },
        business: {
          name: "Owlozan Business",
          description:
            "A planned business platform within the Owlozan ecosystem.",
        },
      },
    },

    contribution: {
      title: "Community contributions",
      university: "East Sudan University Public Portal",
      description:
        "A voluntary contribution supporting public access to university information and services.",
    },

    footer: {
      description: "Practical technology. Meaningful digital progress.",
      rights: "All rights reserved.",
    },
  },

  ar: {
    navigation: {
      home: "الرئيسية",
      about: "من نحن",
      products: "المنتجات",
      services: "الخدمات",
      contact: "اتصل بنا",
      language: "English",
    },

    hero: {
      eyebrow: "تقنية تنطلق من الاحتياجات الحقيقية",
      title: "نبني حلولاً رقمية عملية لعالم أكثر اتصالاً.",
      description:
        "تعمل أولوزان للتقنيات على تطوير البرمجيات والمنصات الرقمية لمساعدة الأعمال والمؤسسات والمجتمعات على العمل بكفاءة أكبر.",
      primaryAction: "استكشف منتجاتنا",
      secondaryAction: "تعرّف على أولوزان",
    },

    about: {
      title: "تقنية ذات هدف عملي",
      description:
        "نركز على إنشاء حلول رقمية مفيدة وموثوقة وقابلة للتكيف، مع فهم الاحتياجات المحلية ورؤية للتوسع نحو أسواق أوسع.",
    },

    products: {
      title: "منتجاتنا ومنصاتنا",
      description:
        "محفظة متنامية من البرمجيات والمنصات الرقمية في قطاعات متنوعة.",
      items: {
        diagnostics: {
          name: "KodNaQi Diagnostics",
          description:
            "نظام لإدارة المختبرات الطبية، يعتمد أساساً على الحاسوب مع دعم الهواتف وإمكانات العمل دون اتصال بالإنترنت.",
        },
        diagnosticsOffline: {
          name: "KodNaQi Diagnostics Offline",
          description:
            "منتج مستقل للعمل دون اتصال بالإنترنت في بيئات المختبرات الطبية.",
        },
        academy: {
          name: "KodNaQi Academy Platform",
          description:
            "منصة تعليمية عبر الإنترنت للتعلم المنظم ومشاركة المعرفة.",
        },
        pharmacy: {
          name: "KodNaQi Pharmacy",
          description:
            "منصة لإدارة الصيدليات، ويظل مستوى الجاهزية والتوفر خاضعاً للتحقق.",
        },
        multistore: {
          name: "Multistore",
          description:
            "نظام للتجارة وإدارة المتاجر المتعددة، قيد التطوير حالياً.",
        },
        business: {
          name: "Owlozan Business",
          description:
            "منصة أعمال مخطط لها ضمن منظومة أولوزان.",
        },
      },
    },

    contribution: {
      title: "مساهمات مجتمعية",
      university: "البوابة العامة لجامعة شرق السودان",
      description:
        "مساهمة تطوعية لدعم إتاحة المعلومات والخدمات الجامعية للجمهور.",
    },

    footer: {
      description: "تقنية عملية. وتقدم رقمي ذو معنى.",
      rights: "جميع الحقوق محفوظة.",
    },
  },
} as const;

export type Locale = keyof typeof translations;

export function getDictionary(locale: string) {
  return translations[locale === "ar" ? "ar" : "en"];
}
