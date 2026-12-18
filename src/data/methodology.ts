import type { Localized } from "../i18n/types";

export interface Checkpoint {
  id: number;
  code: string;
  name: Localized;
  duration: Localized;
  summary: Localized;
  deliverables: Localized<string[]>;
}

export interface DeliveryPath {
  id: "full" | "poc" | "bounded" | "rescue";
  name: Localized;
  timeline: Localized;
  bestFor: Localized;
  summary: Localized;
  activeCheckpoints: number[];
}

export interface BlueprintArtifact {
  code: string;
  name: Localized;
  description: Localized;
  whyItMatters: Localized;
}

export interface BenchmarkRow {
  dimension: Localized;
  saas: Localized;
  agency: Localized;
  inhouse: Localized;
  solo: Localized;
}

export const CHECKPOINTS: Checkpoint[] = [
  {
    id: 1,
    code: "01",
    name: { en: "Feasibility Call", uk: "Feasibility-дзвінок" },
    duration: { en: "Free · 2 hours", uk: "Безкоштовно · 2 год" },
    summary: {
      en: "Stress-test your idea against actual data, integrations, latency, and cost ceilings — with an honest Go / No-Go verdict.",
      uk: "Стрес-тест ідеї об реальні дані, інтеграції, затримки й бюджет — із чесним вердиктом Go / No-Go.",
    },
    deliverables: {
      en: ["Technical feasibility verdict", "Risk & bottleneck map", "Recommended lightest path"],
      uk: ["Вердикт технічної доцільності", "Карта ризиків і вузьких місць", "Рекомендований найлегший шлях"],
    },
  },
  {
    id: 2,
    code: "02",
    name: { en: "Discovery & Blueprint", uk: "Discovery & Blueprint" },
    duration: { en: "1–2 weeks", uk: "1–2 тижні" },
    summary: {
      en: "Turn ambiguity into six concrete, client-owned engineering artifacts before committing to full build spend.",
      uk: "Перетворюємо невизначеність на шість конкретних інженерних артефактів у власності клієнта до початку повної розробки.",
    },
    deliverables: {
      en: ["System architecture & data contracts", "Eval rubric & baseline metrics", "Scoped WBS, cost model & build plan"],
      uk: ["Системна архітектура і дата-контракти", "Рубрика оцінки та бейзлайн-метрики", "Деталізований WBS, модель витрат і план"],
    },
  },
  {
    id: 3,
    code: "03",
    name: { en: "Concept Validation (PoC)", uk: "Перевірка концепції (PoC)" },
    duration: { en: "2–4 weeks", uk: "2–4 тижні" },
    summary: {
      en: "Prove accuracy, latency, and unit economics on real (not cherry-picked) production data samples.",
      uk: "Доводимо точність, швидкість і юніт-економіку на реальних (а не «причесаних») зразках даних.",
    },
    deliverables: {
      en: ["Working vertical slice on real data", "Automated offline eval report", "Go / pivot / stop decision memo"],
      uk: ["Робочий вертикальний зріз на реальних даних", "Звіт офлайн-оцінки якості", "Рішення Go / Pivot / Stop"],
    },
  },
  {
    id: 4,
    code: "04",
    name: { en: "Production Build", uk: "Продакшн-розробка" },
    duration: { en: "4–10 weeks", uk: "4–10 тижнів" },
    summary: {
      en: "Ship hardened pipelines, guardrails, deterministic fallbacks, observability, and CI/CD inside your cloud or VPC.",
      uk: "Збираємо надійні пайплайни, guardrails, детерміновані fallback-и, моніторинг і CI/CD у вашій інфраструктурі.",
    },
    deliverables: {
      en: ["Production codebase in your repo", "Evaluation & regression CI suite", "Security & cost-cap controls"],
      uk: ["Продакшн-код у вашому репозиторії", "CI-набір регресійних eval-тестів", "Контроль безпеки та лімітів витрат"],
    },
  },
  {
    id: 5,
    code: "05",
    name: { en: "Handover & Scale", uk: "Передача та масштабування" },
    duration: { en: "1–2 weeks", uk: "1–2 тижні" },
    summary: {
      en: "Document decisions, train your engineers or ops team, configure drift alerts, and hand over full operational ownership.",
      uk: "Фіксуємо рішення, навчаємо вашу команду, налаштовуємо алерти деградації та передаємо повне володіння системою.",
    },
    deliverables: {
      en: ["Architecture Decision Records (ADRs)", "Runbooks & incident playbooks", "Zero-lock-in handover session"],
      uk: ["Architecture Decision Records (ADR)", "Ранбуки й інструкції реагування", "Сесія повної передачі без lock-in"],
    },
  },
];

export const DELIVERY_PATHS: DeliveryPath[] = [
  {
    id: "poc",
    name: { en: "PoC Validation Path", uk: "PoC-валідація" },
    timeline: { en: "4–6 weeks", uk: "4–6 тижнів" },
    bestFor: {
      en: "Testing a high-uncertainty AI use case before committing a full product budget or raising stakeholders’ buy-in.",
      uk: "Перевірка складної AI-гіпотези до виділення повного бюджету або для захисту ідеї перед стейкхолдерами.",
    },
    summary: {
      en: "Feasibility Call → working PoC on real data → automated evaluation report and clean repository handover.",
      uk: "Feasibility-дзвінок → робочий PoC на реальних даних → звіт оцінки якості та чиста передача репозиторію.",
    },
    activeCheckpoints: [1, 3],
  },
  {
    id: "bounded",
    name: { en: "Bounded Build Sprint", uk: "Обмежений білд-спринт" },
    timeline: { en: "4–8 weeks", uk: "4–8 тижнів" },
    bestFor: {
      en: "Clear operational workflows, internal AI tools, or data products where the architecture is straightforward.",
      uk: "Зрозумілі операційні процеси, внутрішні AI-інструменти або дата-продукти з чіткою архітектурою.",
    },
    summary: {
      en: "Feasibility Call → lightweight scoping → focused production build → documentation and clean handover.",
      uk: "Feasibility-дзвінок → легкий скоупінг → сфокусована розробка → документація і передача.",
    },
    activeCheckpoints: [1, 4, 5],
  },
  {
    id: "full",
    name: { en: "Full Production Path", uk: "Повний продакшн-цикл" },
    timeline: { en: "8–16 weeks", uk: "8–16 тижнів" },
    bestFor: {
      en: "Customer-facing AI systems, strict accuracy/compliance targets, or messy upstream data integrations.",
      uk: "Клієнтські AI-системи, жорсткі вимоги до точності/комплаєнсу або складні інтеграції з даними.",
    },
    summary: {
      en: "All five checkpoints: Feasibility → 6-Artifact Blueprint → PoC → Production Build → Scale & Handover.",
      uk: "Усі п’ять чекпоінтів: Feasibility → Blueprint із 6 артефактів → PoC → Продакшн → Передача.",
    },
    activeCheckpoints: [1, 2, 3, 4, 5],
  },
  {
    id: "rescue",
    name: { en: "Prototype Rescue Path", uk: "Порятунок прототипу" },
    timeline: { en: "3–8 weeks", uk: "3–8 тижнів" },
    bestFor: {
      en: "Existing demos or vendor-built prototypes that hallucinate, burn tokens, or fail when exposed to real users.",
      uk: "Наявні демо або прототипи від попередніх підрядників, що галюцинують, спалюють бюджет чи падають у продакшні.",
    },
    summary: {
      en: "Feasibility Call → rapid architecture & eval audit → re-architecture of failure points → hardened release.",
      uk: "Feasibility-дзвінок → швидкий аудит архітектури й eval-ів → реінжиніринг слабких місць → стабільний реліз.",
    },
    activeCheckpoints: [1, 2, 4, 5],
  },
];

export const BLUEPRINT_ARTIFACTS: BlueprintArtifact[] = [
  {
    code: "ART_01",
    name: { en: "Problem & Metric Spec (PRD)", uk: "Специфікація задачі та метрик (PRD)" },
    description: {
      en: "Explicit business KPIs, baseline performance, failure-cost thresholds, and non-goals.",
      uk: "Чіткі бізнес-KPI, поточний бейзлайн, допустимі пороги помилок і межі скоупу.",
    },
    whyItMatters: {
      en: "Prevents building an impressive demo that solves the wrong bottleneck.",
      uk: "Запобігає створенню ефектного демо, яке не вирішує реальне вузьке місце.",
    },
  },
  {
    code: "ART_02",
    name: { en: "Target System Architecture", uk: "Цільова системна архітектура" },
    description: {
      en: "Component boundaries, data flows, model routing, fallback logic, and security perimeter.",
      uk: "Межі компонентів, потоки даних, маршрутизація моделей, fallback-логіка та периметр безпеки.",
    },
    whyItMatters: {
      en: "Any senior engineer can review or build directly from this blueprint.",
      uk: "Будь-який старший інженер може перевірити або реалізувати систему напряму за цим планом.",
    },
  },
  {
    code: "ART_03",
    name: { en: "Data Readiness & Contract Map", uk: "Аудит готовності даних і контракти" },
    description: {
      en: "Source inventory, schema gaps, PII boundaries, freshness SLAs, and ingestion transformations.",
      uk: "Інвентаризація джерел, прогалини схем, межі PII, SLA свіжості даних і трансформації.",
    },
    whyItMatters: {
      en: "80% of production AI failures originate upstream of the model.",
      uk: "80% збоїв AI у продакшні виникають до моделі — на рівні даних.",
    },
  },
  {
    code: "ART_04",
    name: { en: "Evaluation & Guardrail Harness", uk: "Специфікація оцінки та guardrails" },
    description: {
      en: "Golden dataset design, automated grading criteria, hallucination & latency gates.",
      uk: "Дизайн golden-датасету, автоматизовані критерії оцінки, пороги галюцинацій і затримки.",
    },
    whyItMatters: {
      en: "Turns model quality from subjective vibes into repeatable CI gates.",
      uk: "Переводить якість моделі з суб’єктивних відчуттів у повторювані CI-перевірки.",
    },
  },
  {
    code: "ART_05",
    name: { en: "Unit Economics & Cost Model", uk: "Юніт-економіка та модель витрат" },
    description: {
      en: "Token, retrieval, and compute budgets modeled at 1×, 10×, and 50× traffic.",
      uk: "Прогноз витрат на токени, пошук і обчислення при навантаженні 1×, 10× та 50×.",
    },
    whyItMatters: {
      en: "Eliminates nasty cloud or API bill surprises after launch.",
      uk: "Усуває неприємні сюрпризи в рахунках за API або хмару після релізу.",
    },
  },
  {
    code: "ART_06",
    name: { en: "Delivery WBS & Risk Register", uk: "План реалізації (WBS) і реєстр ризиків" },
    description: {
      en: "Milestone-by-milestone engineering plan, dependencies, and explicit Go/No-Go exit criteria.",
      uk: "Поетапний інженерний план, залежності та чіткі критерії переходу між етапами.",
    },
    whyItMatters: {
      en: "Portable: execute it with me, your in-house team, or any other partner.",
      uk: "Повна портативність: реалізуйте зі мною, власною командою чи іншим підрядником.",
    },
  },
];

export const BENCHMARK_ROWS: BenchmarkRow[] = [
  {
    dimension: { en: "Time to production", uk: "Час до продакшну" },
    saas: { en: "1–3 weeks", uk: "1–3 тижні" },
    agency: { en: "4–7 months", uk: "4–7 місяців" },
    inhouse: { en: "6–12 months (incl. hiring)", uk: "6–12 місяців (з наймом)" },
    solo: { en: "4–12 weeks", uk: "4–12 тижнів" },
  },
  {
    dimension: { en: "Code & IP ownership", uk: "Власність коду та IP" },
    saas: { en: "Vendor-owned", uk: "У вендора" },
    agency: { en: "Often coupled to agency stack", uk: "Часто прив’язана до агенції" },
    inhouse: { en: "Full client ownership", uk: "Повна власність клієнта" },
    solo: { en: "100% client-owned from day 1", uk: "100% власність клієнта з 1-го дня" },
  },
  {
    dimension: { en: "Senior accountability", uk: "Відповідальність сеньйора" },
    saas: { en: "Support ticket queue", uk: "Тікети в підтримку" },
    agency: { en: "Senior sells, junior builds", uk: "Сеньйор продає, джун кодить" },
    inhouse: { en: "High once hired", uk: "Висока після найму" },
    solo: { en: "Same architect scopes & builds", uk: "Той самий архітектор проєктує й кодить" },
  },
  {
    dimension: { en: "Vendor lock-in", uk: "Ризик lock-in" },
    saas: { en: "Very high", uk: "Дуже високий" },
    agency: { en: "Medium–High", uk: "Середній–Високий" },
    inhouse: { en: "None", uk: "Немає" },
    solo: { en: "None (documented handover)", uk: "Немає (повна передача)" },
  },
  {
    dimension: { en: "Overhead / fixed cost", uk: "Накладні витрати" },
    saas: { en: "Low upfront, scales per seat", uk: "Низькі на старті, ростуть із обсягом" },
    agency: { en: "High (PM, AM, bench margins)", uk: "Високі (PM, AM, маржа агенції)" },
    inhouse: { en: "Highest fixed payroll", uk: "Найвищий фіксований ФОП" },
    solo: { en: "Lean milestone-based scope", uk: "Гнучкий етапний скоуп без баласту" },
  },
  {
    dimension: { en: "Best fit", uk: "Коли найкраще підходить" },
    saas: { en: "Commodity workflows with no domain edge", uk: "Типові задачі без унікальної переваги" },
    agency: { en: "Large multi-stream staff augmentation", uk: "Великий аутстаф із десятком потоків" },
    inhouse: { en: "Core long-term AI R&D division", uk: "Постійний внутрішній R&D-відділ AI" },
    solo: { en: "Focused production AI systems, rescues, and MVPs", uk: "Сфокусовані AI-системи, порятунок прототипів, MVP" },
  },
];
