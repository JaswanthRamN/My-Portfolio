import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import PolicyExplorer from '@/components/PolicyExplorer';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import HowIWork from '@/components/HowIWork';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <HowIWork />
      <PolicyExplorer />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
