import { Suspense, type ComponentType } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";

export interface RouteComponents {
  HomePage: ComponentType;
  MethodologyPage: ComponentType;
  BenchmarkingPage: ComponentType;
  SpecialisationsPage: ComponentType;
  DataFoundationPage: ComponentType;
  CaseStudiesPage: ComponentType;
  CaseDetailPage: ComponentType;
  ResourcesPage: ComponentType;
  ArticleDetailPage: ComponentType;
  ExpertQuizPage: ComponentType;
  BookCallPage: ComponentType;
  ArchitectFeedbackPage: ComponentType;
  ContactPage: ComponentType;
  PrivacyPage: ComponentType;
  SecurityPage: ComponentType;
  NotFoundPage: ComponentType;
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 font-mono text-xs text-[var(--muted)] sm:px-6">
      Loading...
    </div>
  );
}

function buildRoutes(prefix: string, C: RouteComponents) {
  const p = (sub: string) => (prefix ? `${prefix}${sub === "/" ? "" : sub}` : sub);
  return [
    <Route key={`${prefix}-home`} path={p("/")} element={<C.HomePage />} />,
    <Route key={`${prefix}-meth`} path={p("/methodology")} element={<C.MethodologyPage />} />,
    <Route key={`${prefix}-bench`} path={p("/benchmarking")} element={<C.BenchmarkingPage />} />,
    <Route key={`${prefix}-spec`} path={p("/specialisations")} element={<C.SpecialisationsPage />} />,
    <Route key={`${prefix}-data`} path={p("/data-foundation")} element={<C.DataFoundationPage />} />,
    <Route key={`${prefix}-cases`} path={p("/case-studies")} element={<C.CaseStudiesPage />} />,
    <Route key={`${prefix}-case`} path={p("/case-studies/:slug")} element={<C.CaseDetailPage />} />,
    <Route key={`${prefix}-res`} path={p("/resources")} element={<C.ResourcesPage />} />,
    <Route key={`${prefix}-art`} path={p("/articles/:slug")} element={<C.ArticleDetailPage />} />,
    <Route key={`${prefix}-quiz`} path={p("/expert-quiz")} element={<C.ExpertQuizPage />} />,
    <Route key={`${prefix}-call`} path={p("/book-a-call")} element={<C.BookCallPage />} />,
    <Route key={`${prefix}-fb`} path={p("/architect-feedback")} element={<C.ArchitectFeedbackPage />} />,
    <Route key={`${prefix}-contact`} path={p("/contact")} element={<C.ContactPage />} />,
    <Route key={`${prefix}-privacy`} path={p("/privacy")} element={<C.PrivacyPage />} />,
    <Route key={`${prefix}-sec`} path={p("/security")} element={<C.SecurityPage />} />,
  ];
}

export function AppRoutes({ components: C }: { components: RouteComponents }) {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          {buildRoutes("", C)}
          {buildRoutes("/ua", C)}
          <Route path="*" element={<C.NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
