import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { SITE } from "../config/site";
import { UI } from "../data/ui";
import { useLocale } from "../i18n/helpers";
import { usePageSeo } from "../lib/seo";
import { ThemeToggle } from "./ThemeToggle";

type MenuKey = "journey" | "cases" | "specialisations" | null;

export function Layout({ children }: { children: ReactNode }) {
  const { locale, basePath, to, switchToOther } = useLocale();
  const location = useLocation();
  const t = UI[locale];

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  usePageSeo(basePath, locale);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (!location.hash) {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const authorName = locale === "uk" ? SITE.author.nameUk : SITE.author.nameEn;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--fg)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--accent-fg)]"
      >
        {t.skipToContent}
      </a>

      <header
        className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to={to("/")} className="flex items-center gap-3">
            <img
              src={SITE.author.avatar}
              alt={authorName}
              width={34}
              height={34}
              className="h-8.5 w-8.5 rounded-full border border-[var(--border)] object-cover"
            />
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight">{SITE.brand}</div>
              <div className="font-mono text-[10px] text-[var(--muted)]">{t.brandTagline}</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {(["journey", "cases", "specialisations"] as const).map((key) => {
              const label =
                key === "journey"
                  ? t.nav.journey
                  : key === "cases"
                    ? t.nav.cases
                    : t.nav.specialisations;
              const isOpen = openMenu === key;
              return (
                <button
                  key={key}
                  type="button"
                  onMouseEnter={() => setOpenMenu(key)}
                  onClick={() => setOpenMenu(isOpen ? null : key)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                    isOpen
                      ? "bg-[var(--surface-2)] text-[var(--fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              );
            })}
            <Link
              to={to("/resources")}
              className="rounded-md px-3 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {t.nav.resources}
            </Link>
            <Link
              to={to("/contact")}
              className="rounded-md px-3 py-2 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {t.nav.contact}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to={switchToOther}
              className="inline-flex h-9 items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[11px] font-semibold text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
              aria-label={locale === "uk" ? "Switch to English" : "Перемкнути на українську"}
            >
              <span className={locale === "en" ? "text-[var(--fg)]" : "opacity-50"}>EN</span>
              <span className="mx-1 opacity-40">/</span>
              <span className={locale === "uk" ? "text-[var(--fg)]" : "opacity-50"}>UA</span>
            </Link>

            <ThemeToggle label={t.nav.switchTheme} />

            <Link
              to={to("/book-a-call")}
              className="hidden h-9 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 text-xs font-semibold text-[var(--accent-fg)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {t.nav.bookCall}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {openMenu && (
          <div className="hidden border-t border-[var(--border)] bg-[var(--surface)] shadow-xl lg:block">
            <div className="mx-auto grid max-w-6xl grid-cols-12 gap-8 px-6 py-7">
              {openMenu === "journey" && (
                <>
                  <div className="col-span-4 space-y-4">
                    <div className="mono-label text-[var(--muted)]">{t.nav.journey}</div>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{t.nav.megaJourneyDesc}</p>
                    <Link
                      to={to("/book-a-call")}
                      className="block rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {t.nav.bookCall} →
                      </div>
                      <div className="mt-1 text-xs text-[var(--muted)]">{t.nav.links.bookCallSub}</div>
                    </Link>
                  </div>
                  <div className="col-span-4 space-y-2.5">
                    <div className="mono-label text-[var(--muted)]">{t.nav.howIDeliver}</div>
                    <ul className="space-y-1.5 text-sm">
                      <li>
                        <Link to={to("/methodology#checkpoints")} className="hover:text-[var(--accent)]">
                          {t.nav.links.checkpoints}
                        </Link>
                      </li>
                      <li>
                        <Link to={to("/methodology#paths")} className="hover:text-[var(--accent)]">
                          {t.nav.links.paths}
                        </Link>
                      </li>
                      <li>
                        <Link to={to("/methodology#artifacts")} className="hover:text-[var(--accent)]">
                          {t.nav.links.artifacts}
                        </Link>
                      </li>
                      <li>
                        <Link to={to("/methodology#poc")} className="hover:text-[var(--accent)]">
                          {t.nav.links.poc}
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-span-4 space-y-2.5">
                    <div className="mono-label text-[var(--muted)]">{t.nav.decide}</div>
                    <ul className="space-y-1.5 text-sm">
                      <li>
                        <Link to={to("/benchmarking")} className="hover:text-[var(--accent)]">
                          {t.nav.links.benchmarking}
                        </Link>
                      </li>
                      <li>
                        <Link to={to("/articles/solo-architect-vs-agency-delivery")} className="hover:text-[var(--accent)]">
                          {locale === "uk"
                            ? "Соло-архітектор vs агентська команда"
                            : "Solo architect vs 5-person agency squad"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </>
              )}

              {openMenu === "cases" && (
                <>
                  <div className="col-span-4 space-y-4">
                    <div className="mono-label text-[var(--muted)]">{t.nav.cases}</div>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{t.nav.megaCasesDesc}</p>
                    <Link
                      to={to("/expert-quiz")}
                      className="block rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {t.nav.links.quizCta} →
                      </div>
                      <div className="mt-1 text-xs text-[var(--muted)]">{t.nav.links.quizCtaSub}</div>
                    </Link>
                  </div>
                  <div className="col-span-8 space-y-2.5">
                    <div className="mono-label text-[var(--muted)]">{t.nav.byProblem}</div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <Link
                        to={to("/case-studies?problem=prototype")}
                        className="rounded-md border border-[var(--border)] p-3 hover:border-[var(--accent)]"
                      >
                        <div className="font-medium">{t.nav.links.probPrototype}</div>
                      </Link>
                      <Link
                        to={to("/case-studies?problem=data")}
                        className="rounded-md border border-[var(--border)] p-3 hover:border-[var(--accent)]"
                      >
                        <div className="font-medium">{t.nav.links.probData}</div>
                      </Link>
                      <Link
                        to={to("/case-studies?problem=handoff")}
                        className="rounded-md border border-[var(--border)] p-3 hover:border-[var(--accent)]"
                      >
                        <div className="font-medium">{t.nav.links.probHandoff}</div>
                      </Link>
                      <Link
                        to={to("/case-studies?problem=feasibility")}
                        className="rounded-md border border-[var(--border)] p-3 hover:border-[var(--accent)]"
                      >
                        <div className="font-medium">{t.nav.links.probFeasibility}</div>
                      </Link>
                    </div>
                    <div className="pt-1">
                      <Link to={to("/case-studies")} className="font-mono text-xs text-[var(--accent)] hover:underline">
                        {t.nav.links.allCases} →
                      </Link>
                    </div>
                  </div>
                </>
              )}

              {openMenu === "specialisations" && (
                <>
                  <div className="col-span-4 space-y-4">
                    <div className="mono-label text-[var(--muted)]">{t.nav.specialisations}</div>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{t.nav.megaSpecsDesc}</p>
                    <Link
                      to={to("/architect-feedback")}
                      className="block rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {t.nav.links.feedbackCta} →
                      </div>
                      <div className="mt-1 text-xs text-[var(--muted)]">{t.nav.links.feedbackCtaSub}</div>
                    </Link>
                  </div>
                  <div className="col-span-3 space-y-2">
                    <div className="mono-label text-[var(--muted)]">{t.nav.technologies}</div>
                    <ul className="space-y-1.5 text-sm">
                      <li><Link to={to("/specialisations?tab=llms")} className="hover:text-[var(--accent)]">LLMs &amp; Extraction</Link></li>
                      <li><Link to={to("/specialisations?tab=rag")} className="hover:text-[var(--accent)]">RAG &amp; Knowledge</Link></li>
                      <li><Link to={to("/specialisations?tab=agents")} className="hover:text-[var(--accent)]">AI Agents</Link></li>
                      <li><Link to={to("/specialisations?tab=personalisation")} className="hover:text-[var(--accent)]">Search &amp; Personalisation</Link></li>
                      <li><Link to={to("/specialisations?tab=vision")} className="hover:text-[var(--accent)]">Document &amp; Vision AI</Link></li>
                    </ul>
                  </div>
                  <div className="col-span-3 space-y-2">
                    <div className="mono-label text-[var(--muted)]">{t.nav.industries}</div>
                    <ul className="space-y-1.5 text-sm">
                      <li><Link to={to("/specialisations?tab=ecommerce")} className="hover:text-[var(--accent)]">E-Commerce</Link></li>
                      <li><Link to={to("/specialisations?tab=operations")} className="hover:text-[var(--accent)]">B2B Operations</Link></li>
                      <li><Link to={to("/specialisations?tab=saas-products")} className="hover:text-[var(--accent)]">SaaS &amp; AI Products</Link></li>
                      <li><Link to={to("/specialisations?tab=private-ai")} className="hover:text-[var(--accent)]">Private / VPC AI</Link></li>
                    </ul>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <div className="mono-label text-[var(--muted)]">{t.nav.foundations}</div>
                    <ul className="space-y-1.5 text-sm">
                      <li>
                        <Link to={to("/data-foundation")} className="font-medium text-[var(--accent)] hover:underline">
                          {t.nav.links.dataFoundation}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-5 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <Link to={to("/methodology")} className="py-1">{t.nav.journey}</Link>
              <Link to={to("/benchmarking")} className="py-1">{t.nav.links.benchmarking}</Link>
              <Link to={to("/case-studies")} className="py-1">{t.nav.cases}</Link>
              <Link to={to("/specialisations")} className="py-1">{t.nav.specialisations}</Link>
              <Link to={to("/data-foundation")} className="py-1">{t.nav.links.dataFoundation}</Link>
              <Link to={to("/resources")} className="py-1">{t.nav.resources}</Link>
              <Link to={to("/expert-quiz")} className="py-1 text-[var(--accent)]">{t.nav.links.quizCta}</Link>
              <Link to={to("/architect-feedback")} className="py-1">{t.nav.links.feedbackCta}</Link>
              <Link to={to("/contact")} className="py-1">{t.nav.contact}</Link>
              <Link
                to={to("/book-a-call")}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)]"
              >
                {t.nav.bookCall}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src={SITE.author.avatar}
                alt={authorName}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full border border-[var(--border)] object-cover"
              />
              <div>
                <div className="text-sm font-bold">{authorName}</div>
                <div className="font-mono text-[10px] text-[var(--muted)]">{SITE.brandUpper}</div>
              </div>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--muted)]">{t.footer.summary}</p>
            <p className="font-mono text-[11px] text-[var(--fg)]">{t.footer.onePartner}</p>
          </div>

          <div className="space-y-2.5 md:col-span-2">
            <div className="mono-label text-[var(--muted)]">{t.footer.navigate}</div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li><Link to={to("/")} className="hover:text-[var(--fg)]">{locale === "uk" ? "Головна" : "Home"}</Link></li>
              <li><Link to={to("/methodology")} className="hover:text-[var(--fg)]">{t.nav.journey}</Link></li>
              <li><Link to={to("/case-studies")} className="hover:text-[var(--fg)]">{t.nav.cases}</Link></li>
              <li><Link to={to("/specialisations")} className="hover:text-[var(--fg)]">{t.nav.specialisations}</Link></li>
              <li><Link to={to("/benchmarking")} className="hover:text-[var(--fg)]">Benchmarking</Link></li>
              <li><Link to={to("/resources")} className="hover:text-[var(--fg)]">{t.nav.resources}</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5 md:col-span-3">
            <div className="mono-label text-[var(--muted)]">{t.footer.startHere}</div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li><Link to={to("/book-a-call")} className="font-medium text-[var(--accent)] hover:underline">{t.nav.bookCall}</Link></li>
              <li><Link to={to("/architect-feedback")} className="hover:text-[var(--fg)]">{t.nav.links.feedbackCta}</Link></li>
              <li><Link to={to("/expert-quiz")} className="hover:text-[var(--fg)]">{t.nav.links.quizCta}</Link></li>
              <li><Link to={to("/data-foundation")} className="hover:text-[var(--fg)]">{t.nav.links.dataFoundation}</Link></li>
              <li><Link to={to("/contact")} className="hover:text-[var(--fg)]">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5 md:col-span-2">
            <div className="mono-label text-[var(--muted)]">{t.footer.direct}</div>
            <ul className="space-y-1.5 text-xs text-[var(--muted)]">
              <li>
                <a
                  href={SITE.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--fg)]"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li><Link to={to("/privacy")} className="hover:text-[var(--fg)]">{t.footer.privacy}</Link></li>
              <li><Link to={to("/security")} className="hover:text-[var(--fg)]">{t.footer.security}</Link></li>
              <li><a href="/llms.txt" className="font-mono text-[11px] hover:text-[var(--fg)]">llms.txt</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 font-mono text-[11px] text-[var(--muted)] sm:px-6">
            <span>© {new Date().getFullYear()} {authorName} ({SITE.brand}). {t.footer.rights}</span>
            <span>{SITE.author.timezone}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
