import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./styles/index.css";

import { lazy, StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes, type RouteComponents } from "./AppRoutes";
import HomePage from "./pages/HomePage";

const clientComponents: RouteComponents = {
  HomePage,
  MethodologyPage: lazy(() => import("./pages/MethodologyPage")),
  BenchmarkingPage: lazy(() => import("./pages/BenchmarkingPage")),
  SpecialisationsPage: lazy(() => import("./pages/SpecialisationsPage")),
  DataFoundationPage: lazy(() => import("./pages/DataFoundationPage")),
  CaseStudiesPage: lazy(() => import("./pages/CaseStudiesPage")),
  CaseDetailPage: lazy(() => import("./pages/CaseDetailPage")),
  ResourcesPage: lazy(() => import("./pages/ResourcesPage")),
  ArticleDetailPage: lazy(() => import("./pages/ArticleDetailPage")),
  ExpertQuizPage: lazy(() => import("./pages/ExpertQuizPage")),
  BookCallPage: lazy(() => import("./pages/BookCallPage")),
  ArchitectFeedbackPage: lazy(() => import("./pages/ArchitectFeedbackPage")),
  ContactPage: lazy(() => import("./pages/ContactPage")),
  PrivacyPage: lazy(() =>
    import("./pages/LegalPages").then((m) => ({ default: m.PrivacyPage }))
  ),
  SecurityPage: lazy(() =>
    import("./pages/LegalPages").then((m) => ({ default: m.SecurityPage }))
  ),
  NotFoundPage: lazy(() =>
    import("./pages/LegalPages").then((m) => ({ default: m.NotFoundPage }))
  ),
};

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes components={clientComponents} />
    </BrowserRouter>
  </StrictMode>
);

if (container.hasChildNodes() && !container.innerHTML.includes("<!--app-html-->")) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
