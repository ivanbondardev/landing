import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Database, Layers, Search, Workflow } from "lucide-react";
import { SITE } from "../config/site";
import { UI } from "../data/ui";
import { CASES } from "../data/cases";
import { SPECIALISATIONS } from "../data/specialisations";
import { ARTICLES } from "../data/articles";
import { useLocale } from "../i18n/helpers";
import { PipelineExplorer } from "../components/PipelineExplorer";

const TECH_ICONS = {
  llms: Cpu,
  rag: Database,
  agents: Workflow,
  personalisation: Search,
  vision: Layers,
} as const;

export default function HomePage() {
  const { locale, to } = useLocale();
  const t = UI[locale];
  const techTabs = SPECIALISATIONS.filter((s) => s.group === "technology");
  const featuredCases = CASES.slice(0, 3);
  const featuredArticles = ARTICLES.slice(0, 3);
  const authorName = locale === "uk" ? SITE.author.nameUk : SITE.author.nameEn;

  return (
    <div className="divide-y divide-[var(--border)]">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20">
        <div className="max-w-3xl">
          <div className="mono-label inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--pass)]" />
            {t.home.eyebrow}
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.08]">
            {t.home.h1Line1}{" "}
            <span className="text-[var(--accent)]">{t.home.h1Line2}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {t.home.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={to("/book-a-call")}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              {t.home.primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to={to("/architect-feedback")}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
            >
              {t.home.secondaryCta}
            </Link>
          </div>

          <div className="mt-5">
            <Link
              to={to("/expert-quiz")}
              className="font-mono text-xs text-[var(--muted)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
            >
              {t.home.quizLink}
            </Link>
          </div>
        </div>

        {/* Proof Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {t.home.proofStrip.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div className="font-mono text-2xl font-bold text-[var(--fg)]">{item.value}</div>
              <div className="mt-1 text-xs leading-snug text-[var(--muted)]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Five Core Technologies */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <div className="mono-label text-[var(--accent)]">01 / CAPABILITIES</div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{t.home.techTitle}</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{t.home.techSub}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techTabs.map((item) => {
            const Icon = TECH_ICONS[item.id as keyof typeof TECH_ICONS] || Cpu;
            return (
              <Link
                key={item.id}
                to={to(`/specialisations?tab=${item.id}`)}
                className="group flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold group-hover:text-[var(--accent)]">
                    {item.label[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {item.headline[locale]}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)]">
                  {locale === "uk" ? "Детальніше про архітектуру" : "See architecture pattern"}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}

          <Link
            to={to("/data-foundation")}
            className="group flex flex-col justify-between rounded-md border border-dashed border-[var(--accent)]/50 bg-[var(--accent-soft)]/50 p-5 transition-colors hover:border-[var(--accent)]"
          >
            <div>
              <span className="mono-label text-[var(--accent)]">
                {locale === "uk" ? "ПЕРЕДУМОВА" : "PRECONDITION"}
              </span>
              <h3 className="mt-3 text-base font-semibold">
                {locale === "uk" ? "Фундамент даних" : "Data Foundation"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                {locale === "uk"
                  ? "Більшість AI-збоїв трапляється до моделі. Схеми, контракти, ACL та eval-набори."
                  : "Most AI failures happen upstream of the model. Contracts, identity, ACLs, and golden eval sets."}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)]">
              {locale === "uk" ? "Перейти до фундаменту" : "Inspect data foundation"}
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>
      </section>

      {/* Why Solo AI Architect */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <div className="mono-label text-[var(--accent)]">02 / DELIVERY MODEL</div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{t.home.soloTitle}</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{t.home.soloLead}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {t.home.soloPillars.map((p) => (
            <div
              key={p.code}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="mono-label text-[var(--accent)]">{p.code}</div>
              <h3 className="mt-2.5 text-base font-semibold">{p.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <Link
            to={to("/benchmarking")}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            {t.nav.links.benchmarking} →
          </Link>
        </div>
      </section>

      {/* Interactive Journey Explorer */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mono-label text-[var(--accent)]">03 / METHODOLOGY</div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.home.journeyTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{t.home.journeySub}</p>
          </div>
          <Link
            to={to("/methodology")}
            className="font-mono text-xs text-[var(--accent)] hover:underline"
          >
            {t.home.seeMethodology}
          </Link>
        </div>

        <PipelineExplorer compact />
      </section>

      {/* Featured Cases */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mono-label text-[var(--accent)]">04 / CASES &amp; ARCHITECTURES</div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {t.home.casesTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{t.home.casesSub}</p>
          </div>
          <Link
            to={to("/case-studies")}
            className="font-mono text-xs text-[var(--accent)] hover:underline"
          >
            {t.home.allCasesLink}
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredCases.map((c) => (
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
                <h3 className="mt-3 text-sm font-semibold leading-snug group-hover:text-[var(--accent)]">
                  {c.headline[locale]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {c.context[locale]}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--muted)]">
                <span>{c.industry[locale]}</span>
                <span>{c.timeline[locale]}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About Ivan Bondar */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <img
              src={SITE.author.avatar}
              alt={authorName}
              width={260}
              height={260}
              className="h-56 w-56 rounded-lg border border-[var(--border)] object-cover"
            />
            <div className="mt-4">
              <div className="text-base font-bold">{authorName}</div>
              <div className="font-mono text-xs text-[var(--muted)]">
                {locale === "uk" ? SITE.author.roleUk : SITE.author.roleEn}
              </div>
              <a
                href={SITE.author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="space-y-5 md:col-span-8">
            <div className="mono-label text-[var(--accent)]">05 / {t.home.aboutEyebrow}</div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.home.aboutTitle}</h2>
            <p className="text-sm leading-relaxed text-[var(--fg)] sm:text-base">{t.home.aboutP1}</p>
            <p className="text-sm leading-relaxed text-[var(--muted)]">{t.home.aboutP2}</p>

            <div className="grid gap-4 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
              {t.home.principles.map((p) => (
                <div key={p.title} className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--pass)]" />
                    {p.title}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Writing */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mono-label text-[var(--accent)]">06 / FIELD NOTES</div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              {locale === "uk" ? "Інженерні статті" : "Engineering writing"}
            </h2>
          </div>
          <Link to={to("/resources")} className="font-mono text-xs text-[var(--accent)] hover:underline">
            {locale === "uk" ? "Усі матеріали →" : "All articles & quiz →"}
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredArticles.map((a) => (
            <Link
              key={a.slug}
              to={to(`/articles/${a.slug}`)}
              className="group flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                <div className="font-mono text-[11px] text-[var(--muted)]">
                  {a.category[locale]} · {a.readMinutes} {t.common.minRead}
                </div>
                <h3 className="mt-2.5 text-sm font-semibold leading-snug group-hover:text-[var(--accent)]">
                  {a.title[locale]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {a.excerpt[locale]}
                </p>
              </div>
              <div className="mt-4 font-mono text-[11px] text-[var(--accent)]">
                {t.common.readMore} →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-lg border border-[var(--accent)]/40 bg-[var(--surface)] p-8 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.home.ctaTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t.home.ctaDesc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={to("/book-a-call")}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
              >
                {t.home.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to={to("/architect-feedback")}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent)]"
              >
                {t.home.secondaryCta}
              </Link>
              <Link
                to={to("/expert-quiz")}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent)]"
              >
                {t.nav.links.quizCta}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
