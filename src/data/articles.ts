import type { Localized } from "../i18n/types";

export interface ArticleSection {
  heading: Localized;
  paragraphs: Localized<string[]>;
  bullets?: Localized<string[]>;
}

export interface Article {
  slug: string;
  publishedAt: string;
  readMinutes: number;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: "when-not-to-build-ai",
    publishedAt: "2026-11-12",
    readMinutes: 5,
    category: { en: "Strategy & Feasibility", uk: "Стратегія та Feasibility" },
    title: {
      en: "When NOT to build an AI system",
      uk: "Коли НЕ варто будувати AI-систему",
    },
    excerpt: {
      en: "Six concrete warning signs that deterministic code, data cleanup, or a simpler workflow will beat an LLM on cost, reliability, and speed.",
      uk: "Шість чітких ознак того, що детермінований код, порядок у даних або простіший воркфлоу виграють у LLM за ціною, надійністю й швидкістю.",
    },
    sections: [
      {
        heading: {
          en: "1. You have no measurable baseline to beat",
          uk: "1. Немає вимірюваного бейзлайну, який треба перевершити",
        },
        paragraphs: {
          en: [
            "If nobody can tell you how long a task takes today, how often it fails, or what an error costs, an AI project has no finish line. Teams end up debating vibes instead of shipping value.",
            "Fix this first: measure two weeks of real operational volume and error patterns before writing a single prompt.",
          ],
          uk: [
            "Якщо ніхто не може сказати, скільки часу задача займає сьогодні, як часто трапляються помилки та скільки вони коштують — AI-проєкт не має фінішної прямої.",
            "Спочатку виміряйте два тижні реального навантаження й типів помилок — і лише потім вирішуйте, де потрібен AI.",
          ],
        },
      },
      {
        heading: {
          en: "2. The problem is actually deterministic automation",
          uk: "2. Задача насправді вирішується детермінованою автоматизацією",
        },
        paragraphs: {
          en: [
            "Many 'AI agent' briefs turn out to be webhooks, SQL joins, and clean API syncs between three SaaS tools. Using a probabilistic model for deterministic rules adds latency, cost, and unpredictable failure modes.",
            "Rule of thumb: keep rules in code, reserve LLMs strictly for genuinely unstructured inputs.",
          ],
          uk: [
            "Чимало запитів на «AI-агента» виявляються вебхуками, SQL-джойнами та чистою синхронізацією між трьома SaaS-сервісами. Ймовірнісна модель там лише додає затримки й непередбачувані збої.",
            "Просте правило: бізнес-правила тримайте в коді, а LLM — суворо для неструктурованих даних.",
          ],
        },
      },
      {
        heading: {
          en: "3. Upstream data is missing, broken, or unowned",
          uk: "3. Вхідні дані відсутні, брудні або нікому не належать",
        },
        paragraphs: {
          en: [
            "Models amplify data quality — good or bad. If your CRM has duplicate accounts or critical context lives only in ad-hoc Slack threads, fix the data contract before adding inference.",
          ],
          uk: [
            "Моделі підсилюють якість даних — як високу, так і погану. Якщо в CRM дублікати, а ключовий контекст живе в хаотичних чатах — спершу наведіть лад у контрактах даних.",
          ],
        },
        bullets: {
          en: [
            "No single technical owner for post-launch maintenance",
            "Zero error tolerance without budget for human-in-the-loop review",
            "Security/legal boundaries not yet cleared for sensitive data",
          ],
          uk: [
            "Відсутній технічний власник для підтримки після релізу",
            "Нульова толерантність до помилок без бюджету на human-in-the-loop",
            "Не узгоджені вимоги безпеки та комплаєнсу для чутливих даних",
          ],
        },
      },
    ],
  },
  {
    slug: "6-artifact-discovery-blueprint",
    publishedAt: "2026-10-28",
    readMinutes: 6,
    category: { en: "Delivery Methodology", uk: "Методологія доставки" },
    title: {
      en: "The 6-Artifact Discovery Blueprint: what you should own before writing production code",
      uk: "Discovery Blueprint із 6 артефактів: що ви маєте отримати до старту продакшн-коду",
    },
    excerpt: {
      en: "A discovery phase that ends with a pretty slide deck is theatre. Here are the six portable engineering artifacts that de-risk an AI build.",
      uk: "Фаза discovery, що закінчується красивою презентацією — це театр. Ось шість портативних інженерних артефактів, які реально знімають ризики.",
    },
    sections: [
      {
        heading: {
          en: "Why slide-deck discovery fails engineering teams",
          uk: "Чому discovery у форматі слайдів не працює для інженерів",
        },
        paragraphs: {
          en: [
            "Traditional consultancies sell multi-week discovery engagements that produce high-level vision decks. When developers sit down to implement, every hard question — data schemas, failure costs, token budgets, evaluation criteria — is still unanswered.",
          ],
          uk: [
            "Класичний консалтинг часто продає тижні discovery, результатом яких є загальна презентація. Коли інженери сідають писати код, усі складні питання — схеми даних, ціна помилки, бюджети токенів, критерії оцінки — досі без відповіді.",
          ],
        },
      },
      {
        heading: {
          en: "The six portable artifacts",
          uk: "Шість портативних артефактів",
        },
        paragraphs: {
          en: [
            "Every artifact is written in plain Markdown, diagrams-as-code, and concrete spreadsheets living inside your own repository — usable whether you continue with me, hire in-house, or pick another vendor.",
          ],
          uk: [
            "Кожен артефакт створюється у Markdown, діаграмах-як-коді та таблицях прямо у вашому репозиторії — ви можете реалізувати план зі мною, власною командою чи іншим підрядником.",
          ],
        },
        bullets: {
          en: [
            "1. Problem & Metric Spec (PRD) — baseline, KPIs, and explicit non-goals",
            "2. Target System Architecture — component boundaries, fallbacks, security perimeter",
            "3. Data Readiness & Contract Map — source inventory, PII rules, freshness SLAs",
            "4. Evaluation & Guardrail Spec — golden dataset structure and CI thresholds",
            "5. Unit Economics Model — token & compute cost at 1×, 10×, and 50× scale",
            "6. Delivery WBS & Risk Register — milestones and concrete Go/No-Go exit gates",
          ],
          uk: [
            "1. Специфікація задачі й метрик (PRD) — бейзлайн, KPI та межі скоупу",
            "2. Цільова системна архітектура — компоненти, fallback-и, периметр безпеки",
            "3. Карта готовності даних — джерела, межі PII, SLA свіжості",
            "4. Специфікація оцінки та guardrails — golden-датасет і CI-пороги",
            "5. Юніт-економіка — вартість токенів і обчислень при 1×, 10× і 50×",
            "6. План робіт (WBS) і реєстр ризиків — етапи та критерії Go/No-Go",
          ],
        },
      },
    ],
  },
  {
    slug: "is-product-data-visible-to-ai",
    publishedAt: "2026-12-04",
    readMinutes: 7,
    category: { en: "Data Foundation & AEO", uk: "Фундамент даних і AEO" },
    title: {
      en: "Is your product data actually visible to AI agents and search?",
      uk: "Чи справді ваші продуктові дані видимі для AI-агентів та пошуку?",
    },
    excerpt: {
      en: "Why rich JS frontends and messy catalog tables hide critical product specifications from both internal RAG pipelines and external AI shopping agents.",
      uk: "Чому важкі JS-фронтенди й неузгоджені таблиці характеристик приховують ключові дані товарів від внутрішнього RAG і зовнішніх AI-агентів.",
    },
    sections: [
      {
        heading: {
          en: "Machine readability is now a distribution and AI-quality problem",
          uk: "Машиночитаність стала проблемою і дистрибуції, і якості AI",
        },
        paragraphs: {
          en: [
            "Whether you are building an internal semantic search engine or trying to be accurately cited by external AI assistants, the bottleneck is identical: critical facts trapped inside client-rendered tabs, PDFs, or inconsistent free-text fields.",
            "When an automated crawler or ingestion pipeline fetches a page without executing heavy JavaScript, missing server-rendered HTML and incomplete schema.org markup make your best specifications invisible.",
          ],
          uk: [
            "Незалежно від того, будуєте ви внутрішній семантичний пошук чи хочете коректно цитуватись AI-асистентами, вузьке місце одне: ключові факти сховані в JS-вкладках, PDF або хаотичному тексті.",
            "Коли краулер або пайплайн інджестії забирає сторінку без виконання важкого JS, відсутність пререндереного HTML і повного schema.org робить ваші характеристики невидимими.",
          ],
        },
      },
      {
        heading: {
          en: "Four practical checks to run on your catalog today",
          uk: "Чотири практичні перевірки для вашого каталогу вже сьогодні",
        },
        paragraphs: {
          en: [
            "Before buying an expensive AI layer, run a plain HTTP fetch on ten representative product or documentation pages and inspect what actually comes back in raw HTML.",
          ],
          uk: [
            "Перш ніж купувати дорогий AI-інструмент, зробіть звичайний HTTP-запит до 10 типових сторінок товарів або документації та перевірте, що реально повертається в сирому HTML.",
          ],
        },
        bullets: {
          en: [
            "Pre-render canonical facts (specs, compatibility, pricing rules) into initial HTML",
            "Normalize units, dimensions, and taxonomy keys upstream in your catalog database",
            "Expose clean JSON-LD structured data matching visible page text 1:1",
            "Publish an accurate, up-to-date llms.txt summarizing core pages and capabilities",
          ],
          uk: [
            "Пререндеріть ключові факти (специфікації, сумісність) у початковий HTML",
            "Нормалізуйте одиниці виміру й таксономію на рівні бази каталогу",
            "Публікуйте чистий JSON-LD, який 1:1 збігається з видимим текстом",
            "Підтримуйте актуальний llms.txt зі структурованою мапою ресурсу",
          ],
        },
      },
    ],
  },
  {
    slug: "mlops-is-not-devops",
    publishedAt: "2026-10-10",
    readMinutes: 5,
    category: { en: "Production Engineering", uk: "Продакшн-інженерія" },
    title: {
      en: "MLOps & LLMOps are not DevOps: the four failure modes CI/CD misses",
      uk: "MLOps і LLMOps — це не DevOps: чотири типи збоїв, які пропускає звичайний CI/CD",
    },
    excerpt: {
      en: "Green unit tests and 200 OK healthchecks tell you nothing when input distributions drift or an upstream model silently changes behavior.",
      uk: "Зелені юніт-тести й 200 OK нічого не гарантують, коли змінюється розподіл вхідних даних або провайдер тихо оновлює поведінку моделі.",
    },
    sections: [
      {
        heading: {
          en: "Where traditional software monitoring stops",
          uk: "Де закінчується класичний моніторинг софту",
        },
        paragraphs: {
          en: [
            "Classic DevOps verifies code determinism: if inputs and code stay fixed, outputs stay fixed. AI systems fail silently with HTTP 200 — returning plausible-sounding nonsense when source documents, user prompts, or model checkpoints shift.",
          ],
          uk: [
            "Класичний DevOps перевіряє детермінований код: при однакових входах результат однаковий. AI-системи ж «ламаються» тихо зі статусом HTTP 200 — видаючи правдоподібну нісенітницю при зміні документів чи чекпоінта моделі.",
          ],
        },
        bullets: {
          en: [
            "Data & schema drift in upstream business systems",
            "Silent retrieval degradation as document corpora grow",
            "Prompt regression when fixing one edge case breaks three others",
            "Unnoticed token/cost creep from expanding context windows",
          ],
          uk: [
            "Дрейф даних і схем у суміжних бізнес-системах",
            "Тиха деградація пошуку (retrieval) зі зростанням бази документів",
            "Регресія промптів, коли правка одного кейсу ламає три інших",
            "Поступове зростання вартості токенів через роздутий контекст",
          ],
        },
      },
      {
        heading: {
          en: "The minimum viable observability stack",
          uk: "Мінімально достатній стек спостережуваності",
        },
        paragraphs: {
          en: [
            "You do not need a bloated MLOps platform on day one. Start with versioned prompts + golden evals in CI, structured trace logs (latency, model, tokens, confidence), and an alert whenever human-override or fallback rates cross a threshold.",
          ],
          uk: [
            "Вам не потрібна важка MLOps-платформа з першого дня. Почніть із версіонованих промптів + golden-eval у CI, структурованих трейсів (час, модель, токени, впевненість) і алертів на зростання частки ручних правок чи fallback-ів.",
          ],
        },
      },
    ],
  },
  {
    slug: "ai-readiness-cto-questions",
    publishedAt: "2026-09-22",
    readMinutes: 5,
    category: { en: "Leadership & Architecture", uk: "Архітектура та лідерство" },
    title: {
      en: "Four AI readiness questions every CTO should answer before hiring a vendor",
      uk: "Чотири питання готовності до AI, на які CTO має відповісти до найму підрядника",
    },
    excerpt: {
      en: "Before signing an SOW, pressure-test data ownership, ground-truth labels, integration surface, and post-launch team ownership.",
      uk: "Перед підписанням контракту перевірте чотири виміри: власність даних, еталонні приклади, точки інтеграції та команду підтримки.",
    },
    sections: [
      {
        heading: {
          en: "The four dimensions that predict whether an AI project ships",
          uk: "Чотири виміри, що визначають успіх AI-проєкту",
        },
        paragraphs: {
          en: [
            "Across dozens of prototypes and production systems, projects rarely stall because a foundation model wasn’t smart enough. They stall in the four operational gaps below — the exact dimensions scored in the AI Readiness Quiz on this site.",
          ],
          uk: [
            "На практиці AI-проєкти рідко зупиняються через «недостатньо розумну модель». Вони буксують у чотирьох операційних прогалинах нижче — саме їх оцінює AI Readiness Quiz на цьому сайті.",
          ],
        },
        bullets: {
          en: [
            "Data Ownership: Can we legally and technically access clean historical records via API?",
            "Ground Truth: Do domain experts agree on what a 'correct' output looks like on 100 real examples?",
            "Integration Surface: Where does the output land so humans actually use it without extra clicks?",
            "Post-Launch Ownership: Who monitors eval drift and owns the repo once delivery wraps?",
          ],
          uk: [
            "Власність даних: чи маємо юридичний і технічний API-доступ до чистих даних?",
            "Еталони (Ground Truth): чи згодні експерти домену, що таке «правильна» відповідь на 100 реальних прикладах?",
            "Поверхня інтеграції: куди потрапляє результат, щоб люди реально ним користувались?",
            "Власність після запуску: хто стежить за дрейфом якості та володіє репозиторієм після передачі?",
          ],
        },
      },
    ],
  },
  {
    slug: "solo-architect-vs-agency-delivery",
    publishedAt: "2026-11-29",
    readMinutes: 5,
    category: { en: "Delivery Model", uk: "Модель доставки" },
    title: {
      en: "Why one senior AI architect beats a 5-person agency squad on focused production builds",
      uk: "Чому один старший AI-архітектор ефективніший за агентську команду з 5 людей на сфокусованих проєктах",
    },
    excerpt: {
      en: "Communication overhead scales quadratically; modern AI-assisted engineering shifts the advantage sharply toward small, senior, high-context ownership.",
      uk: "Витрати на комунікацію ростуть квадратично, а сучасна AI-інженерія різко зміщує перевагу на бік високого контексту в одних досвідчених руках.",
    },
    sections: [
      {
        heading: {
          en: "The hidden tax of agency translation layers",
          uk: "Прихований податок агентських шарів передачі контексту",
        },
        paragraphs: {
          en: [
            "In a typical consultancy setup, you explain your business bottleneck to a sales lead, who briefs a project manager, who writes tickets for a mid-level developer who has never spoken to your operations team. Every translation layer drops nuance — and in AI systems, edge-case nuance is the entire difference between a toy demo and production reliability.",
          ],
          uk: [
            "У типовій агенції ви пояснюєте бізнес-біль сейлзу, той передає PM-у, а PM пише тікети розробнику, який жодного разу не бачив ваших операційних даних. На кожному рівні губляться нюанси — а в AI саме граничні нюанси відрізняють іграшку від робочої системи.",
          ],
        },
      },
      {
        heading: {
          en: "When an independent architect is the right choice — and when it isn’t",
          uk: "Коли незалежний архітектор — найкращий вибір, а коли ні",
        },
        paragraphs: {
          en: [
            "If you need 15 engineers across four mobile and web workstreams simultaneously, hire a large firm or scale an internal org. If you need a focused AI workflow, RAG system, data product, or prototype rescue shipped cleanly in 4–12 weeks with full IP handover, working 1:1 with the architect building it eliminates waste and compresses timelines dramatically.",
          ],
          uk: [
            "Якщо вам одночасно потрібні 15 інженерів на чотири паралельні продукти — наймайте велику компанію або будуйте внутрішній відділ. Якщо ж потрібен сфокусований AI-воркфлоу, RAG, дата-продукт або порятунок прототипу за 4–12 тижнів із чистою передачею IP — пряма робота 1:1 з архітектором прибирає баласт і кардинально прискорює результат.",
          ],
        },
      },
    ],
  },
];
