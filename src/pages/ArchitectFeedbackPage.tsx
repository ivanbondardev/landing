import { useSearchParams } from "react-router-dom";
import { BriefForm } from "../components/BriefForm";
import { useLocale } from "../i18n/helpers";

export default function ArchitectFeedbackPage() {
  const { locale } = useLocale();
  const isUk = locale === "uk";
  const [params] = useSearchParams();
  const initialNote = params.get("note") || "";

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="mono-label text-[var(--accent)]">ASYNC ASSESSMENT · 1 BUSINESS DAY</div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isUk
              ? "Отримайте письмову думку архітектора до старту."
              : "Get an architect’s written take before you commit."}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            {isUk
              ? "Не готові до дзвінка? Опишіть ідею, поточний прототип або технічний вибір. Протягом одного робочого дня я надішлю структуровану оцінку: ризики даних, архітектурні компроміси й реалістичний обсяг робіт."
              : "Not ready for a call yet? Share an AI idea, stalled prototype, or architecture trade-off. Within one business day you will get a structured written assessment covering data risks, technical trade-offs, and realistic scope."}
          </p>
        </div>

        <div className="lg:col-span-7">
          <BriefForm mode="feedback" initialNote={initialNote} />
        </div>
      </div>
    </div>
  );
}
