import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE } from "../config/site";
import { UI } from "../data/ui";
import { useLocale } from "../i18n/helpers";

interface BriefFormProps {
  mode: "call" | "feedback";
  initialNote?: string;
  initialTopic?: string;
}

const STAGE_OPTIONS = [
  { id: "idea", en: "Early concept / feasibility", uk: "Рання ідея / feasibility" },
  { id: "stalled", en: "Stalled prototype / rescue", uk: "Застряглий прототип / rescue" },
  { id: "workflow", en: "Manual workflow / data cleanup", uk: "Ручний процес / дані" },
  { id: "scale", en: "Production build / architecture review", uk: "Продакшн-білд / рев’ю архітектури" },
];

export function BriefForm({ mode, initialNote = "", initialTopic = "" }: BriefFormProps) {
  const { locale } = useLocale();
  const t = UI[locale];
  const isUk = locale === "uk";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [stage, setStage] = useState(initialTopic || "stalled");
  const [message, setMessage] = useState(initialNote);
  const [honeypot, setHoneypot] = useState("");

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  const stageLabel =
    STAGE_OPTIONS.find((s) => s.id === stage)?.[locale] || stage;

  const formattedBrief = [
    mode === "call"
      ? isUk
        ? "Запит на безкоштовний Feasibility Call (2 год)"
        : "Request: Free 2-hour Feasibility Call"
      : isUk
        ? "Запит на асинхронний розбір архітектора"
        : "Request: Async Architect Feedback",
    name ? `${isUk ? "Ім’я" : "Name"}: ${name}` : "",
    company ? `${isUk ? "Компанія" : "Company"}: ${company}` : "",
    email ? `Email: ${email}` : "",
    `${isUk ? "Стадія / фокус" : "Stage / focus"}: ${stageLabel}`,
    "",
    message.trim() || (isUk ? "(Короткий опис задачі)" : "(Brief project description)"),
  ]
    .filter(Boolean)
    .join("\n");

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (!SITE.formEndpoint) {
      await copyBrief();
      return;
    }

    setStatus("submitting");
    try {
      const endpointPath = mode === "call" ? "/book-a-call" : "/architect-feedback";
      const res = await fetch(`${SITE.formEndpoint}${endpointPath}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          replyTo: email,
          company,
          stage: stageLabel,
          body: formattedBrief,
          _honeypot: honeypot,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="company-website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div>
        <div className="mb-2 text-xs font-semibold">
          {isUk ? "Що найближче до вашої ситуації?" : "What best describes where you are?"}
        </div>
        <div className="flex flex-wrap gap-2">
          {STAGE_OPTIONS.map((opt) => {
            const active = stage === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStage(opt.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--accent)]"
                }`}
              >
                {opt[locale]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium">
          <span>{isUk ? "Ваше ім’я *" : "Your name *"}</span>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isUk ? "Олена Коваленко" : "Alex Morgan"}
            className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5 text-xs font-medium">
          <span>{isUk ? "Робочий email" : "Work email"}</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs font-medium">
        <span>{isUk ? "Компанія / продукт (необов’язково)" : "Company / product (optional)"}</span>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder={isUk ? "Назва компанії або сфера" : "Company name or domain"}
          className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
        />
      </label>

      <label className="block space-y-1.5 text-xs font-medium">
        <span>
          {mode === "call"
            ? isUk
              ? "Коротко про задачу, прототип або вузьке місце *"
              : "Brief description of the workflow, prototype, or question *"
            : isUk
              ? "Опишіть ідею, архітектуру або проблему для оцінки *"
              : "Describe your AI idea, architecture, or bottleneck *"}
        </span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isUk
              ? "Напр.: маємо прототип екстракції інвойсів, який помиляється на таблицях; хочемо зрозуміти архітектуру та оцінити 4–6 тижневий план..."
              : "E.g. We have an invoice extraction prototype failing on scanned tables and want to validate a production architecture..."
          }
          className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] p-3 text-sm leading-relaxed text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        {SITE.formEndpoint ? (
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-fg)] disabled:opacity-50"
          >
            {t.common.sendDirect}
          </button>
        ) : null}

        <button
          type="button"
          onClick={copyBrief}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold transition-colors ${
            SITE.formEndpoint
              ? "border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]"
              : "bg-[var(--accent)] text-[var(--accent-fg)]"
          }`}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? t.common.copied : t.common.copyBrief}
        </button>

        <a
          href={SITE.author.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--accent)]"
        >
          {t.common.openLinkedin}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {status === "sent" && (
        <p className="text-xs font-medium text-[var(--pass)]">{t.common.sentSuccess}</p>
      )}
      {status === "error" && (
        <p className="text-xs font-medium text-[var(--warn)]">{t.common.submitError}</p>
      )}

      {!SITE.formEndpoint && (
        <p className="text-xs text-[var(--muted)]">
          {isUk
            ? "Скопіюйте структурований бриф в 1 клік і надішліть у LinkedIn напряму Івану Бондарю — відповідь протягом одного робочого дня."
            : "Copy your structured brief in one click and paste it directly into a LinkedIn message to Ivan Bondar — reply within one business day."}
        </p>
      )}
    </form>
  );
}
