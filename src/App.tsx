import { Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./Layout";
import NetflixTitle from "./NetflixTitle";
import Browse from "./browse/Browse";
import ProfilePage from "./profilePage/ProfilePage";
import ScrollToTop from "./components/ScrollToTop";
import RouteFallback from "./components/RouteFallback";

const Experience = lazy(() => import("./pages/Experience"));
const Achievements = lazy(() => import("./pages/Achievements"));
const OtaDistribution = lazy(() => import("./pages/OtaDistribution"));
const PerformanceMarketing = lazy(() => import("./pages/PerformanceMarketing"));
const CrmAiAutomation = lazy(() => import("./pages/CrmAiAutomation"));
const Projects = lazy(() => import("./pages/Projects"));
const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail"));
const CreativeWork = lazy(() => import("./pages/CreativeWork"));
const Skills = lazy(() => import("./pages/Skills"));
const Certifications = lazy(() => import("./pages/Certifications"));
const Education = lazy(() => import("./pages/Education"));
const AskAnika = lazy(() => import("./pages/AskAnika"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Wraps a lazy page in the shared Layout with a route-level suspense boundary. */
function Page({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <Layout>
      <Suspense fallback={<RouteFallback />}>
        <div className="route-fade" key={pathname}>
          {children}
        </div>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<NetflixTitle />} />
        <Route path="/browse" element={<Browse />} />

        <Route
          path="/profile"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />
        <Route
          path="/profile/:personaId"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />

        <Route path="/experience" element={<Page><Experience /></Page>} />
        <Route path="/achievements" element={<Page><Achievements /></Page>} />
        <Route path="/ota-distribution" element={<Page><OtaDistribution /></Page>} />
        <Route
          path="/performance-marketing"
          element={<Page><PerformanceMarketing /></Page>}
        />
        <Route path="/crm-ai-automation" element={<Page><CrmAiAutomation /></Page>} />
        <Route path="/projects" element={<Page><Projects /></Page>} />
        <Route path="/projects/:caseStudyId" element={<Page><CaseStudyDetail /></Page>} />
        <Route path="/creative-work" element={<Page><CreativeWork /></Page>} />
        <Route path="/skills" element={<Page><Skills /></Page>} />
        <Route path="/certifications" element={<Page><Certifications /></Page>} />
        <Route path="/education" element={<Page><Education /></Page>} />
        <Route path="/ask-anika" element={<Page><AskAnika /></Page>} />
        <Route path="/contact" element={<Page><Contact /></Page>} />

        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </>
  );
}
