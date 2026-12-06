import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import BackgroundEffects from "./components/ui/BackgroundEffects";
import CustomCursor from "./components/ui/CustomCursor";
import LinkNoticeModal from "./components/ui/LinkNoticeModal";
import LoadingScreen from "./components/ui/LoadingScreen";
import ScrollProgress from "./components/ui/ScrollProgress";
import { portfolioData } from "./data/portfolioData";
import HomePage from "./pages/HomePage";
import ResumePage from "./pages/ResumePage";

export default function App() {
  const [linkNotice, setLinkNotice] = useState(null);

  const handleSocialClick = (key, label) => {
    const url = portfolioData.socialLinks[key];
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    setLinkNotice({
      title: `${label} Profile Link`,
      description: `The ${label} URL wasn't included in the imported resume text. You can request Ghanshyam's ${label} handle directly via email or configure it in portfolioData.js.`,
    });
  };

  const handleProjectLinkClick = (project, type) => {
    const url = type === "live" ? project.links.live : project.links.github;
    const actionLabel = type === "live" ? "Live Demo" : "GitHub Repository";

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    setLinkNotice({
      title: `${project.title} — ${actionLabel}`,
      description: `A verified ${actionLabel.toLowerCase()} URL for ${project.title} has not been linked yet. Request a live walkthrough or repository access directly from Ghanshyam.`,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06070a] text-slate-100">
        <LoadingScreen />
        <CustomCursor />
        <BackgroundEffects />
        <ScrollProgress />
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onSocialClick={handleSocialClick}
                onProjectLinkClick={handleProjectLinkClick}
              />
            }
          />
          <Route path="/resume" element={<ResumePage />} />
          <Route
            path="*"
            element={
              <HomePage
                onSocialClick={handleSocialClick}
                onProjectLinkClick={handleProjectLinkClick}
              />
            }
          />
        </Routes>

        <Footer onSocialClick={handleSocialClick} />
        <LinkNoticeModal notice={linkNotice} onClose={() => setLinkNotice(null)} />
      </div>
    </MotionConfig>
  );
}
