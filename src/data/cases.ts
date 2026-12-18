import type { Localized } from "../i18n/types";

export type ProblemCategory = "prototype" | "data" | "handoff" | "feasibility";

export interface CaseStudy {
  slug: string;
  code: string;
  problem: ProblemCategory;
  industry: Localized;
  technology: Localized;
  headline: Localized;
  metric: Localized;
  context: Localized;
  challenge: Localized;
  approach: Localized<string[]>;
  outcome: Localized<string[]>;
  stack: string[];
  timeline: Localized;
}

export const PROBLEM_LABELS: Record<ProblemCategory, Localized> = {
  prototype: { en: "Stalled prototype → production", uk: "Застряглий прототип → продакшн" },
  data: { en: "Fragmented data → AI pipeline", uk: "Розрізнені дані → AI-пайплайн" },
  handoff: { en: "Clean ownership & handover", uk: "Чиста передача та власність" },
  feasibility: { en: "Feasibility-first validation", uk: "Перевірка доцільності (PoC)" },
};

export const CASES: CaseStudy[] = [
  {
    slug: "document-extraction-pipeline",
    code: "CASE_01",
    problem: "prototype",
    industry: { en: "B2B Operations & Finance", uk: "B2B-операції та фінанси" },
    technology: { en: "Document AI & LLMs", uk: "Document AI та LLM" },
    headline: {
      en: "Turning a brittle OCR + prompt script into an auditable document extraction pipeline",
      uk: "Перетворення крихкого OCR-скрипта на аудитований пайплайн екстракції документів",
    },
    metric: { en: "−85% manual review time", uk: "−85% ручної перевірки" },
    context: {
      en: "An operations team processing thousands of supplier invoices, PDFs, and multi-page annexes each month had a notebook prototype that worked on clean PDFs but silently failed on scanned tables.",
      uk: "Операційна команда обробляла тисячі інвойсів і багатосторінкових PDF щомісяця. Наявний прототип працював на ідеальних файлах, але тихо ламався на сканованих таблицях.",
    },
    challenge: {
      en: "Zero field-level confidence scoring meant reviewers still had to manually check 100% of extracted rows, wiping out the ROI of automation.",
      uk: "Відсутність оцінки впевненості по полях змушувала операторів перевіряти 100% рядків вручну, що нівелювало ROI автоматизації.",
    },
    approach: {
      en: [
        "Built a golden evaluation set of 250 historical documents spanning worst-case scans and multi-currency tables.",
        "Replaced single-shot prompting with layout-aware parsing + strict JSON schema validation + deterministic arithmetic cross-checks (line sums vs invoice totals).",
        "Added confidence-based triage: high-confidence validated rows post directly to ERP; uncertain fields route to a focused human review queue with source page highlights.",
      ],
      uk: [
        "Сформували golden-датасет із 250 реальних документів включно з найскладнішими сканами та мультивалютними таблицями.",
        "Замінили одиночний промпт на layout-aware парсинг + жорстку JSON-валідацію + детерміновані арифметичні звірки (суми позицій vs підсумок інвойсу).",
        "Додали тріаж за впевненістю: перевірені рядки автоматично йдуть в ERP, а сумнівні поля потрапляють у коротку чергу перевірки з підсвіткою джерела.",
      ],
    },
    outcome: {
      en: [
        "85% reduction in manual operator minutes per document batch while preserving strict accounting audit trails.",
        "Deterministic arithmetic checks eliminated silent total mismatches before ERP write.",
        "Full codebase, eval suite, and runbooks handed over in client’s own repository.",
      ],
      uk: [
        "Скорочення часу ручної перевірки на 85% зі збереженням повного бухгалтерського аудиту.",
        "Детерміновані звірки прибрали тихі розбіжності сум до запису в ERP.",
        "Повний код, eval-набір і ранбуки передано у власний репозиторій клієнта.",
      ],
    },
    stack: ["Python", "TypeScript", "Structured LLM Outputs", "PostgreSQL", "Eval CI"],
    timeline: { en: "6 weeks", uk: "6 тижнів" },
  },
  {
    slug: "catalog-semantic-search-data",
    code: "CASE_02",
    problem: "data",
    industry: { en: "E-Commerce & Catalogs", uk: "E-Commerce і каталоги" },
    technology: { en: "Search & Data Foundation", uk: "Пошук і фундамент даних" },
    headline: {
      en: "Fixing messy SKU attributes upstream to power hybrid semantic search and AI-readable product pages",
      uk: "Нормалізація SKU-атрибутів для гібридного семантичного пошуку та AI-читаності каталогу",
    },
    metric: { en: "−60% zero-result searches", uk: "−60% нульової видачі" },
    context: {
      en: "A mid-market catalog with hundreds of thousands of SKUs suffered from inconsistent supplier naming, missing fitment/spec fields, and high bounce rates on natural-language queries.",
      uk: "Каталог із сотнями тисяч SKU страждав від неузгоджених назв постачальників, пропущених характеристик і високого відсотка відмов на природні запити.",
    },
    challenge: {
      en: "Dropping an off-the-shelf vector database on top of dirty product descriptions produced irrelevant matches and hallucinated compatibility.",
      uk: "Підключення готової векторної бази поверх «брудних» описів товарів давало нерелевантну видачу та помилки сумісності.",
    },
    approach: {
      en: [
        "Designed an offline attribute-normalization pipeline extracting structured dimensions, compatibility, and canonical taxonomy from raw supplier feeds.",
        "Implemented hybrid BM25 + semantic retrieval with strict facet filtering so compatibility constraints are enforced deterministically.",
        "Published clean structured JSON-LD product attributes so both on-site search and external AI shopping agents read accurate specs.",
      ],
      uk: [
        "Побудували офлайн-пайплайн нормалізації атрибутів: витяг розмірів, сумісності та канонічної таксономії із сирих фідів постачальників.",
        "Реалізували гібридний пошук BM25 + семантика з жорсткою фільтрацією фасетів, де сумісність перевіряється детерміновано.",
        "Опублікували чисті структуровані JSON-LD атрибути, щоб і внутрішній пошук, і зовнішні AI-агенти бачили точні характеристики.",
      ],
    },
    outcome: {
      en: [
        "60% drop in zero-result search sessions across long-tail natural-language queries.",
        "Reusable clean catalog layer now powers merchandising, analytics, and automated listing QA.",
        "Zero external SaaS search lock-in; maintained cleanly by the client’s backend engineer.",
      ],
      uk: [
        "На 60% менше пошукових сесій із нульовою видачею на природні запити.",
        "Чистий шар каталогу тепер живить мерчандайзинг, аналітику та авто-QA карток.",
        "Нуль залежності від дорогого SaaS-пошуку; систему легко підтримує бекенд-інженер клієнта.",
      ],
    },
    stack: ["PostgreSQL / pgvector", "Hybrid BM25", "Python ETL", "Schema.org JSON-LD"],
    timeline: { en: "7 weeks", uk: "7 тижнів" },
  },
  {
    slug: "operations-triage-agent",
    code: "CASE_03",
    problem: "prototype",
    industry: { en: "B2B Operations & E-Commerce", uk: "B2B-операції та E-Commerce" },
    technology: { en: "AI Agents & Workflows", uk: "AI-агенти й воркфлоу" },
    headline: {
      en: "Automating inbound ticket and returns triage with a bounded state-machine agent",
      uk: "Автоматизація тріажу вхідних заявок і повернень за допомогою керованого state-machine агента",
    },
    metric: { en: "8 min → 45 sec handling", uk: "8 хв → 45 сек обробки" },
    context: {
      en: "Support and operations staff spent hours each day copying order IDs, checking policy rules across three internal tools, and drafting status replies.",
      uk: "Команда підтримки й операцій щодня витрачала години на копіювання ID замовлень, звірку правил у трьох системах і ручне написання відповідей.",
    },
    challenge: {
      en: "An earlier unconstrained autonomous agent occasionally issued unauthorized refunds and looped on ambiguous customer emails.",
      uk: "Попередній неконтрольований агент іноді робив неавторизовані повернення або зациклювався на неоднозначних листах клієнтів.",
    },
    approach: {
      en: [
        "Replaced the open-ended agent loop with an explicit state graph separating read-only lookups from approval-gated write actions.",
        "Encoded policy eligibility rules in deterministic TypeScript/Python functions instead of hoping prompts follow policy.",
        "Added structured trace logging (cost, tool calls, confidence) and 1-click human approval for exceptions.",
      ],
      uk: [
        "Замінили вільний цикл агента на явний граф станів із розділенням read-only запитів і write-дій із підтвердженням.",
        "Винесли бізнес-правила політики повернень у детермінований код замість того, щоб покладатися на промпт.",
        "Додали повне трасування (вартість, виклики інструментів, впевненість) і підтвердження винятків в 1 клік.",
      ],
    },
    outcome: {
      en: [
        "Average handling time cut from ~8 minutes to under 45 seconds for routine cases.",
        "Zero unauthorized state mutations thanks to deterministic policy gates.",
        "Clear audit log per ticket allowing ops managers to inspect every automated step.",
      ],
      uk: [
        "Середній час обробки типових звернень скоротився з ~8 хвилин до <45 секунд.",
        "Жодної несанкціонованої зміни статусу завдяки детермінованим гейтам політики.",
        "Прозорий журнал аудиту по кожному тікету для контролю операційного менеджера.",
      ],
    },
    stack: ["TypeScript", "State Graph Workflow", "CRM/ERP Webhooks", "OpenTelemetry"],
    timeline: { en: "5 weeks", uk: "5 тижнів" },
  },
  {
    slug: "private-rag-knowledge-base",
    code: "CASE_04",
    problem: "handoff",
    industry: { en: "Private & Regulated AI", uk: "Приватний і регульований AI" },
    technology: { en: "Private RAG & ACLs", uk: "Приватний RAG і ACL" },
    headline: {
      en: "Deploying a permission-aware internal knowledge base inside the client’s own VPC",
      uk: "Розгортання внутрішньої бази знань із правами доступу всередині VPC клієнта",
    },
    metric: { en: "100% cited · 0 external data retention", uk: "100% цитат · 0 зовнішнього збереження" },
    context: {
      en: "A growing advisory firm had a decade of project memos, technical specs, and policy documents scattered across shared drives, with strict confidentiality boundaries between client engagements.",
      uk: "Консалтингова компанія накопичила десятиліття проєктних записок, специфікацій і політик на спільних дисках із суворим розмежуванням доступу між клієнтами.",
    },
    challenge: {
      en: "Public chat tools violated confidentiality agreements, while naive shared embeddings risked leaking restricted client documents across teams.",
      uk: "Публічні чат-інструменти порушували NDA, а спільний векторний індекс створював ризик витоку закритих документів між командами.",
    },
    approach: {
      en: [
        "Deployed ingestion, vector storage, and zero-retention inference completely within the client’s VPC.",
        "Synced folder/group ACLs at ingestion time and enforced hard metadata filters before retrieval scoring.",
        "Required inline document + page citations on every synthesized answer, with explicit 'not found in permitted sources' refusal behavior.",
      ],
      uk: [
        "Розгорнули індексацію, векторне сховище та zero-retention інференс повністю всередині VPC клієнта.",
        "Синхронізували права доступу (ACL) під час індексації та застосували жорстку фільтрацію до етапу ранжування.",
        "Вимога точного цитування документа і сторінки в кожній відповіді + чесна відмова, якщо джерел із доступом немає.",
      ],
    },
    outcome: {
      en: [
        "Consultants find prior architecture precedents in seconds instead of asking around Slack.",
        "Passed internal security review with zero external training or data retention.",
        "Delivered with Terraform/Docker configs and full handover runbooks.",
      ],
      uk: [
        "Команда знаходить попередні технічні прецеденти за секунди замість опитувань у чатах.",
        "Успішно пройдено внутрішнє рев’ю безпеки без витоку даних назовні.",
        "Передано з інфраструктурним кодом і повними інструкціями експлуатації.",
      ],
    },
    stack: ["VPC Deployment", "Hybrid Retrieval", "RBAC / ACL Sync", "Docker / IaC"],
    timeline: { en: "6 weeks", uk: "6 тижнів" },
  },
  {
    slug: "gpt-wrapper-rescue",
    code: "CASE_05",
    problem: "handoff",
    industry: { en: "SaaS & AI Products", uk: "SaaS та AI-продукти" },
    technology: { en: "LLM Architecture & Rescue", uk: "Архітектура LLM та Rescue" },
    headline: {
      en: "Rescuing a stalled SaaS AI feature: cutting latency by 3× and API cost by 65%",
      uk: "Порятунок AI-фічі в SaaS: прискорення у 3× і зниження витрат на API на 65%",
    },
    metric: { en: "3× faster · −65% token spend", uk: "у 3× швидше · −65% витрат" },
    context: {
      en: "A B2B SaaS product had launched an AI assistant built by an external agency that chained five large-model calls synchronously per click, resulting in 18-second waits and unsustainable unit economics.",
      uk: "B2B SaaS-продукт запустив AI-асистента від зовнішньої агенції, який синхронно робив 5 послідовних викликів великої моделі — 18 секунд очікування і збиткова юніт-економіка.",
    },
    challenge: {
      en: "No tests existed for prompts or outputs; every attempted optimization broke another customer workflow.",
      uk: "Не було жодних eval-тестів для промптів і відповідей; кожна спроба оптимізації ламала інший сценарій клієнтів.",
    },
    approach: {
      en: [
        "Captured 300 real anonymized production traces to establish a baseline quality & latency harness in 5 days.",
        "Collapsed redundant calls, routed classification/extraction steps to fast lightweight models, and added semantic + prompt prefix caching.",
        "Added streaming responses and a CI eval gate so the internal engineering team can safely iterate on prompts.",
      ],
      uk: [
        "За 5 днів зібрали 300 знеособлених реальних запитів і побудували бейзлайн-набір оцінки якості та швидкості.",
        "Об’єднали надлишкові виклики, перевели класифікацію на швидкі моделі та ввімкнули кешування префіксів.",
        "Додали стрімінг відповідей і CI eval-гейт, щоб внутрішня команда могла безпечно розвивати продукт.",
      ],
    },
    outcome: {
      en: [
        "Median time-to-first-useful-output dropped 3× while maintaining or exceeding baseline accuracy.",
        "65% reduction in monthly LLM API spend, restoring healthy SaaS gross margin.",
        "Clean handoff to the client’s product engineers with zero ongoing retainer needed.",
      ],
      uk: [
        "Медіанний час до корисної відповіді скоротився у 3× без втрати точності.",
        "Місячні витрати на LLM API зменшились на 65%, повернувши здорову маржу SaaS.",
        "Повна передача внутрішній команді без потреби в постійному ретейнері.",
      ],
    },
    stack: ["TypeScript", "Model Tiering", "Prompt Caching", "Automated Eval Suite"],
    timeline: { en: "4 weeks", uk: "4 тижні" },
  },
  {
    slug: "feasibility-first-market-intel",
    code: "CASE_06",
    problem: "feasibility",
    industry: { en: "Data Products & SaaS", uk: "Дата-продукти та SaaS" },
    technology: { en: "Data Intelligence & PoC", uk: "Дата-інтелект та PoC" },
    headline: {
      en: "Validating a market-intelligence data product in 4 weeks before committing full build budget",
      uk: "Валідація дата-продукту ринкової аналітики за 4 тижні до великого бюджету розробки",
    },
    metric: { en: "4-week Go/No-Go · working vertical slice", uk: "4 тижні до Go/No-Go · робочий зріз" },
    context: {
      en: "A founder wanted to aggregate scattered public filings, supplier catalogs, and pricing signals into a subscription intelligence dashboard — without gambling six months of engineering runway.",
      uk: "Засновник планував об’єднати розрізнені публічні звіти, каталоги постачальників і цінові сигнали в аналітичний сервіс без ризику витратити пів року розробки впорожню.",
    },
    challenge: {
      en: "Unknown source data reliability and entity-matching accuracy made it risky to commit directly to a full web platform.",
      uk: "Невідома надійність джерел і точність зіставлення сутностей робили передчасним старт повної веб-платформи.",
    },
    approach: {
      en: [
        "Scoped a 4-week PoC vertical slice covering the 3 hardest data sources and core entity-resolution logic.",
        "Measured automated extraction precision/recall and fresh-update stability across real weekly snapshots.",
        "Delivered a clean working prototype, unit-cost forecast, and 6-artifact Discovery Blueprint for the subsequent MVP build.",
      ],
      uk: [
        "Сформували 4-тижневий PoC-зріз по 3 найскладніших джерелах і ключовій логіці зіставлення сутностей.",
        "Заміряли точність/повноту автоматичної екстракції та стабільність щотижневих оновлень.",
        "Передали робочий прототип, прогноз витрат і Discovery Blueprint із 6 артефактів для наступного MVP.",
      ],
    },
    outcome: {
      en: [
        "Proved 96%+ entity match accuracy on real data — giving stakeholders objective evidence to green-light MVP build.",
        "Identified one unreliable upstream source early, saving weeks of dead-end integration work.",
        "Founder owned every scraper, schema, and blueprint artifact outright.",
      ],
      uk: [
        "Підтверджено 96%+ точність зіставлення сутностей на реальних даних — об’єктивна база для запуску MVP.",
        "Вчасно виявлено ненадійне зовнішнє джерело, що зекономило тижні марних інтеграцій.",
        "Усі парсери, схеми й артефакти Blueprint повністю у власності засновника.",
      ],
    },
    stack: ["Python", "Entity Resolution", "Structured Extraction", "PostgreSQL"],
    timeline: { en: "4 weeks", uk: "4 тижні" },
  },
];
