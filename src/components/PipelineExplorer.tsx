import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { CHECKPOINTS, DELIVERY_PATHS } from "../data/methodology";
import { useLocale } from "../i18n/helpers";

export function PipelineExplorer({ compact = false }: { compact?: boolean }) {
  const { locale, to } = useLocale();
  const [activePathId, setActivePathId] = useState<"full" | "poc" | "bounded" | "rescue">("full");
  const activePath = DELIVERY_PATHS.find((p) => p.id === activePathId) || DELIVERY_PATHS[2];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Delivery paths">
        {DELIVERY_PATHS.map((p) => {
          const isActive = p.id === activePathId;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActivePathId(p.id)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]"
              }`}
            >
              {p.name[locale]}{" "}
              <span className={isActive ? "opacity-80" : "text-[var(--muted)]"}>
                · {p.timeline[locale]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {CHECKPOINTS.map((cp) => {
          const included = activePath.activeCheckpoints.includes(cp.id);
          return (
            <div
              key={cp.id}
              className={`rounded-md border p-4 transition-all ${
                included
                  ? "border-[var(--accent)] bg-[var(--surface)] shadow-xs"
                  : "border-[var(--border)] bg-[var(--surface-2)]/50 opacity-45"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="mono-label text-[var(--accent)]">PHASE {cp.code}</span>
                {included && (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-sm font-semibold">{cp.name[locale]}</h3>
              <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">{cp.duration[locale]}</p>
              {!compact && (
                <>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)]">{cp.summary[locale]}</p>
                  <ul className="mt-3 space-y-1 border-t border-[var(--border)] pt-2.5 text-[11px] text-[var(--muted)]">
                    {cp.deliverables[locale].map((d) => (
                      <li key={d} className="flex items-start gap-1.5">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center">
        <div className="space-y-1 text-sm">
          <div className="font-semibold text-[var(--fg)]">
            {activePath.name[locale]}{" "}
            <span className="font-mono text-xs font-normal text-[var(--accent)]">
              ({activePath.timeline[locale]})
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--muted)]">{activePath.bestFor[locale]}</p>
          <p className="font-mono text-[11px] text-[var(--fg)]">{activePath.summary[locale]}</p>
        </div>
        <Link
          to={to(`/book-a-call?path=${activePath.id}`)}
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
        >
          {locale === "uk" ? "Обговорити цей шлях" : "Discuss this path"}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
