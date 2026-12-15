import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import Index from "./pages/Index";

const loadAbout = () => import("./pages/About");
const loadNotFound = () => import("./pages/NotFound");
const loadServiceShowcase = () => import("./pages/ServiceShowcase");
const loadProjectDetail = () => import("./pages/ProjectDetail");

const About = lazy(loadAbout);
const NotFound = lazy(loadNotFound);
const ServiceShowcase = lazy(loadServiceShowcase);
const ProjectDetail = lazy(loadProjectDetail);

const prefetchRoute = (path: string) => {
  if (path === "/about") {
    void loadAbout().catch((error: unknown) => console.error("Failed to prefetch About page:", error));
  } else if (
    ["/digital-marketing", "/advocacy-community", "/tech-projects"].includes(path) ||
    path.startsWith("/services/")
  ) {
    void loadServiceShowcase().catch((error: unknown) => console.error("Failed to prefetch service page:", error));
  } else if (path.startsWith("/projects/") || (path !== "/" && path.split("/").filter(Boolean).length === 1)) {
    void loadProjectDetail().catch((error: unknown) => console.error("Failed to prefetch project page:", error));
  }
};

const LegacyProjectRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/${slug}` : "/projects"} replace />;
};

const AppRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleRouteIntent = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.origin !== window.location.origin) return;

      prefetchRoute(anchor.pathname);
    };

    document.addEventListener("pointerover", handleRouteIntent);
    document.addEventListener("focusin", handleRouteIntent);
    return () => {
      document.removeEventListener("pointerover", handleRouteIntent);
      document.removeEventListener("focusin", handleRouteIntent);
    };
  }, []);

  return (
    <Suspense fallback={null}>
      <main id="main-content" role="main">
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Navigate to="/digital-marketing" replace />} />
          <Route path="/services/:slug" element={<ServiceShowcase />} />
          <Route path="/digital-marketing" element={<ServiceShowcase forcedSlug="digital-marketing" />} />
          <Route path="/advocacy-community" element={<ServiceShowcase forcedSlug="advocacy-community" />} />
          <Route path="/tech-projects" element={<ServiceShowcase forcedSlug="tech-projects" />} />
          <Route path="/affiliations/*" element={<Navigate to="/advocacy-community" replace />} />
          <Route path="/hackathon/*" element={<Navigate to="/tech-projects" replace />} />
          <Route path="/projects" element={<Navigate to="/" replace />} />
          <Route path="/projects/:slug" element={<LegacyProjectRedirect />} />
          <Route path="/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Suspense>
  );
};

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
