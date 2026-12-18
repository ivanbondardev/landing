import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes, type RouteComponents } from "./AppRoutes";
import { renderHeadTags } from "./lib/seo";
import { detectLocale, stripLocalePrefix } from "./i18n/helpers";
import { getAllLocalizedRoutes } from "./routes";
import { SITE } from "./config/site";
import { CASES } from "./data/cases";
import { ARTICLES } from "./data/articles";

import HomePage from "./pages/HomePage";
import MethodologyPage from "./pages/MethodologyPage";
import BenchmarkingPage from "./pages/BenchmarkingPage";
import SpecialisationsPage from "./pages/SpecialisationsPage";
import DataFoundationPage from "./pages/DataFoundationPage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import CaseDetailPage from "./pages/CaseDetailPage";
import ResourcesPage from "./pages/ResourcesPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import ExpertQuizPage from "./pages/ExpertQuizPage";
import BookCallPage from "./pages/BookCallPage";
import ArchitectFeedbackPage from "./pages/ArchitectFeedbackPage";
import ContactPage from "./pages/ContactPage";
import { PrivacyPage, SecurityPage, NotFoundPage } from "./pages/LegalPages";

const ssrComponents: RouteComponents = {
  HomePage,
  MethodologyPage,
  BenchmarkingPage,
  SpecialisationsPage,
  DataFoundationPage,
  CaseStudiesPage,
  CaseDetailPage,
  ResourcesPage,
  ArticleDetailPage,
  ExpertQuizPage,
  BookCallPage,
  ArchitectFeedbackPage,
  ContactPage,
  PrivacyPage,
  SecurityPage,
  NotFoundPage,
};

export function renderRoute(urlPath: string): { html: string; head: string; lang: string } {
  const locale = detectLocale(urlPath);
  const basePath = stripLocalePrefix(urlPath);
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={urlPath}>
        <AppRoutes components={ssrComponents} />
      </StaticRouter>
    </StrictMode>
  );
  const head = renderHeadTags(basePath, locale);
  return { html, head, lang: locale === "uk" ? "uk" : "en" };
}

export { getAllLocalizedRoutes, SITE, CASES, ARTICLES };
