export const SITE = {
  brand: "ivbon",
  brandUpper: "IVBON.DEV",
  domain: "https://ivbon.dev",
  foundedYear: "2024",
  author: {
    nameEn: "Ivan Bondar",
    nameUk: "Іван Бондар",
    roleEn: "Independent AI Solution Architect & Product Engineer",
    roleUk: "Незалежний AI Solution Architect та Product Engineer",
    shortRoleEn: "AI Solution Architect",
    shortRoleUk: "AI Solution Architect",
    avatar: "/images/ivan-bondar.jpg",
    linkedin: "https://www.linkedin.com/in/ivbon/",
    /** Optional direct channels — fill in when ready; empty strings are omitted cleanly from UI & JSON-LD */
    email: "",
    telegram: "",
    github: "",
    calendarUrl: "",
    timezone: "CET / CEST (UTC+1 / UTC+2, Poland)",
  },
  /**
   * Optional JSON POST endpoint for /book-a-call and /architect-feedback forms.
   * When empty, forms seamlessly generate a structured brief with 1-click copy + LinkedIn handoff
   * (zero backend required, works 100% statically).
   */
  formEndpoint: "",
  analytics: {
    /** Optional Plausible domain & first-party proxy script path */
    plausibleScript: "",
  },
  seo: {
    en: {
      title: "ivbon — Ivan Bondar · Stalled AI prototype to production system",
      description:
        "Independent AI Solution Architect & Product Engineer with 13+ years in software engineering. Turning manual workflows, fragmented e-commerce & data products, and stalled AI prototypes into production software.",
      ogAlt: "Ivan Bondar — Independent AI Solution Architect & Product Engineer",
    },
    uk: {
      title: "ivbon — Іван Бондар · Від AI-прототипу до продакшн-системи",
      description:
        "Незалежний AI Solution Architect та Product Engineer із 13+ роками досвіду. Перетворюю ручні процеси, розрізнені дані в e-commerce та застряглі AI-прототипи на робочі продакшн-системи.",
      ogAlt: "Іван Бондар — Незалежний AI Solution Architect та Product Engineer",
    },
  },
} as const;
