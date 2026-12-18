import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, ArrowRight, Layers } from "lucide-react";
import { SPECIALISATIONS } from "../data/specialisations";
import { CASES } from "../data/cases";
import { useLocale } from "../i18n/helpers";

export default function SpecialisationsPage() {
  const { locale, to } = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  const isUk = locale === "uk";

  const requestedTab = searchParams.get("tab") || "llms";
  const active = SPECIALISATIONS.find((s) => s.id === requestedTab) || SPECIALISATIONS[0];
  const techTabs = SPECIALISATIONS.filter((s) => s.group === "technology");
  const domainTabs = SPECIALISATIONS.filter((s) => s.group === "domain");
  const relatedCases = CASES.filter((c) => active.relatedCaseSlugs.includes(c.slug));

  const selectTab = (id: string) => {
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">SPECIALISATIONS</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk
            ? "Спеціалізація за технологіями та доменами."
            : "Focused capabilities across AI systems and domains."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Оберіть напрям нижче, щоб побачити типові точки відмови в продакшні та архітектурний патерн, який їх усуває."
            : "Select a capability or domain below to inspect common production failure modes and the engineering architecture used to solve them."}
        </p>
      </header>

      {/* Tabs */}
      <div className="space-y-4">
        <div>
          <div className="mono-label mb-2 text-[var(--muted)]">
            {isUk ? "Технології" : "Technologies"}
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {techTabs.map((tab) => {
              const isSelected = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectTab(tab.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
                  }`}
                >
                  {tab.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mono-label mb-2 text-[var(--muted)]">
            {isUk ? "Домени" : "Domains"}
          </div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {domainTabs.map((tab) => {
              const isSelected = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectTab(tab.id)}
                  className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
                  }`}
                >
                  {tab.label[locale]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Detail */}
      <section className="space-y-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="max-w-3xl">
          <span className="mono-label text-[var(--accent)]">{active.label[locale]}</span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">{active.headline[locale]}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{active.summary[locale]}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-md border border-[var(--border)] bg-[var(--bg)] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--warn)]">
              <AlertTriangle className="h-4 w-4" />
              {isUk ? "Де ламаються прототипи" : "Where prototypes usually stall"}
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)]">
              {active.failureModes[locale].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warn)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-[var(--border)] bg-[var(--bg)] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--pass)]">
              <Layers className="h-4 w-4" />
              {isUk ? "Продакшн-архітектура" : "Production architecture pattern"}
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted)]">
              {active.architecturePattern[locale].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pass)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {relatedCases.length > 0 && (
          <div className="border-t border-[var(--border)] pt-6">
            <div className="mono-label mb-3 text-[var(--muted)]">
              {isUk ? "Пов’язані архітектурні кейси" : "Related architecture cases"}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {relatedCases.map((c) => (
                <Link
                  key={c.slug}
                  to={to(`/case-studies/${c.slug}`)}
                  className="group flex items-center justify-between gap-4 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 hover:border-[var(--accent)]"
                >
                  <div>
                    <div className="font-mono text-[11px] text-[var(--accent)]">
                      {c.code} · {c.metric[locale]}
                    </div>
                    <div className="mt-1 text-xs font-semibold group-hover:text-[var(--accent)]">
                      {c.headline[locale]}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--muted)] group-hover:text-[var(--accent)]" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
