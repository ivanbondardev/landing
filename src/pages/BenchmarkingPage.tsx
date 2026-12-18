import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BENCHMARK_ROWS } from "../data/methodology";
import { SITE } from "../config/site";
import { useLocale } from "../i18n/helpers";

export default function BenchmarkingPage() {
  const { locale, to } = useLocale();
  const isUk = locale === "uk";

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">BENCHMARKING</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk
            ? "Чотири способи запустити AI. Чесне порівняння."
            : "Four ways to ship AI. Compared honestly."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Головне рішення перед стартом — не «який підрядник», а «купити SaaS, найняти агенцію, зібрати внутрішню команду чи працювати 1:1 із незалежним AI-архітектором». Нижче — реальні компроміси без вигаданих балів."
            : "The decision before choosing a partner is usually buy vs hire vs agency vs independent architect. Each option has a real shape across timeline, IP ownership, lock-in, and overhead."}
        </p>
      </header>

      <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
              <th className="p-4 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                {isUk ? "Критерій" : "Dimension"}
              </th>
              <th className="p-4 font-semibold">Off-the-Shelf SaaS</th>
              <th className="p-4 font-semibold">{isUk ? "Традиційна агенція" : "Dev Agency"}</th>
              <th className="p-4 font-semibold">{isUk ? "Внутрішня ML-команда" : "In-House ML Team"}</th>
              <th className="bg-[var(--accent-soft)] p-4 font-bold text-[var(--accent)]">
                {SITE.brand} ({isUk ? "Соло-архітектор" : "Solo Architect"})
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {BENCHMARK_ROWS.map((row) => (
              <tr key={row.dimension.en}>
                <td className="p-4 font-semibold text-[var(--fg)]">{row.dimension[locale]}</td>
                <td className="p-4 text-[var(--muted)]">{row.saas[locale]}</td>
                <td className="p-4 text-[var(--muted)]">{row.agency[locale]}</td>
                <td className="p-4 text-[var(--muted)]">{row.inhouse[locale]}</td>
                <td className="bg-[var(--accent-soft)]/50 p-4 font-medium text-[var(--fg)]">
                  {row.solo[locale]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="max-w-xl text-sm text-[var(--muted)]">
          {isUk
            ? "Не впевнені, чи вам зараз потрібен зовнішній архітектор, чи вистачить готового SaaS? Розберемо чесно за 2 години на Feasibility Call."
            : "Unsure whether your use case needs custom engineering or a $50/mo SaaS tool? We can sort it out honestly on a free Feasibility Call."}
        </div>
        <Link
          to={to("/book-a-call")}
          className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
        >
          {isUk ? "Забронювати дзвінок" : "Book a feasibility call"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
