import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ARTICLES } from "../data/articles";
import { SITE } from "../config/site";
import { UI } from "../data/ui";
import { useLocale } from "../i18n/helpers";

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const { locale, to } = useLocale();
  const t = UI[locale];
  const isUk = locale === "uk";

  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold">{isUk ? "Статтю не знайдено" : "Article not found"}</h1>
        <Link to={to("/resources")} className="mt-4 inline-block text-sm text-[var(--accent)] hover:underline">
          {t.common.backToResources}
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl space-y-10 px-4 py-14 sm:px-6">
      <Link
        to={to("/resources")}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.common.backToResources}
      </Link>

      <header className="space-y-4 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--muted)]">
          <span className="text-[var(--accent)]">{article.category[locale]}</span>
          <span>·</span>
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          <span>·</span>
          <span>
            {article.readMinutes} {t.common.minRead}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">{article.title[locale]}</h1>
        <p className="text-base leading-relaxed text-[var(--muted)]">{article.excerpt[locale]}</p>

        <div className="flex items-center gap-3 pt-2">
          <img
            src={SITE.author.avatar}
            alt={isUk ? SITE.author.nameUk : SITE.author.nameEn}
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-[var(--border)] object-cover"
          />
          <div className="text-xs">
            <div className="font-semibold">{isUk ? SITE.author.nameUk : SITE.author.nameEn}</div>
            <div className="text-[var(--muted)]">
              {isUk ? SITE.author.shortRoleUk : SITE.author.shortRoleEn}
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-8">
        {article.sections.map((sec) => (
          <section key={sec.heading.en} className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight">{sec.heading[locale]}</h2>
            {sec.paragraphs[locale].map((p) => (
              <p key={p} className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="space-y-2 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--fg)]">
                {sec.bullets[locale].map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <footer className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="text-sm font-semibold">
          {isUk
            ? "Хочете перевірити, як це працює у вашій системі?"
            : "Want to apply this to your own architecture?"}
        </div>
        <p className="mt-1.5 text-xs text-[var(--muted)]">
          {isUk
            ? "Надішліть короткий опис задачі або забронюйте безкоштовний 2-годинний Feasibility Call."
            : "Send a short project description for async written feedback or book a free 2-hour Feasibility Call."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link
            to={to("/book-a-call")}
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)]"
          >
            {isUk ? "Feasibility-дзвінок" : "Book a feasibility call"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={to("/architect-feedback")}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-4 py-2 text-xs font-semibold hover:border-[var(--accent)]"
          >
            {isUk ? "Запитати архітектора" : "Ask an architect"}
          </Link>
        </div>
      </footer>
    </article>
  );
}
