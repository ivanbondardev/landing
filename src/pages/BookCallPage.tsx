import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { BriefForm } from "../components/BriefForm";
import { useLocale } from "../i18n/helpers";

export default function BookCallPage() {
  const { locale } = useLocale();
  const isUk = locale === "uk";
  const [params] = useSearchParams();

  const initialNote = params.get("note") || "";
  const initialTopic = params.get("path") || params.get("topic") || "";

  const agenda = isUk
    ? [
        "Розбір вашої задачі, поточних даних і вузьких місць",
        "Чесна відповідь, чи справді тут потрібен AI (або дешевший детермінований код)",
        "Рекомендація найлегшого шляху: PoC, обмежений білд, Blueprint чи Rescue",
      ]
    : [
        "Deep dive into your bottleneck, data reality, and constraints",
        "Honest verdict on whether AI is actually needed (vs simpler deterministic software)",
        "Recommended lightest path: PoC, bounded build, Blueprint, or prototype rescue",
      ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="mono-label text-[var(--accent)]">FREE · 2 HOURS</div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isUk ? "Розкажіть про ваш проєкт." : "Tell me about your project."}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            {isUk
              ? "Безкоштовна 2-годинна технічна сесія напряму з AI Solution Architect Іваном Бондарем — без сейлзів і зобов’язань."
              : "A free 2-hour technical feasibility session directly with AI Solution Architect Ivan Bondar — no sales pitch, no obligation."}
          </p>

          <ul className="space-y-2.5 border-t border-[var(--border)] pt-5 text-xs text-[var(--fg)]">
            {agenda.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pass)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <BriefForm mode="call" initialNote={initialNote} initialTopic={initialTopic} />
        </div>
      </div>
    </div>
  );
}
