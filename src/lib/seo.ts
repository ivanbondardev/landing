import { useEffect } from "react";
import { SITE } from "../config/site";
import { localizePath } from "../i18n/helpers";
import type { Locale, PageMeta } from "../i18n/types";
import { CASES } from "../data/cases";
import { ARTICLES } from "../data/articles";

export function buildPersonJsonLd(locale: Locale): Record<string, unknown> {
  const isUk = locale === "uk";
  const sameAs = [SITE.author.linkedin, SITE.author.github].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.domain}/#person`,
    name: isUk ? SITE.author.nameUk : SITE.author.nameEn,
    jobTitle: isUk ? SITE.author.roleUk : SITE.author.roleEn,
    url: `${SITE.domain}/`,
    image: `${SITE.domain}${SITE.author.avatar}`,
    sameAs,
    homeLocation: {
      "@type": "Place",
      name: "Poland",
    },
    knowsAbout: [
      "AI Solution Architecture",
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models (LLMs)",
      "E-commerce Architecture",
      "Data Products",
      "Workflow Automation",
    ],
    ...(SITE.author.email ? { email: SITE.author.email } : {}),
  };
}

export function buildServiceJsonLd(locale: Locale): Record<string, unknown> {
  const isUk = locale === "uk";
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.domain}/#service`,
    name: `${SITE.brand} — ${isUk ? SITE.author.nameUk : SITE.author.nameEn}`,
    url: `${SITE.domain}${localizePath("/", locale)}`,
    description: isUk ? SITE.seo.uk.description : SITE.seo.en.description,
    founder: { "@id": `${SITE.domain}/#person` },
    foundingDate: SITE.foundedYear,
    areaServed: "Worldwide",
    availableLanguage: ["en", "uk"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isUk ? "Послуги AI-архітектури та розробки" : "AI Architecture & Engineering Services",
      itemListElement: [
        {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          itemOffered: {
            "@type": "Service",
            name: isUk ? "Feasibility-дзвінок (2 год)" : "Technical Feasibility Call (2 hours)",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isUk ? "Discovery Blueprint (6 артефактів)" : "6-Artifact Discovery Blueprint",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isUk ? "PoC / Продакшн-білд / Порятунок прототипу" : "PoC, Bounded Build, Production Delivery & Rescue",
          },
        },
      ],
    },
  };
}

export function buildWebSiteJsonLd(locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.domain}/#website`,
    url: `${SITE.domain}/`,
    name: SITE.brand,
    inLanguage: locale === "uk" ? "uk-UA" : "en-US",
    publisher: { "@id": `${SITE.domain}/#person` },
  };
}

export function getMetaForRoute(basePath: string, locale: Locale): PageMeta {
  const isUk = locale === "uk";
  const canonicalPath = localizePath(basePath, locale);

  if (basePath === "/") {
    return {
      title: isUk ? SITE.seo.uk.title : SITE.seo.en.title,
      description: isUk ? SITE.seo.uk.description : SITE.seo.en.description,
      canonicalPath,
      jsonLd: [buildPersonJsonLd(locale), buildServiceJsonLd(locale), buildWebSiteJsonLd(locale)],
    };
  }

  if (basePath.startsWith("/case-studies/")) {
    const slug = basePath.replace("/case-studies/", "");
    const item = CASES.find((c) => c.slug === slug);
    if (item) {
      return {
        title: `${item.headline[locale]} · ${SITE.brand}`,
        description: item.context[locale].slice(0, 155),
        canonicalPath,
        type: "article",
        jsonLd: [buildPersonJsonLd(locale)],
      };
    }
  }

  if (basePath.startsWith("/articles/")) {
    const slug = basePath.replace("/articles/", "");
    const article = ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title[locale]} · ${SITE.brand}`,
        description: article.excerpt[locale].slice(0, 155),
        canonicalPath,
        type: "article",
        publishedTime: article.publishedAt,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title[locale],
            description: article.excerpt[locale],
            datePublished: article.publishedAt,
            inLanguage: isUk ? "uk-UA" : "en-US",
            author: { "@id": `${SITE.domain}/#person` },
            mainEntityOfPage: `${SITE.domain}${canonicalPath}`,
          },
          buildPersonJsonLd(locale),
        ],
      };
    }
  }

  const staticMap: Record<string, { en: [string, string]; uk: [string, string] }> = {
    "/methodology": {
      en: [
        "Delivery Methodology · ivbon",
        "Five checkpoints, four right-sized paths (PoC, bounded build, full production, rescue), and six client-owned blueprint artifacts.",
      ],
      uk: [
        "Методологія доставки · ivbon",
        "П’ять чекпоінтів, чотири адаптивні шляхи (PoC, обмежений білд, продакшн, rescue) та шість портативних артефактів.",
      ],
    },
    "/benchmarking": {
      en: [
        "SaaS vs Agency vs In-House vs Solo AI Architect · ivbon",
        "An honest comparison of four ways to ship production AI across timeline, IP ownership, lock-in, and overhead.",
      ],
      uk: [
        "SaaS vs Агенція vs Найм vs Соло AI-архітектор · ivbon",
        "Чесне порівняння чотирьох способів запуску AI в продакшн за строками, власністю коду, lock-in і витратами.",
      ],
    },
    "/specialisations": {
      en: [
        "AI Specialisations & Domains · ivbon",
        "LLMs, RAG, AI agents, search & personalisation, document AI across e-commerce, B2B ops, SaaS, and private VPC environments.",
      ],
      uk: [
        "Спеціалізації та домени · ivbon",
        "LLM, RAG, AI-агенти, пошук і персоналізація, Document AI для e-commerce, B2B-операцій, SaaS і приватних VPC.",
      ],
    },
    "/data-foundation": {
      en: [
        "Data Foundation for Production AI · ivbon",
        "Why production AI failures start upstream of the model — contracts, identity resolution, ACLs, eval datasets, and telemetry.",
      ],
      uk: [
        "Фундамент даних для AI у продакшні · ivbon",
        "Чому збої AI починаються до моделі: дата-контракти, резолюція сутностей, ACL, golden-датасети й телеметрія.",
      ],
    },
    "/case-studies": {
      en: [
        "Cases & Reference Architectures · ivbon",
        "Representative AI delivery blueprints filtered by operational bottleneck: prototype rescue, data foundation, ownership handover, and PoC.",
      ],
      uk: [
        "Кейси та типові архітектури · ivbon",
        "Репрезентативні архітектурні блупринти з фільтром за типом задачі: порятунок прототипу, дані, передача власності, PoC.",
      ],
    },
    "/resources": {
      en: [
        "Engineering Articles & Field Notes · ivbon",
        "Practical writing on AI feasibility, Discovery Blueprints, MLOps, AI catalog visibility, and solo vs agency delivery.",
      ],
      uk: [
        "Інженерні статті та нотатки · ivbon",
        "Практичні матеріали про AI feasibility, Discovery Blueprint, MLOps, видимість даних для AI та модель доставки.",
      ],
    },
    "/expert-quiz": {
      en: [
        "AI Readiness Quiz · ivbon",
        "Eight weighted questions across data readiness, problem clarity, ownership, and risk to determine your lightest next step.",
      ],
      uk: [
        "AI Readiness Quiz — оцінка готовності · ivbon",
        "Вісім зважених питань по даних, чіткості задачі, власності та ризиках для вибору оптимального наступного кроку.",
      ],
    },
    "/book-a-call": {
      en: [
        "Book a Free Feasibility Call · ivbon",
        "Schedule a free 2-hour technical feasibility session directly with AI Solution Architect Ivan Bondar.",
      ],
      uk: [
        "Забронювати Feasibility-дзвінок · ivbon",
        "Безкоштовна 2-годинна технічна сесія напряму з AI Solution Architect Іваном Бондарем.",
      ],
    },
    "/architect-feedback": {
      en: [
        "Ask an Architect (Async Assessment) · ivbon",
        "Share your AI idea, workflow bottleneck, or stalled prototype and get a structured written assessment within one business day.",
      ],
      uk: [
        "Запитати архітектора (асинхронний розбір) · ivbon",
        "Надішліть опис ідеї чи застряглого прототипу й отримайте структуровану письмову оцінку за один робочий день.",
      ],
    },
    "/contact": {
      en: [
        "Contact Ivan Bondar · ivbon",
        "Direct contact channels to AI Solution Architect Ivan Bondar — no account managers or sales queues.",
      ],
      uk: [
        "Контакти — Іван Бондар · ivbon",
        "Прямі канали зв’язку з AI Solution Architect Іваном Бондарем — без акаунт-менеджерів і черг.",
      ],
    },
    "/privacy": {
      en: ["Privacy Policy · ivbon", "Minimal data collection policy: zero tracking cookies, zero data brokering."],
      uk: ["Політика приватності · ivbon", "Мінімалістична політика даних: без рекламних cookies і передачі третім сторонам."],
    },
    "/security": {
      en: ["Security & Responsible Disclosure · ivbon", "Security principles and responsible vulnerability disclosure policy for ivbon.dev."],
      uk: ["Безпека та відповідальне розкриття · ivbon", "Принципи безпеки та політика відповідального повідомлення про вразливості ivbon.dev."],
    },
  };

  const found = staticMap[basePath];
  const [title, description] = found
    ? found[locale]
    : [isUk ? SITE.seo.uk.title : SITE.seo.en.title, isUk ? SITE.seo.uk.description : SITE.seo.en.description];

  return {
    title,
    description,
    canonicalPath,
    jsonLd: [buildPersonJsonLd(locale)],
  };
}

export function renderHeadTags(basePath: string, locale: Locale): string {
  const meta = getMetaForRoute(basePath, locale);
  const canonicalUrl = `${SITE.domain}${meta.canonicalPath}`;
  const enUrl = `${SITE.domain}${localizePath(basePath, "en")}`;
  const ukUrl = `${SITE.domain}${localizePath(basePath, "uk")}`;
  const ogAlt = locale === "uk" ? SITE.seo.uk.ogAlt : SITE.seo.en.ogAlt;

  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="author" content="${esc(locale === "uk" ? SITE.author.nameUk : SITE.author.nameEn)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${esc(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${esc(enUrl)}" />`,
    `<link rel="alternate" hreflang="uk" href="${esc(ukUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${esc(enUrl)}" />`,
    `<meta property="og:type" content="${meta.type || "website"}" />`,
    `<meta property="og:site_name" content="${esc(SITE.brand)}" />`,
    `<meta property="og:locale" content="${locale === "uk" ? "uk_UA" : "en_US"}" />`,
    `<meta property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${esc(`${SITE.domain}${SITE.author.avatar}`)}" />`,
    `<meta property="og:image:alt" content="${esc(ogAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
  ];

  if (meta.publishedTime) {
    tags.push(`<meta property="article:published_time" content="${esc(meta.publishedTime)}" />`);
  }

  for (const schema of meta.jsonLd || []) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(schema)}</script>`);
  }

  return tags.join("\n    ");
}

export function usePageSeo(basePath: string, locale: Locale): void {
  useEffect(() => {
    const meta = getMetaForRoute(basePath, locale);
    document.title = meta.title;
    document.documentElement.lang = locale === "uk" ? "uk" : "en";
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute("href", `${SITE.domain}${meta.canonicalPath}`);
  }, [basePath, locale]);
}
