import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { CASES, PROBLEM_LABELS, type ProblemCategory } from "../data/cases";
import { UI } from "../data/ui";
import { useLocale } from "../i18n/helpers";

const PROBLEM_KEYS: ProblemCategory[] = ["prototype", "data", "handoff", "feasibility"];

export default function CaseStudiesPage() {
  const { locale, to } = useLocale();
  const t = UI[locale];
  const isUk = locale === "uk";
  const [searchParams, setSearchParams] = useSearchParams();

  const problemFilter = searchParams.get("problem") as ProblemCategory | null;
  const query = (searchParams.get("q") || "").trim().toLowerCase();

  const setFilter = (problem: ProblemCategory | null, q?: string) => {
    const next = new URLSearchParams();
    if (problem) next.set("problem", problem);
    const nextQ = q !== undefined ? q : searchParams.get("q") || "";
    if (nextQ.trim()) next.set("q", nextQ);
    setSearchParams(next, { replace: true });
  };

  const filtered = CASES.filter((c) => {
    if (problemFilter && c.problem !== problemFilter) return false;
    if (!query) return true;
    const hay = [
      c.code,
      c.headline[locale],
      c.context[locale],
      c.industry[locale],
      c.technology[locale],
      ...c.stack,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">CASES &amp; REFERENCE ARCHITECTURES</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk
            ? "Як виглядає реальна доставка від проблеми до продакшну."
            : "How real delivery runs from bottleneck to production."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {t.common.representativeNote}
        </p>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter(null)}
            className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              !problemFilter
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
            }`}
          >
            {t.common.all} ({CASES.length})
          </button>
          {PROBLEM_KEYS.map((key) => {
            const active = problemFilter === key;
            const count = CASES.filter((c) => c.problem === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
                }`}
              >
                {PROBLEM_LABELS[key][locale]} ({count})
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            value={searchParams.get("q") || ""}
            onChange={(e) => setFilter(problemFilter, e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] py-2 pr-3 pl-9 text-xs text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--muted)]">
          {t.common.noResults}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Link
              key={c.slug}
              to={to(`/case-studies/${c.slug}`)}
              className="group flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label text-[var(--muted)]">{c.code}</span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {c.metric[locale]}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-semibold leading-snug group-hover:text-[var(--accent)]">
                  {c.headline[locale]}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {c.context[locale]}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.stack.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--muted)]">
                <span>{c.industry[locale]}</span>
                <span>{c.timeline[locale]}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
