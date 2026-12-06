import AboutSection from "../components/sections/AboutSection";
import AchievementsSection from "../components/sections/AchievementsSection";
import ContactSection from "../components/sections/ContactSection";
import HeroSection from "../components/sections/HeroSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import SkillsSection from "../components/sections/SkillsSection";
import TimelineSection from "../components/sections/TimelineSection";

export default function HomePage({ onSocialClick, onProjectLinkClick }) {
  return (
    <main className="relative z-10">
      <HeroSection onSocialClick={onSocialClick} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection onProjectLinkClick={onProjectLinkClick} />
      <TimelineSection />
      <AchievementsSection onSocialClick={onSocialClick} />
      <ContactSection onSocialClick={onSocialClick} />
    </main>
  );
}
