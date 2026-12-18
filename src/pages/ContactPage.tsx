import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MessageSquare, Send } from "lucide-react";
import { SITE } from "../config/site";
import { useLocale } from "../i18n/helpers";

export default function ContactPage() {
  const { locale, to } = useLocale();
  const isUk = locale === "uk";
  const authorName = isUk ? SITE.author.nameUk : SITE.author.nameEn;

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">CONTACT</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk
            ? "Прямий зв’язок із AI Solution Architect."
            : "Talk directly to the AI Solution Architect."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Відповідаю особисто — без акаунт-менеджерів, кол-центрів і сейлз-скриптів. Робочий часовий пояс: "
            : "You speak directly with the engineer who designs and builds your system — no account managers or sales scripts. Working timezone: "}
          <span className="font-mono text-[var(--fg)]">{SITE.author.timezone}</span>.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        <a
          href={SITE.author.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between rounded-lg border border-[var(--accent)]/40 bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
        >
          <div>
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
              <MessageSquare className="h-4.5 w-4.5" />
            </div>
            <h2 className="mt-4 text-base font-bold group-hover:text-[var(--accent)]">LinkedIn</h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              {isUk
                ? `Найшвидший прямий канал до ${authorName}. Напишіть коротко про задачу — відповім протягом 1 робочого дня.`
                : `Fastest direct line to ${authorName}. Send a short note on your bottleneck — reply within one business day.`}
            </p>
          </div>
          <div className="mt-5 inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)]">
            {isUk ? "Відкрити профіль" : "Open LinkedIn profile"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </a>

        <Link
          to={to("/book-a-call")}
          className="group flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
        >
          <div>
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--surface-2)] text-[var(--fg)]">
              <Send className="h-4.5 w-4.5" />
            </div>
            <h2 className="mt-4 text-base font-bold group-hover:text-[var(--accent)]">
              {isUk ? "Feasibility-дзвінок (2 год)" : "Feasibility Call (2 hours)"}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              {isUk
                ? "Безкоштовний структурований розбір вашого проєкту, даних та оптимального маршруту доставки."
                : "Free structured technical session on your project, data reality, and lightest delivery path."}
            </p>
          </div>
          <div className="mt-5 font-mono text-xs text-[var(--accent)]">
            {isUk ? "Підготувати бриф →" : "Prepare brief →"}
          </div>
        </Link>

        <Link
          to={to("/architect-feedback")}
          className="group flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
        >
          <div>
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--surface-2)] text-[var(--fg)]">
              <Mail className="h-4.5 w-4.5" />
            </div>
            <h2 className="mt-4 text-base font-bold group-hover:text-[var(--accent)]">
              {isUk ? "Асинхронний фідбек" : "Async Architect Feedback"}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              {isUk
                ? "Зберіть структурований бриф — отримаєте письмову технічну оцінку без обов’язкового дзвінка."
                : "Share a structured brief and receive a written technical assessment without booking a call."}
            </p>
          </div>
          <div className="mt-5 font-mono text-xs text-[var(--accent)]">
            {isUk ? "Описати задачу →" : "Submit idea →"}
          </div>
        </Link>
      </div>

      {SITE.author.email && (
        <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-xs">
          Email:{" "}
          <a href={`mailto:${SITE.author.email}`} className="text-[var(--accent)] hover:underline">
            {SITE.author.email}
          </a>
        </div>
      )}
    </div>
  );
}
