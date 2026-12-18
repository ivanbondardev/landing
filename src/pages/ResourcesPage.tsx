import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "../data/articles";
import { UI } from "../data/ui";
import { useLocale } from "../i18n/helpers";

export default function ResourcesPage() {
  const { locale, to } = useLocale();
  const t = UI[locale];
  const isUk = locale === "uk";

  const categories = [...new Set(ARTICLES.map((a) => a.category[locale]))];
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const visible = selectedCategory
    ? ARTICLES.filter((a) => a.category[locale] === selectedCategory)
    : ARTICLES;

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">RESOURCES &amp; FIELD NOTES</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk ? "Практичні нотатки про продакшн-AI." : "What works in production AI, written down."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Усі статті доступні українською та англійською зі 100% паритетом. Без переказу пресрелізів — лише архітектурні рішення, патерни оцінки та реальні межі AI."
            : "Every article ships in both English and Ukrainian with 100% parity — practical architecture trade-offs, evaluation patterns, and honest AI boundaries."}
        </p>
      </header>

      {/* Quiz Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-6 sm:flex-row sm:items-center">
        <div>
          <div className="mono-label text-[var(--accent)]">INTERACTIVE TOOL</div>
          <h2 className="mt-1 text-lg font-bold">
            {isUk ? "AI Readiness Quiz — 8 питань" : "AI Readiness Quiz — 8 questions"}
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {isUk
              ? "Отримайте зважений бал готовності по 4 вимірах і конкретний рекомендований шлях доставки."
              : "Get a weighted 4-dimension readiness score and a tailored delivery path recommendation in 5 minutes."}
          </p>
        </div>
        <Link
          to={to("/expert-quiz")}
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
        >
          {isUk ? "Пройти тест" : "Score my project"}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory(null)}
          className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            selectedCategory === null
              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
          }`}
        >
          {t.common.all} ({ARTICLES.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === cat
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((a) => (
          <Link
            key={a.slug}
            to={to(`/articles/${a.slug}`)}
            className="group flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                <span>{a.category[locale]}</span>
                <span>{a.publishedAt}</span>
              </div>
              <h2 className="mt-3 text-base font-semibold leading-snug group-hover:text-[var(--accent)]">
                {a.title[locale]}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                {a.excerpt[locale]}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px]">
              <span className="text-[var(--muted)]">
                {a.readMinutes} {t.common.minRead}
              </span>
              <span className="text-[var(--accent)]">{t.common.readMore} →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
