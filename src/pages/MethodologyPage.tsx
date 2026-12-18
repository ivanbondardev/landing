import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BLUEPRINT_ARTIFACTS } from "../data/methodology";
import { useLocale } from "../i18n/helpers";
import { PipelineExplorer } from "../components/PipelineExplorer";

export default function MethodologyPage() {
  const { locale, to } = useLocale();
  const isUk = locale === "uk";

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
      <header className="max-w-3xl">
        <div className="mono-label text-[var(--accent)]">METHODOLOGY</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {isUk
            ? "Адаптивні шляхи. Одна прозора карта доставки."
            : "Right-sized paths. One transparent delivery map."}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {isUk
            ? "Кожен проєкт починається з безкоштовного 2-годинного Feasibility-дзвінка. Після нього ми обираємо найлегший шлях, що контролює технічні й дата-ризики: PoC, обмежений білд, повний продакшн або порятунок прототипу."
            : "Every engagement starts with a free 2-hour Feasibility Call. From there we pick the lightest path that still controls technical and data risk: PoC validation, bounded build, full production, or prototype rescue."}
        </p>
      </header>

      <section id="checkpoints" className="space-y-6">
        <div id="paths">
          <div className="mono-label text-[var(--accent)]">
            {isUk ? "01 / П’ЯТЬ ЧЕКПОІНТІВ І ЧОТИРИ ШЛЯХИ" : "01 / FIVE CHECKPOINTS & FOUR PATHS"}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">
            {isUk ? "Не кожному проєкту потрібні всі 5 фаз" : "Not every project needs all five phases"}
          </h2>
        </div>
        <PipelineExplorer />
      </section>

      <section id="artifacts" className="space-y-6">
        <div className="max-w-2xl">
          <div className="mono-label text-[var(--accent)]">02 / DISCOVERY &amp; BLUEPRINT</div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">
            {isUk
              ? "Шість портативних артефактів у вашій власності"
              : "Six portable engineering artifacts you own outright"}
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {isUk
              ? "Для складних або ризикових систем ми робимо 1–2-тижневий Discovery Blueprint. Це не презентація зі слайдів, а інженерна база, за якою може працювати будь-який старший розробник."
              : "For higher-risk builds, we run a 1–2 week Discovery Blueprint. No vision slide decks — six concrete engineering documents any senior engineer can execute from."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BLUEPRINT_ARTIFACTS.map((art) => (
            <div
              key={art.code}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="mono-label text-[var(--accent)]">{art.code}</div>
              <h3 className="mt-2 text-sm font-semibold">{art.name[locale]}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                {art.description[locale]}
              </p>
              <p className="mt-3 border-t border-[var(--border)] pt-2.5 text-xs text-[var(--fg)]">
                {art.whyItMatters[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="poc" className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
        <div className="mono-label text-[var(--accent)]">03 / POC VALIDATION</div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">
          {isUk ? "4–6 тижнів. Реальна відповідь замість слайдів." : "4–6 weeks. A real answer instead of a slide deck."}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          {isUk
            ? "Коли головне питання — «чи справді модель витягне нашу точність і економіку на реальних даних?» — ми будуємо вертикальний зріз на 100–300 реальних прикладах, заміряємо автоматичні eval-метрики й передаємо робочий репозиторій."
            : "When the core question is whether AI actually hits your accuracy and unit-cost bar on real data, we build a vertical slice over 100–300 real samples, run automated offline evals, and hand over the working repo."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={to("/book-a-call?path=poc")}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
          >
            {isUk ? "Обговорити PoC на дзвінку" : "Scope a PoC on a call"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={to("/benchmarking")}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--accent)]"
          >
            {isUk ? "Порівняти моделі доставки →" : "Compare delivery models →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
