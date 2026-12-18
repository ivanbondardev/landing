import type { Localized } from "../i18n/types";

export type QuizDimension = "data" | "problem" | "ownership" | "risk";

export interface QuizOption {
  label: Localized;
  score: number; // 0 to 3
}

export interface QuizQuestion {
  id: string;
  dimension: QuizDimension;
  weight: number;
  prompt: Localized;
  options: QuizOption[];
}

export const DIMENSION_LABELS: Record<QuizDimension, Localized> = {
  data: { en: "Data Readiness", uk: "Готовність даних" },
  problem: { en: "Problem Clarity", uk: "Чіткість задачі" },
  ownership: { en: "Operational Ownership", uk: "Операційна власність" },
  risk: { en: "Risk & Compliance Fit", uk: "Ризики та комплаєнс" },
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    dimension: "problem",
    weight: 1.3,
    prompt: {
      en: "Do you have a measurable baseline today for the workflow you want AI to improve?",
      uk: "Чи маєте ви сьогодні вимірюваний бейзлайн для процесу, який плануєте покращити за допомогою AI?",
    },
    options: [
      { label: { en: "No — it’s still an exploratory idea", uk: "Ні — поки це дослідницька ідея" }, score: 0 },
      { label: { en: "Rough anecdotal estimates only", uk: "Лише приблизні суб’єктивні оцінки" }, score: 1 },
      { label: { en: "We track volume/time, not error rates", uk: "Вимірюємо обсяг/час, але не рівень помилок" }, score: 2 },
      { label: { en: "Yes — clear baseline time, cost, and quality metrics", uk: "Так — чіткі метрики часу, вартості та якості" }, score: 3 },
    ],
  },
  {
    id: "q2",
    dimension: "problem",
    weight: 1.2,
    prompt: {
      en: "Could deterministic software or rule-based automation solve 80%+ of this problem?",
      uk: "Чи може детермінований код або звичайна автоматизація вирішити 80%+ цієї задачі?",
    },
    options: [
      { label: { en: "Yes, we haven’t automated the basics yet", uk: "Так, базову автоматизацію ще не робили" }, score: 0 },
      { label: { en: "Mostly rules, maybe a small AI step", uk: "Переважно правила, можливо невеликий AI-крок" }, score: 1 },
      { label: { en: "Hybrid: structured rules + unstructured inputs", uk: "Гібрид: чіткі правила + неструктуровані входи" }, score: 3 },
      { label: { en: "Purely unstructured text/docs/decisions requiring judgment", uk: "Переважно неструктуровані тексти/документи/рішення" }, score: 3 },
    ],
  },
  {
    id: "q3",
    dimension: "data",
    weight: 1.4,
    prompt: {
      en: "Where does the required data live right now, and how accessible is it?",
      uk: "Де зараз зберігаються потрібні дані й наскільки легко до них підключитися?",
    },
    options: [
      { label: { en: "Doesn’t exist yet or locked in people’s heads", uk: "Ще не зібрані або існують лише в головах людей" }, score: 0 },
      { label: { en: "Scattered across spreadsheets, emails, and PDFs", uk: "Розкидані по таблицях, пошті та PDF" }, score: 1 },
      { label: { en: "In databases/SaaS tools, but needs cleaning and joins", uk: "У базах/SaaS, але потребують очищення й об’єднання" }, score: 2 },
      { label: { en: "Clean, API-accessible, with clear schemas and owners", uk: "Чисті, доступні через API, зі зрозумілими схемами" }, score: 3 },
    ],
  },
  {
    id: "q4",
    dimension: "data",
    weight: 1.2,
    prompt: {
      en: "Do you have real historical examples (50–500 cases) showing what a 'good' output looks like?",
      uk: "Чи є у вас 50–500 реальних історичних прикладів, які показують еталонний результат?",
    },
    options: [
      { label: { en: "None yet", uk: "Поки немає" }, score: 0 },
      { label: { en: "A handful of hand-picked demos", uk: "Кілька вручну підібраних прикладів" }, score: 1 },
      { label: { en: "Raw history exists, needs labeling/curation", uk: "Сира історія є, потрібно розмітити" }, score: 2 },
      { label: { en: "Yes — labeled or easily verifiable historical ground truth", uk: "Так — розмічені або легко перевірювані еталони" }, score: 3 },
    ],
  },
  {
    id: "q5",
    dimension: "ownership",
    weight: 1.2,
    prompt: {
      en: "Who will own integration, monitoring, and iteration after the system ships?",
      uk: "Хто відповідатиме за інтеграцію, моніторинг і розвиток після запуску?",
    },
    options: [
      { label: { en: "Unclear — hoping the contractor handles everything forever", uk: "Невизначено — сподіваємось повністю на підрядника" }, score: 0 },
      { label: { en: "Business ops lead, no internal engineer yet", uk: "Операційний лідер, але без інженера всередині" }, score: 1 },
      { label: { en: "Existing dev team can maintain with clean handover", uk: "Наявна команда розробки зможе підтримувати після передачі" }, score: 3 },
      { label: { en: "Dedicated internal technical owner already assigned", uk: "Вже призначений внутрішній технічний власник" }, score: 3 },
    ],
  },
  {
    id: "q6",
    dimension: "ownership",
    weight: 1.0,
    prompt: {
      en: "What is your current state on this initiative?",
      uk: "На якому етапі зараз ця ініціатива?",
    },
    options: [
      { label: { en: "Early concept — exploring whether AI makes sense", uk: "Рання концепція — перевіряємо, чи потрібен AI" }, score: 1 },
      { label: { en: "Stalled prototype / GPT wrapper that fails on real edge cases", uk: "Застряглий прототип / GPT-обгортка, що ламається на реальних кейсах" }, score: 2 },
      { label: { en: "Validated bottleneck ready for a focused 4–8 week build", uk: "Підтверджене вузьке місце, готове до 4–8-тижневого білду" }, score: 3 },
      { label: { en: "Replacing an expensive or black-box third-party vendor", uk: "Заміна дорогого або закритого стороннього вендора" }, score: 3 },
    ],
  },
  {
    id: "q7",
    dimension: "risk",
    weight: 1.2,
    prompt: {
      en: "What happens if the AI system makes a subtle mistake in production?",
      uk: "Що станеться, якщо AI-система зробить неочевидну помилку в продакшні?",
    },
    options: [
      { label: { en: "Severe legal, financial, or safety harm — zero tolerance", uk: "Критичні юридичні, фінансові чи безпекові наслідки" }, score: 1 },
      { label: { en: "Noticeable customer/ops impact — requires human review gate", uk: "Помітний вплив — потрібен етап перевірки людиною" }, score: 2 },
      { label: { en: "Low-cost reversible mistake caught quickly by users/ops", uk: "Недорога зворотна помилка, яку легко помітити й виправити" }, score: 3 },
      { label: { en: "Internal draft/copilot where a human always approves final action", uk: "Внутрішній копілот, де фінальну дію завжди схвалює людина" }, score: 3 },
    ],
  },
  {
    id: "q8",
    dimension: "risk",
    weight: 1.1,
    prompt: {
      en: "How clear are your data privacy, security, and deployment constraints?",
      uk: "Наскільки чіткі ваші вимоги до приватності даних, безпеки та деплою?",
    },
    options: [
      { label: { en: "Haven’t checked legal/security approval yet", uk: "Ще не узгоджували з юристами/безпекою" }, score: 0 },
      { label: { en: "Strict VPC / no third-party training, needs architecture design", uk: "Жорсткий VPC / заборона навчання третіх сторін, треба проєктувати" }, score: 2 },
      { label: { en: "Standard enterprise cloud APIs (zero-retention) are approved", uk: "Стандартні enterprise cloud API (zero-retention) погоджено" }, score: 3 },
      { label: { en: "Non-sensitive / public data, no special blockers", uk: "Нечутливі / публічні дані без обмежень" }, score: 3 },
    ],
  },
];

export interface QuizRecommendation {
  band: "foundation" | "poc" | "bounded" | "production";
  title: Localized;
  pathSlug: "poc" | "bounded" | "full" | "rescue";
  summary: Localized;
  nextStep: Localized;
}

export function getQuizRecommendation(
  overallPercent: number,
  dimensions: Record<QuizDimension, number>
): QuizRecommendation {
  if (dimensions.data < 45 || overallPercent < 40) {
    return {
      band: "foundation",
      pathSlug: "poc",
      title: {
        en: "Start with Data Foundation & Feasibility before building models",
        uk: "Почніть із фундаменту даних та Feasibility до розробки моделей",
      },
      summary: {
        en: "Your biggest leverage right now is upstream of AI: clarifying the baseline metric, consolidating source data, and checking whether deterministic automation gets you 80% of the win faster.",
        uk: "Зараз найбільший важіль — до самого AI: зафіксувати бейзлайн-метрику, зібрати джерела даних і перевірити, чи дасть детермінована автоматизація 80% ефекту швидше.",
      },
      nextStep: {
        en: "Book a free 2-hour Feasibility Call to map data gaps and avoid wasted build spend.",
        uk: "Забронюйте безкоштовний 2-год Feasibility-дзвінок, щоб розібрати прогалини даних і не витратити бюджет дарма.",
      },
    };
  }
  if (overallPercent < 68) {
    return {
      band: "poc",
      pathSlug: "poc",
      title: {
        en: "Recommended path: 4–6 Week PoC Validation (or Prototype Rescue)",
        uk: "Рекомендований шлях: PoC-валідація за 4–6 тижнів (або Rescue)",
      },
      summary: {
        en: "You have real operational signal, but key unknowns remain in evaluation, accuracy thresholds, or integration scope. A bounded vertical-slice PoC on real data will de-risk the decision.",
        uk: "У вас є сильний операційний запит, але лишаються відкриті питання щодо оцінки якості, порогів точності чи інтеграції. Короткий PoC на реальних даних зніме ризики.",
      },
      nextStep: {
        en: "Run a Feasibility Call to define the golden dataset and PoC exit criteria.",
        uk: "Проведіть Feasibility-дзвінок, щоб визначити golden-датасет і критерії успіху PoC.",
      },
    };
  }
  if (dimensions.risk >= 65 && dimensions.data >= 65 && overallPercent < 85) {
    return {
      band: "bounded",
      pathSlug: "bounded",
      title: {
        en: "Recommended path: 4–8 Week Bounded Production Build",
        uk: "Рекомендований шлях: Обмежений продакшн-білд за 4–8 тижнів",
      },
      summary: {
        en: "Your problem, data access, and ownership are solid. Skip bloated discovery theatre — scope tightly, set automated eval gates, and ship a working production system.",
        uk: "Задача, доступ до даних і внутрішня власність готові. Можна оминути зайву бюрократію: чіткий скоуп, авто-eval гейти й запуск робочої продакшн-системи.",
      },
      nextStep: {
        en: "Book a Feasibility Call to lock in architecture, milestones, and handover criteria.",
        uk: "Забронюйте Feasibility-дзвінок для фіксації архітектури, етапів і критеріїв передачі.",
      },
    };
  }
  return {
    band: "production",
    pathSlug: "full",
    title: {
      en: "High Readiness: Discovery Blueprint → Full Production Delivery",
      uk: "Висока готовність: Discovery Blueprint → Повний продакшн",
    },
    summary: {
      en: "Strong alignment across problem definition, data availability, ownership, and risk boundaries. You are ready for structured architecture blueprint and production execution.",
      uk: "Сильна готовність по задачі, даних, власності та межах ризику. Можна переходити до архітектурного Blueprint і продакшн-реалізації.",
    },
    nextStep: {
      en: "Schedule a Feasibility Call to align on the 6-artifact Blueprint and production timeline.",
      uk: "Заплануйте Feasibility-дзвінок для узгодження Blueprint із 6 артефактів і графіка релізу.",
    },
  };
}
