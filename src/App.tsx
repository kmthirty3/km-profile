import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import type { DriveVideoItem, ProjectItem } from './data/portfolioData';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<DriveVideoItem | null>(null);

  return (
    <main className="bg-[#0C0C0C] min-h-screen" style={{ overflowX: 'clip' }}>
      <HeroSection onOpenContact={() => setContactOpen(true)} />
      <MarqueeSection
        onSelectVideo={(video) => {
          setSelectedProject(null);
          setSelectedVideo(video);
        }}
      />
      <AboutSection onOpenContact={() => setContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection
        onSelectProject={(project, initialVideo) => {
          setSelectedProject(project);
          setSelectedVideo(initialVideo ?? null);
        }}
      />
      <FooterSection />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <ProjectModal
        project={selectedProject}
        initialVideo={selectedVideo}
        onClose={() => {
          setSelectedProject(null);
          setSelectedVideo(null);
        }}
        onOpenContact={() => setContactOpen(true)}
      />
    </main>
  );
}
