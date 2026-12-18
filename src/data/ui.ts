import type { Locale } from "../i18n/types";

export interface UiDictionary {
  skipToContent: string;
  brandTagline: string;
  nav: {
    journey: string;
    cases: string;
    specialisations: string;
    resources: string;
    contact: string;
    bookCall: string;
    menu: string;
    close: string;
    switchTheme: string;
    megaJourneyDesc: string;
    megaCasesDesc: string;
    megaSpecsDesc: string;
    howIDeliver: string;
    decide: string;
    byProblem: string;
    industries: string;
    technologies: string;
    foundations: string;
    links: {
      checkpoints: string;
      paths: string;
      artifacts: string;
      poc: string;
      benchmarking: string;
      allCases: string;
      probPrototype: string;
      probData: string;
      probHandoff: string;
      probFeasibility: string;
      dataFoundation: string;
      quizCta: string;
      quizCtaSub: string;
      feedbackCta: string;
      feedbackCtaSub: string;
      bookCallSub: string;
    };
  };
  footer: {
    summary: string;
    navigate: string;
    startHere: string;
    direct: string;
    privacy: string;
    security: string;
    rights: string;
    onePartner: string;
  };
  home: {
    eyebrow: string;
    h1Line1: string;
    h1Line2: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    quizLink: string;
    proofStrip: Array<{ value: string; label: string }>;
    techTitle: string;
    techSub: string;
    soloTitle: string;
    soloLead: string;
    soloPillars: Array<{ code: string; title: string; body: string }>;
    journeyTitle: string;
    journeySub: string;
    seeMethodology: string;
    casesTitle: string;
    casesSub: string;
    allCasesLink: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    principles: Array<{ title: string; desc: string }>;
    ctaTitle: string;
    ctaDesc: string;
  };
  common: {
    readMore: string;
    backToCases: string;
    backToResources: string;
    minRead: string;
    all: string;
    searchPlaceholder: string;
    noResults: string;
    representativeNote: string;
    copyBrief: string;
    copied: string;
    openLinkedin: string;
    sendDirect: string;
    sentSuccess: string;
    submitError: string;
  };
}

export const UI: Record<Locale, UiDictionary> = {
  en: {
    skipToContent: "Skip to content",
    brandTagline: "AI solution architect · solo studio",
    nav: {
      journey: "Delivery",
      cases: "Cases",
      specialisations: "Specialisations",
      resources: "Resources",
      contact: "Contact",
      bookCall: "Feasibility call",
      menu: "Menu",
      close: "Close",
      switchTheme: "Toggle color theme",
      megaJourneyDesc:
        "One accountable AI architect from scoping to production — using right-sized paths instead of bloated agency phases.",
      megaCasesDesc:
        "Representative architectures and delivery engagements organized by the real operational problem they solve.",
      megaSpecsDesc:
        "Domain workflows and core AI engineering capabilities grounded in clean data foundations.",
      howIDeliver: "How delivery works",
      decide: "Compare options",
      byProblem: "By problem type",
      industries: "Domains",
      technologies: "Technologies",
      foundations: "Preconditions",
      links: {
        checkpoints: "Five delivery checkpoints",
        paths: "Four right-sized paths",
        artifacts: "6-artifact Discovery Blueprint",
        poc: "4–8 week PoC validation",
        benchmarking: "SaaS vs Agency vs Hire vs Solo Architect",
        allCases: "All cases & blueprints",
        probPrototype: "Stalled prototype → production",
        probData: "Fragmented data → AI pipeline",
        probHandoff: "Clean handover & client ownership",
        probFeasibility: "Feasibility-first validation",
        dataFoundation: "Data Foundation",
        quizCta: "Take the AI Readiness Quiz",
        quizCtaSub: "8 questions · weighted 4-dimension score",
        feedbackCta: "Ask an architect (async)",
        feedbackCtaSub: "Structured written assessment in 1 business day",
        bookCallSub: "Free 2-hour technical feasibility session",
      },
    },
    footer: {
      summary:
        "Independent AI Solution Architect & Product Engineer. Human-led, AI-enabled delivery — one accountable partner from scoping to production handover.",
      navigate: "Navigate",
      startHere: "Start here",
      direct: "Direct",
      privacy: "Privacy",
      security: "Security",
      rights: "All rights reserved.",
      onePartner: "Business thinking. Engineering execution.",
    },
    home: {
      eyebrow: "Independent AI Solution Architect · Human-led, AI-enabled",
      h1Line1: "Turn stalled AI prototypes or fresh ideas",
      h1Line2: "into working production systems.",
      lead: "I help founders and engineering leaders bridge the gap after the demo — turning manual workflows, fragmented data, and fragile proofs-of-concept into maintainable software you own completely.",
      primaryCta: "Book a feasibility call",
      secondaryCta: "Ask an architect (async)",
      quizLink: "Not sure if your project is ready? Score it in 5 minutes →",
      proofStrip: [
        { value: "13+ yrs", label: "Software, e-commerce & data engineering" },
        { value: "1:1", label: "Direct with the architect who builds" },
        { value: "6", label: "Portable client-owned blueprint artifacts" },
        { value: "2h", label: "Free technical feasibility stress-test" },
      ],
      techTitle: "Five core systems I architect and ship.",
      techSub:
        "The business problem comes first; the stack follows. Each engagement uses only the layers that actually hold up in production.",
      soloTitle: "Why an independent AI architect outperforms agency layers.",
      soloLead:
        "No account managers, no handoffs to junior benches, no bloated discovery decks. Modern AI-native engineering lets one senior architect design, build, evaluate, and hand over production systems at a fraction of agency overhead.",
      soloPillars: [
        {
          code: "01 / DIRECT",
          title: "One accountable partner",
          body: "The person in your first feasibility call is the same engineer designing the architecture, reviewing every commit, and writing the handover runbooks.",
        },
        {
          code: "02 / PORTABLE",
          title: "Client-owned artifacts from day one",
          body: "Every repo, evaluation harness, architecture diagram, and prompt spec lives in your infrastructure — ready for your team or any future engineer.",
        },
        {
          code: "03 / HONEST",
          title: "Go / No-Go before you spend",
          body: "If a workflow is better solved with deterministic code or data cleanup instead of an LLM, I say so on the feasibility call before a single billable hour starts.",
        },
      ],
      journeyTitle: "Five checkpoints. Four right-sized paths.",
      journeySub:
        "Not every project needs a multi-month transformation. Pick the lightest path that still controls technical and data risk.",
      seeMethodology: "Explore full methodology & artifacts →",
      casesTitle: "What real delivery looks like, end to end.",
      casesSub:
        "Representative architecture patterns and engagements showing the bottleneck, system design, and measurable outcome.",
      allCasesLink: "Browse all cases & filter by problem →",
      aboutEyebrow: "The person behind the work",
      aboutTitle: "A solo engineering studio. Personal ownership.",
      aboutP1:
        "I’m Ivan Bondar — an independent AI Solution Architect & Product Engineer with 13+ years in software engineering, focused on e-commerce and data products. I help founders and teams automate manual workflows, connect fragmented data, and turn ideas into reliable production software.",
      aboutP2:
        "My work sits in the unglamorous space where most AI demos stall: data readiness, deterministic fallbacks, evaluation harnesses, security boundaries, cost control, and clean handover — working remotely from Poland with teams worldwide.",
      principles: [
        {
          title: "Direct by design",
          desc: "Zero telephone game between business requirements and production architecture.",
        },
        {
          title: "Measured, not guessed",
          desc: "Offline eval sets, baseline metrics, and explicit accuracy/latency trade-offs.",
        },
        {
          title: "Built to outlive me",
          desc: "Clear documentation, reproducible infra, and zero proprietary lock-in.",
        },
      ],
      ctaTitle: "Start with a technical sanity check, not a sales pitch.",
      ctaDesc:
        "Bring a stalled prototype, a messy spreadsheet workflow, or an architecture question. Leave with a clear Go/No-Go recommendation and realistic scope.",
    },
    common: {
      readMore: "Read article",
      backToCases: "Back to all cases",
      backToResources: "Back to resources",
      minRead: "min read",
      all: "All",
      searchPlaceholder: "Search by topic, stack, or industry...",
      noResults: "No matching items found. Try clearing filters.",
      representativeNote:
        "Representative solo-architect delivery blueprint — structured to show exact architecture, evaluation gates, and ownership handover.",
      copyBrief: "Copy structured brief",
      copied: "Brief copied to clipboard",
      openLinkedin: "Send via LinkedIn",
      sendDirect: "Submit request",
      sentSuccess: "Request received. I will respond within one business day.",
      submitError: "Could not send directly — use Copy brief + LinkedIn below.",
    },
  },
  uk: {
    skipToContent: "Перейти до контенту",
    brandTagline: "AI solution architect · соло-студія",
    nav: {
      journey: "Методологія",
      cases: "Кейси",
      specialisations: "Спеціалізації",
      resources: "Матеріали",
      contact: "Контакти",
      bookCall: "Feasibility-дзвінок",
      menu: "Меню",
      close: "Закрити",
      switchTheme: "Перемкнути тему",
      megaJourneyDesc:
        "Один відповідальний AI-архітектор від оцінки до продакшну — адаптивний шлях без зайвої агентської бюрократії.",
      megaCasesDesc:
        "Типові архітектурні рішення та реалізації, згруповані за реальною бізнес-проблемою.",
      megaSpecsDesc:
        "Доменні сценарії та ключові AI-технології, побудовані на чистому фундаменті даних.",
      howIDeliver: "Як працює доставка",
      decide: "Порівняння варіантів",
      byProblem: "За типом задачі",
      industries: "Домени",
      technologies: "Технології",
      foundations: "Передумови",
      links: {
        checkpoints: "П’ять чекпоінтів доставки",
        paths: "Чотири адаптивні шляхи",
        artifacts: "6 артефактів Discovery Blueprint",
        poc: "PoC-валідація за 4–8 тижнів",
        benchmarking: "SaaS vs Агенція vs Найм vs Соло-архітектор",
        allCases: "Усі кейси та архітектури",
        probPrototype: "Застряглий прототип → продакшн",
        probData: "Розрізнені дані → AI-пайплайн",
        probHandoff: "Чиста передача та власність коду",
        probFeasibility: "Перевірка доцільності перед білдом",
        dataFoundation: "Фундамент даних",
        quizCta: "Пройти AI Readiness Quiz",
        quizCtaSub: "8 питань · зважений бал по 4 вимірах",
        feedbackCta: "Запитати архітектора (асинхронно)",
        feedbackCtaSub: "Структурований письмовий розбір за 1 роб. день",
        bookCallSub: "Безкоштовна 2-год технічна сесія",
      },
    },
    footer: {
      summary:
        "Незалежний AI Solution Architect та Product Engineer. Інженерна доставка під керівництвом людини з підсиленням AI — один відповідальний партнер від скоупу до передачі в продакшн.",
      navigate: "Навігація",
      startHere: "З чого почати",
      direct: "Прямий зв’язок",
      privacy: "Приватність",
      security: "Безпека",
      rights: "Усі права захищено.",
      onePartner: "Бізнес-мислення. Інженерне виконання.",
    },
    home: {
      eyebrow: "Незалежний AI Solution Architect · Human-led, AI-enabled",
      h1Line1: "Перетворюю застряглі AI-прототипи й нові ідеї",
      h1Line2: "на надійні продакшн-системи.",
      lead: "Допомагаю засновникам і технічним лідерам пройти прірву після демо — перетворити ручні процеси, розрізнені дані та крихкі прототипи на підтримуваний софт, яким ви повністю володієте.",
      primaryCta: "Забронювати feasibility-дзвінок",
      secondaryCta: "Запитати архітектора (асинхронно)",
      quizLink: "Не впевнені, чи готовий проєкт до AI? Оцініть за 5 хвилин →",
      proofStrip: [
        { value: "13+ р.", label: "Досвіду в софті, e-commerce та data-продуктах" },
        { value: "1:1", label: "Прямо з архітектором, який пише код" },
        { value: "6", label: "Портативних артефактів у власності клієнта" },
        { value: "2 год", label: "Безкоштовний технічний стрес-тест" },
      ],
      techTitle: "П’ять ключових систем, які я проєктую і запускаю.",
      techSub:
        "Спочатку бізнес-задача, потім технологія. Кожен проєкт використовує лише ті компоненти, що витримують реальний продакшн.",
      soloTitle: "Чому незалежний AI-архітектор ефективніший за агентську ієрархію.",
      soloLead:
        "Жодних акаунт-менеджерів, передач на джунів і 60-слайдових презентацій без коду. Сучасна AI-native інженерія дозволяє одному старшому архітектору проєктувати, збирати, тестувати й передавати продакшн-системи без агентського баласту.",
      soloPillars: [
        {
          code: "01 / НАПРЯМУ",
          title: "Один відповідальний партнер",
          body: "Людина на першому дзвінку — той самий інженер, що проєктує архітектуру, перевіряє кожен коміт і готує документацію для передачі.",
        },
        {
          code: "02 / ВЛАСНІСТЬ",
          title: "Портативні артефакти з першого дня",
          body: "Весь код, eval-набори, архітектурні діаграми та специфікації промптів живуть у вашій інфраструктурі — без залежності від мене.",
        },
        {
          code: "03 / ЧЕСНІСТЬ",
          title: "Go / No-Go до початку витрат",
          body: "Якщо задачу краще вирішити детермінованим кодом або наведенням ладу в даних замість LLM — я скажу це прямо на безкоштовній сесії.",
        },
      ],
      journeyTitle: "П’ять чекпоінтів. Чотири адаптивні шляхи.",
      journeySub:
        "Не кожному проєкту потрібна багатомісячна трансформація. Обираємо найлегший маршрут, який реально контролює технічні й дата-ризики.",
      seeMethodology: "Дивитися повну методологію та артефакти →",
      casesTitle: "Як виглядає реальна доставка від початку до кінця.",
      casesSub:
        "Типові архітектурні кейси й патерни доставки: вузьке місце, дизайн системи та вимірюваний результат.",
      allCasesLink: "Переглянути всі кейси з фільтром за задачею →",
      aboutEyebrow: "Хто стоїть за роботою",
      aboutTitle: "Соло-інженерна студія. Особиста відповідальність.",
      aboutP1:
        "Я — Іван Бондар, незалежний AI Solution Architect та Product Engineer із 13+ роками досвіду в розробці, з фокусом на e-commerce та data-продуктах. Допомагаю засновникам і командам автоматизувати ручні процеси, об’єднувати розрізнені дані та перетворювати ідеї на надійний продакшн-софт.",
      aboutP2:
        "Мій фокус — там, де зазвичай зупиняється більшість AI-демо: готовність даних, детерміновані fallback-сценарії, оцінка якості, межі безпеки, контроль витрат і чиста передача. Працюю віддалено з Польщі з командами по всьому світу.",
      principles: [
        {
          title: "Прямий зв’язок",
          desc: "Жодного «зіпсованого телефону» між бізнес-вимогами та архітектурою.",
        },
        {
          title: "Виміряно, не наосліп",
          desc: "Офлайн eval-набори, бейзлайн-метрики та прозорі компроміси точність/вартість.",
        },
        {
          title: "Працює без мене",
          desc: "Зрозуміла документація, відтворювана інфраструктура й нуль lock-in.",
        },
      ],
      ctaTitle: "Почніть із технічної перевірки, а не з сейлз-пітчу.",
      ctaDesc:
        "Приносьте застряглий прототип, хаотичний процес у таблицях або архітектурне питання. Отримаєте чесну рекомендацію Go/No-Go і реалістичний план.",
    },
    common: {
      readMore: "Читати статтю",
      backToCases: "Назад до всіх кейсів",
      backToResources: "Назад до матеріалів",
      minRead: "хв читання",
      all: "Усі",
      searchPlaceholder: "Пошук за темою, стеком або доменом...",
      noResults: "Нічого не знайдено. Спробуйте скинути фільтри.",
      representativeNote:
        "Репрезентативний архітектурний блупринт соло-доставки — демонструє підхід до архітектури, контролю якості та передачі власності.",
      copyBrief: "Скопіювати структурований бриф",
      copied: "Бриф скопійовано в буфер",
      openLinkedin: "Написати в LinkedIn",
      sendDirect: "Надіслати запит",
      sentSuccess: "Запит отримано. Відповім протягом одного робочого дня.",
      submitError: "Не вдалося надіслати напряму — скористайтеся «Скопіювати бриф + LinkedIn» нижче.",
    },
  },
};
