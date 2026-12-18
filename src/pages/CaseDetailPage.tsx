import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASES, PROBLEM_LABELS } from "../data/cases";
import { UI } from "../data/ui";
import { useLocale } from "../i18n/helpers";

export default function CaseDetailPage() {
  const { slug } = useParams();
  const { locale, to } = useLocale();
  const t = UI[locale];
  const isUk = locale === "uk";

  const item = CASES.find((c) => c.slug === slug);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold">{isUk ? "Кейс не знайдено" : "Case not found"}</h1>
        <Link to={to("/case-studies")} className="mt-4 inline-block text-sm text-[var(--accent)] hover:underline">
          {t.common.backToCases}
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6">
      <Link
        to={to("/case-studies")}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.common.backToCases}
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono-label rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[var(--muted)]">
            {item.code}
          </span>
          <span className="mono-label rounded bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent)]">
            {item.metric[locale]}
          </span>
          <span className="mono-label text-[var(--muted)]">
            {item.industry[locale]} · {item.timeline[locale]}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">{item.headline[locale]}</h1>
        <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {item.context[locale]}
        </p>

        <div className="rounded-md border border-[var(--border)] bg-[var(--surface-2)]/70 px-4 py-2.5 text-xs text-[var(--muted)]">
          {t.common.representativeNote}
        </div>
      </header>

      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="mono-label text-[var(--warn)]">
          {isUk ? "01 / Проблема" : "01 / The Challenge"}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg)]">{item.challenge[locale]}</p>
      </section>

      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="mono-label text-[var(--accent)]">
          {isUk ? "02 / Архітектурний підхід" : "02 / Architecture & Approach"}
        </h2>
        <ul className="space-y-3 text-sm leading-relaxed text-[var(--muted)]">
          {item.approach[locale].map((step) => (
            <li key={step} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <h2 className="mono-label text-[var(--pass)]">
          {isUk ? "03 / Результат і передача" : "03 / Outcome & Ownership"}
        </h2>
        <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--fg)]">
          {item.outcome[locale].map((o) => (
            <li key={o} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pass)]" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
        <div>
          <div className="mono-label mb-2 text-[var(--muted)]">
            {isUk ? "Стек і категорія" : "Stack & category"}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)]">
              {PROBLEM_LABELS[item.problem][locale]}
            </span>
            {item.stack.map((s) => (
              <span
                key={s}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <Link
          to={to(`/book-a-call?topic=${item.slug}`)}
          className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
        >
          {isUk ? "Схожа задача? Обговорити" : "Similar bottleneck? Discuss it"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </article>
  );
}
