import type { Localized } from "../i18n/types";

export interface SpecialisationTab {
  id: string;
  group: "technology" | "domain";
  label: Localized;
  headline: Localized;
  summary: Localized;
  failureModes: Localized<string[]>;
  architecturePattern: Localized<string[]>;
  relatedCaseSlugs: string[];
}

export const SPECIALISATIONS: SpecialisationTab[] = [
  {
    id: "llms",
    group: "technology",
    label: { en: "LLMs & Extraction", uk: "LLM та екстракція" },
    headline: {
      en: "Structured LLM pipelines with deterministic validation and cost ceilings.",
      uk: "Структуровані LLM-пайплайни з детермінованою валідацією та лімітами витрат.",
    },
    summary: {
      en: "Production LLM work is mostly systems engineering: strict schemas, model tiering, caching, confidence thresholds, and graceful human escalation.",
      uk: "Продакшн-робота з LLM — це передусім системна інженерія: жорсткі схеми, роутинг моделей, кешування, пороги впевненості та коректна ескалація на людину.",
    },
    failureModes: {
      en: [
        "Prompt-only prototypes breaking on edge-case inputs",
        "Unbounded token spend from oversized context windows",
        "Silent quality drift after provider model updates",
      ],
      uk: [
        "Прототипи на «голих промптах», що ламаються на граничних кейсах",
        "Неконтрольовані витрати токенів через роздутий контекст",
        "Тиха деградація якості після оновлень моделей провайдером",
      ],
    },
    architecturePattern: {
      en: [
        "Strict JSON schema enforcement + programmatic post-validation",
        "Tiered routing (small fast model first, frontier model on low confidence)",
        "Versioned prompt registry + automated golden-set regression in CI",
      ],
      uk: [
        "Жорсткі JSON-схеми + програмна поствалідація результатів",
        "Каскадний роутинг (швидка модель спершу, велика — при низькій впевненості)",
        "Версіонований реєстр промптів + автоматичні регресійні eval-и в CI",
      ],
    },
    relatedCaseSlugs: ["document-extraction-pipeline", "gpt-wrapper-rescue"],
  },
  {
    id: "rag",
    group: "technology",
    label: { en: "RAG & Knowledge", uk: "RAG і бази знань" },
    headline: {
      en: "Grounded retrieval with permissions, citations, and measurable recall.",
      uk: "Пошук із правами доступу, посиланнями на джерела та вимірюваною повнотою.",
    },
    summary: {
      en: "Naive vector search fails as soon as documents change, tables matter, or access control is required. Real RAG combines hybrid search, reranking, and strict ACL filtering.",
      uk: "Наївний векторний пошук ламається, щойно оновлюються документи, з’являються таблиці або права доступу. Справжній RAG поєднує гібридний пошук, реранкінг і ACL-фільтрацію.",
    },
    failureModes: {
      en: [
        "Chunking that slices tables and regulatory clauses in half",
        "Permission leaks across internal teams or clients",
        "Stale indexes out of sync with source systems",
      ],
      uk: [
        "Чанкінг, який розрізає таблиці й нормативні пункти навпіл",
        "Витік документів між командами чи клієнтами без ACL",
        "Застарілі індекси, що не синхронізуються з джерелами",
      ],
    },
    architecturePattern: {
      en: [
        "Layout-aware parsing + metadata-enriched semantic chunking",
        "Hybrid BM25 + dense vector retrieval with cross-encoder reranking",
        "Document-level ACL enforcement prior to context assembly + inline citations",
      ],
      uk: [
        "Парсинг зі збереженням структури + чанкінг із метаданими",
        "Гібридний пошук BM25 + вектори з cross-encoder реранкінгом",
        "Перевірка ACL на рівні документів до генерації + точні цитати",
      ],
    },
    relatedCaseSlugs: ["private-rag-knowledge-base"],
  },
  {
    id: "agents",
    group: "technology",
    label: { en: "AI Agents & Workflows", uk: "AI-агенти й воркфлоу" },
    headline: {
      en: "Bounded operational agents with tool permissions and human-in-the-loop checkpoints.",
      uk: "Керовані операційні агенти з обмеженими правами інструментів і контролем людини.",
    },
    summary: {
      en: "Autonomous loops without guardrails are liabilities. I build state-machine workflows where LLMs handle unstructured reasoning while deterministic code enforces every state transition.",
      uk: "Автономні цикли без обмежень — це ризик. Я будую state-machine воркфлоу, де LLM вирішує неструктуровані задачі, а детермінований код контролює кожен перехід стану.",
    },
    failureModes: {
      en: [
        "Infinite tool-calling loops burning API budgets",
        "Unverified write actions mutating CRM/ERP records",
        "Zero audit trail when an agent makes a wrong decision",
      ],
      uk: [
        "Нескінченні цикли виклику інструментів, що спалюють бюджет",
        "Неперевірені дії запису в CRM/ERP без підтвердження",
        "Відсутність журналу аудиту для розбору помилкових рішень",
      ],
    },
    architecturePattern: {
      en: [
        "Explicit state graph with step caps, timeouts, and idempotent tools",
        "Read-only vs approval-gated write tool separation",
        "Full trace logging of inputs, tool payloads, costs, and human overrides",
      ],
      uk: [
        "Явний граф станів із лімітами кроків, таймаутами та ідемпотентністю",
        "Розділення read-only інструментів і write-дій із підтвердженням",
        "Повне трасування входів, викликів, вартості й ручних правок",
      ],
    },
    relatedCaseSlugs: ["operations-triage-agent"],
  },
  {
    id: "personalisation",
    group: "technology",
    label: { en: "Search & Personalisation", uk: "Пошук і персоналізація" },
    headline: {
      en: "Catalog intelligence, semantic search, and recommendations built from the identity layer up.",
      uk: "Інтелект каталогів, семантичний пошук і рекомендації від шару ідентичності даних.",
    },
    summary: {
      en: "Most recommendation projects underperform because identity and catalog attributes are fragmented upstream — not because the ranking model is weak.",
      uk: "Більшість рекомендаційних систем провалюються через фрагментовану ідентичність і брудні атрибути каталогу, а не через слабкість моделі.",
    },
    failureModes: {
      en: [
        "High zero-result rate on long-tail natural-language queries",
        "Broken cross-session user stitching causing cold-start loops",
        "Unstructured product specs invisible to both site search and external AI agents",
      ],
      uk: [
        "Висока частка нульової видачі на природні пошукові запити",
        "Розірвані сесії користувачів, що повертають їх у cold-start",
        "Неструктуровані характеристики товарів, невидимі для пошуку та AI-агентів",
      ],
    },
    architecturePattern: {
      en: [
        "Attribute normalization & structured fitment/taxonomy pipeline",
        "Hybrid lexical + semantic query understanding with business-rule boosts",
        "Online A/B instrumentation tied to revenue per session, not offline clicks",
      ],
      uk: [
        "Нормалізація атрибутів і структуровані таксономії/сумісність",
        "Гібридний лексико-семантичний пошук із бізнес-правилами ранжування",
        "Онлайн A/B-вимірювання за доходом на сесію, а не лише кліками",
      ],
    },
    relatedCaseSlugs: ["catalog-semantic-search-data"],
  },
  {
    id: "vision",
    group: "technology",
    label: { en: "Document & Vision AI", uk: "Документи та Vision AI" },
    headline: {
      en: "Multimodal OCR, layout parsing, and visual inspection calibrated to real error costs.",
      uk: "Мультимодальний OCR, парсинг складних документів і візуальний контроль якості.",
    },
    summary: {
      en: "From multi-page invoices and PDFs to visual QA, accuracy alone is misleading. Systems are calibrated on precision/recall curves and route uncertain items to human review.",
      uk: "Від багатосторінкових інвойсів і PDF до візуального контролю якості: сама лише «точність» оманлива. Системи калібруються за precision/recall із маршрутизацією сумнівних кейсів на перевірку.",
    },
    failureModes: {
      en: [
        "Optimizing global accuracy while missing rare high-cost defects",
        "Brittle OCR on rotated scans, stamps, and nested tables",
        "No active-learning loop to feed human corrections back",
      ],
      uk: [
        "Оптимізація загальної точності при пропуску дорогих рідкісних помилок",
        "Крихкий OCR на сканах, печатках і вкладених таблицях",
        "Відсутність циклу донавчання на основі ручних виправлень",
      ],
    },
    architecturePattern: {
      en: [
        "Multimodal extraction + cross-field arithmetic & business-rule checks",
        "Confidence-calibrated triage (auto-approve vs human verification queue)",
        "Correction capture pipeline feeding continuous evaluation sets",
      ],
      uk: [
        "Мультимодальна екстракція + арифметичні та бізнес-перевірки полів",
        "Калібрований тріаж за впевненістю (авто-підтвердження vs черга рев’ю)",
        "Збір ручних правок для постійного розширення eval-наборів",
      ],
    },
    relatedCaseSlugs: ["document-extraction-pipeline"],
  },
  {
    id: "ecommerce",
    group: "domain",
    label: { en: "E-Commerce & Catalogs", uk: "E-Commerce і каталоги" },
    headline: {
      en: "Search, product data enrichment, returns automation, and AI-agent catalog visibility.",
      uk: "Пошук, збагачення каталогів, автоматизація повернень і видимість товарів для AI-агентів.",
    },
    summary: {
      en: "Turn messy supplier feeds and multi-thousand SKU catalogs into clean structured data that powers semantic search, support automation, and machine-readable commerce.",
      uk: "Перетворюємо хаотичні фіди постачальників і великі SKU-каталоги на чисті структуровані дані для пошуку, підтримки та AI-комерції.",
    },
    failureModes: {
      en: ["Inconsistent supplier attributes", "High support volume on order/return lookups", "Product specs hidden behind JS walls"],
      uk: ["Неузгоджені атрибути постачальників", "Перевантаження підтримки типовими запитами", "Специфікації приховані за JS-стінами"],
    },
    architecturePattern: {
      en: ["Automated SKU attribute normalization", "Hybrid search + structured schema.org output", "Bounded returns & order-triage agent"],
      uk: ["Автоматична нормалізація SKU-атрибутів", "Гібридний пошук + чистий schema.org", "Керований агент обробки повернень"],
    },
    relatedCaseSlugs: ["catalog-semantic-search-data", "operations-triage-agent"],
  },
  {
    id: "operations",
    group: "domain",
    label: { en: "B2B Operations & Finance", uk: "B2B-операції та фінанси" },
    headline: {
      en: "Eliminate repetitive back-office document work without surrendering auditability.",
      uk: "Прибираємо рутинну роботу з документами бек-офісу зі збереженням повної підзвітності.",
    },
    summary: {
      en: "Reconcile invoices, contracts, KYC packs, and CRM updates with verifiable field-level citations and strict approval thresholds.",
      uk: "Звіряємо інвойси, контракти, пакети документів і оновлення CRM із точними цитатами полів і прозорими правилами погодження.",
    },
    failureModes: {
      en: ["Copy-paste bottlenecks across ERP/CRM/spreadsheets", "Unverifiable AI summaries", "Manual exception handling chaos"],
      uk: ["Ручне перенесення даних між ERP/CRM/таблицями", "Неперевірені AI-резюме", "Хаос у роботі з винятками"],
    },
    architecturePattern: {
      en: ["Document ingestion + deterministic cross-checks", "Exception-only human review queue", "Immutable audit log per decision"],
      uk: ["Інджестія документів + детерміновані звірки", "Черга перевірки лише для винятків", "Незмінний журнал аудиту рішень"],
    },
    relatedCaseSlugs: ["document-extraction-pipeline", "operations-triage-agent"],
  },
  {
    id: "saas-products",
    group: "domain",
    label: { en: "SaaS & AI Products", uk: "SaaS та AI-продукти" },
    headline: {
      en: "Graduate fragile LLM features and GPT wrappers into reliable, unit-profitable product features.",
      uk: "Переводимо крихкі LLM-фічі й GPT-обгортки у стабільний, економічно здоровий продукт.",
    },
    summary: {
      en: "For product teams whose initial AI prototype worked in demos but suffers from slow latency, prompt regressions, or runaway API costs in production.",
      uk: "Для продуктових команд, чий перший AI-прототип спрацював на демо, але страждає від затримок, регресій промптів чи високої вартості в продакшні.",
    },
    failureModes: {
      en: ["No automated evals before shipping prompt edits", "High p95 latency breaking UX", "Margin erosion on heavy power users"],
      uk: ["Відсутність авто-eval перед релізом правок", "Висока p95-затримка, що псує UX", "Розмивання маржі на активних користувачах"],
    },
    architecturePattern: {
      en: ["Streaming UX + semantic caching + model tiering", "CI eval gates blocking regressions", "Per-tenant metering and cost guardrails"],
      uk: ["Стрімінг + кешування + роутинг моделей", "CI eval-гейти проти регресій", "По-тенантний облік і ліміти витрат"],
    },
    relatedCaseSlugs: ["gpt-wrapper-rescue", "feasibility-first-market-intel"],
  },
  {
    id: "private-ai",
    group: "domain",
    label: { en: "Private & Regulated AI", uk: "Приватний і регульований AI" },
    headline: {
      en: "Zero-data-retention and VPC-isolated AI systems for sensitive legal, health, and enterprise data.",
      uk: "Ізольовані AI-системи у вашому VPC без витоку даних для чутливих доменів.",
    },
    summary: {
      en: "When public third-party APIs or data retention policies are off the table, deploy open-weight models or private cloud endpoints inside your security boundary.",
      uk: "Коли публічні API або збереження даних у вендора неприйнятні — розгортаємо open-weight моделі або приватні ендпоінти всередині вашого периметра безпеки.",
    },
    failureModes: {
      en: ["Shadow AI usage leaking proprietary docs", "Over-provisioned GPU clusters burning cash", "Weak RBAC in internal search"],
      uk: ["Тіньове використання AI з витоком документів", "Переоцінені GPU-кластери з зайвими витратами", "Слабкий RBAC у внутрішньому пошуку"],
    },
    architecturePattern: {
      en: ["VPC / on-prem deployment with zero external egress", "PII redaction middleware & RBAC-filtered retrieval", "Right-sized quantized inference with autoscaling"],
      uk: ["VPC / on-prem деплой без зовнішнього витоку", "PII-редакція та RBAC-фільтрація пошуку", "Оптимізований квантований інференс з автоскейлінгом"],
    },
    relatedCaseSlugs: ["private-rag-knowledge-base"],
  },
];

export const DATA_FOUNDATION_PILLARS: Array<{
  code: string;
  title: Localized;
  body: Localized;
}> = [
  {
    code: "01",
    title: { en: "Unified source contracts", uk: "Єдині контракти джерел" },
    body: {
      en: "Explicit schemas, freshness checks, and lineage between CRM, ERP, databases, and document stores.",
      uk: "Чіткі схеми, перевірки свіжості та простежуваність між CRM, ERP, базами й сховищами документів.",
    },
  },
  {
    code: "02",
    title: { en: "Identity & entity resolution", uk: "Резолюція сутностей і ідентичності" },
    body: {
      en: "Deduplicated customers, products, and accounts so models reason over one clean record instead of five conflicting copies.",
      uk: "Дедупліковані клієнти, товари й акаунти, щоб модель працювала з одним чистим записом замість п’яти суперечливих копій.",
    },
  },
  {
    code: "03",
    title: { en: "Access & PII boundaries", uk: "Межі доступу та PII" },
    body: {
      en: "Row-level permissions and sensitive-field redaction enforced before data ever reaches an embedding index or LLM.",
      uk: "Права доступу на рівні записів і маскування PII ще до потрапляння даних у векторний індекс чи LLM.",
    },
  },
  {
    code: "04",
    title: { en: "Golden evaluation datasets", uk: "Золоті набори для оцінки" },
    body: {
      en: "Curated, versioned real-world examples that turn subjective quality debates into objective regression checks.",
      uk: "Версіоновані реальні приклади, що переводять суперечки про якість у точні автоматизовані перевірки.",
    },
  },
  {
    code: "05",
    title: { en: "Observable operational telemetry", uk: "Операційна телеметрія" },
    body: {
      en: "Latency, cost per task, fallback rates, and drift signals logged from day one — useful even outside AI.",
      uk: "Затримки, вартість задачі, частка fallback-ів і дрейф даних із першого дня — корисно навіть поза AI.",
    },
  },
];
