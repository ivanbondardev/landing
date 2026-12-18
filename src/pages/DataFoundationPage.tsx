import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { DATA_FOUNDATION_PILLARS } from "../data/specialisations";
import { useLocale } from "../i18n/helpers";

export default function DataFoundationPage() {
  const { locale, to } = useLocale();
  const isUk = locale === "uk";

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">DATA FOUNDATION</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk
            ? "Передумова, від якої залежить кожен AI-проєкт."
            : "The precondition every production AI system depends on."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Те, що блокує AI у продакшні, майже завжди знаходиться до моделі: неузгоджені схеми, дублікати сутностей, відсутність прав доступу й еталонів оцінки. Наведення ладу в даних одразу окупається і для аналітики, і для продукту."
            : "What blocks AI in production sits upstream of the model: inconsistent schemas, duplicate identities, missing ACLs, and zero ground truth. Fixing the data layer pays off for analytics and core operations even beyond AI."}
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DATA_FOUNDATION_PILLARS.map((p) => (
          <div
            key={p.code}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="mono-label text-[var(--accent)]">{p.code}</div>
            <h2 className="mt-2 text-base font-semibold">{p.title[locale]}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{p.body[locale]}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--accent)]/40 bg-[var(--surface)] p-6">
        <div className="max-w-xl">
          <h2 className="text-base font-bold">
            {isUk ? "Потрібен аудит готовності даних?" : "Need a data readiness check?"}
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {isUk
              ? "Розберемо ваші джерела даних, схеми й ризики на безкоштовній 2-год сесії або почніть із 5-хвилинного квізу."
              : "Review your data sources, schemas, and risks on a free 2-hour session, or start with the 5-minute readiness quiz."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to={to("/book-a-call?topic=data-foundation")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
          >
            {isUk ? "Забронювати дзвінок" : "Book a call"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={to("/expert-quiz")}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--accent)]"
          >
            {isUk ? "Пройти AI Quiz" : "Take AI Quiz"}
          </Link>
        </div>
      </div>
    </div>
  );
}
