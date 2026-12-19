import { useOutletContext } from 'react-router-dom';
import type { LayoutOutletContext } from '@/components/layout/Layout';
import { About } from '@/sections/About';
import { ContactSection } from '@/sections/ContactSection';
import { Experience } from '@/sections/Experience';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { ResumeSection } from '@/sections/ResumeSection';
import { Skills } from '@/sections/Skills';

export function Home() {
  const { onResumeClick } = useOutletContext<LayoutOutletContext>();

  return (
    <>
      <Hero onResumeClick={onResumeClick} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <ResumeSection onResumeClick={onResumeClick} />
      <ContactSection />
    </>
  );
}
