import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RotateCcw } from "lucide-react";
import {
  DIMENSION_LABELS,
  QUIZ_QUESTIONS,
  getQuizRecommendation,
  type QuizDimension,
} from "../data/quiz";
import { useLocale } from "../i18n/helpers";

export default function ExpertQuizPage() {
  const { locale, to } = useLocale();
  const isUk = locale === "uk";

  const [started, setStarted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const finished = Object.keys(answers).length === QUIZ_QUESTIONS.length && started;
  const currentQ = QUIZ_QUESTIONS[stepIndex];

  const scores = useMemo(() => {
    const dimEarned: Record<QuizDimension, number> = { data: 0, problem: 0, ownership: 0, risk: 0 };
    const dimMax: Record<QuizDimension, number> = { data: 0, problem: 0, ownership: 0, risk: 0 };

    for (const q of QUIZ_QUESTIONS) {
      const val = answers[q.id] ?? 0;
      dimEarned[q.dimension] += val * q.weight;
      dimMax[q.dimension] += 3 * q.weight;
    }

    const dimPercent: Record<QuizDimension, number> = {
      data: Math.round((dimEarned.data / dimMax.data) * 100),
      problem: Math.round((dimEarned.problem / dimMax.problem) * 100),
      ownership: Math.round((dimEarned.ownership / dimMax.ownership) * 100),
      risk: Math.round((dimEarned.risk / dimMax.risk) * 100),
    };

    const totalEarned = Object.values(dimEarned).reduce((a, b) => a + b, 0);
    const totalMax = Object.values(dimMax).reduce((a, b) => a + b, 0);
    const overall = Math.round((totalEarned / totalMax) * 100);

    return {
      overall,
      dimensions: dimPercent,
      recommendation: getQuizRecommendation(overall, dimPercent),
    };
  }, [answers]);

  const selectAnswer = (qId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: score }));
    if (stepIndex < QUIZ_QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    }
  };

  const reset = () => {
    setAnswers({});
    setStepIndex(0);
    setStarted(false);
  };

  if (!started) {
    return (
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        <div className="mono-label text-[var(--accent)]">AI READINESS QUIZ</div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk ? "Наскільки ваш проєкт готовий до AI?" : "How ready is your project for AI?"}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Вісім зважених питань по даних, чіткості задачі, операційній власності та ризиках. Наприкінці ви отримаєте зважений бал, розбивку по кожному виміру і конкретну рекомендацію найлегшого наступного кроку — без реєстрації й спаму."
            : "Eight weighted questions across data readiness, problem clarity, ownership, and risk. At the end you get an honest score, per-dimension breakdown, and the lightest recommended next step — no email gate."}
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="font-mono text-lg font-bold">8</div>
            <div className="text-xs text-[var(--muted)]">
              {isUk ? "питань · ~4 хвилини" : "questions · ~4 minutes"}
            </div>
          </div>
          <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="font-mono text-lg font-bold">4</div>
            <div className="text-xs text-[var(--muted)]">
              {isUk ? "зважені виміри готовності" : "weighted readiness dimensions"}
            </div>
          </div>
          <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="font-mono text-lg font-bold">0</div>
            <div className="text-xs text-[var(--muted)]">
              {isUk ? "обов’язкових форм до результату" : "email gates before your score"}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setStarted(true)}
          className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
        >
          {isUk ? "Оцінити мій проєкт" : "Score my project"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  if (finished) {
    const rec = scores.recommendation;
    const summaryParam = encodeURIComponent(
      `AI Readiness Quiz: ${scores.overall}/100 (Data ${scores.dimensions.data}%, Problem ${scores.dimensions.problem}%, Ownership ${scores.dimensions.ownership}%, Risk ${scores.dimensions.risk}%) — ${rec.title[locale]}`
    );

    return (
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="mono-label text-[var(--accent)]">
            {isUk ? "РЕЗУЛЬТАТ ОЦІНКИ" : "READINESS RESULT"}
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {isUk ? "Пройти ще раз" : "Retake quiz"}
          </button>
        </div>

        <div className="rounded-lg border border-[var(--accent)]/50 bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <div className="font-mono text-4xl font-bold text-[var(--accent)]">
                {scores.overall}
                <span className="text-lg text-[var(--muted)]">/100</span>
              </div>
              <h1 className="mt-2 text-xl font-bold sm:text-2xl">{rec.title[locale]}</h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{rec.summary[locale]}</p>

          <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-6">
            {(["data", "problem", "ownership", "risk"] as QuizDimension[]).map((dim) => {
              const pct = scores.dimensions[dim];
              return (
                <div key={dim} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{DIMENSION_LABELS[dim][locale]}</span>
                    <span className="font-mono font-semibold">{pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 text-xs text-[var(--fg)]">
            <strong>{isUk ? "Наступний крок: " : "Suggested next step: "}</strong>
            {rec.nextStep[locale]}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={to(`/book-a-call?path=${rec.pathSlug}&note=${summaryParam}`)}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
            >
              {isUk ? "Перенести результат у Feasibility Call" : "Bring this score to a Feasibility Call"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to={to(`/architect-feedback?note=${summaryParam}`)}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--accent)]"
            >
              {isUk ? "Отримати письмовий фідбек" : "Get async written feedback"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const progress = Math.round(((stepIndex + 1) / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-14 sm:px-6">
      <div className="flex items-center justify-between font-mono text-xs text-[var(--muted)]">
        <span>
          {stepIndex + 1} / {QUIZ_QUESTIONS.length} · {DIMENSION_LABELS[currentQ.dimension][locale]}
        </span>
        <span>{progress}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-2)]">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <h1 className="text-lg font-bold leading-snug sm:text-xl">{currentQ.prompt[locale]}</h1>
        <div className="mt-5 space-y-2.5">
          {currentQ.options.map((opt) => {
            const isChosen = answers[currentQ.id] === opt.score;
            return (
              <button
                key={opt.label.en}
                type="button"
                onClick={() => selectAnswer(currentQ.id, opt.score)}
                className={`block w-full rounded-md border p-3.5 text-left text-sm transition-colors ${
                  isChosen
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]"
                }`}
              >
                {opt.label[locale]}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)] disabled:opacity-35"
          >
            ← {isUk ? "Назад" : "Previous"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]"
          >
            {isUk ? "Скинути" : "Reset"}
          </button>
        </div>
      </div>
    </div>
  );
}
