import { useCallback, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/common/Footer';
import { Navbar } from '@/components/common/Navbar';
import { ResumeModal } from '@/components/common/ResumeModal';
import { CustomCursor } from '@/components/effects/CustomCursor';
import { ParticleBackground } from '@/components/effects/ParticleBackground';
import { ScrollProgress } from '@/components/effects/ScrollProgress';
import { SeoHead } from '@/components/seo/SeoHead';
import { personalProfile } from '@/data/personal';
import { trackEvent } from '@/lib/analytics';

export interface LayoutOutletContext {
  onResumeClick: () => void;
}

export function Layout() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleResumeClick = useCallback(async () => {
    if (personalProfile.resumeUrl) {
      try {
        const response = await fetch(personalProfile.resumeUrl, {
          method: 'HEAD',
        });
        const contentType = response.headers.get('content-type') ?? '';
        if (response.ok && contentType.includes('pdf')) {
          const link = document.createElement('a');
          link.href = personalProfile.resumeUrl;
          link.download = 'Sindhumathi_K_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          trackEvent('resume_download', { file: 'Sindhumathi_K_Resume.pdf' });
          return;
        }
      } catch {
        // Fall through to honest modal notice if PDF is not yet placed.
      }
    }
    setResumeModalOpen(true);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <SeoHead />
      <ScrollProgress />
      <CustomCursor />

      {/* Ambient grid, particle network, and restrained atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="bg-grid-pattern mask-radial-fade absolute inset-0 opacity-85" />
        <div
          className="absolute -top-44 left-1/2 h-[560px] w-[940px] -translate-x-1/2 rounded-full blur-[150px]"
          style={{ backgroundColor: 'var(--color-atmosphere-1)' }}
        />
        <div
          className="absolute top-[38%] -right-44 h-[460px] w-[580px] rounded-full blur-[150px]"
          style={{ backgroundColor: 'var(--color-atmosphere-2)' }}
        />
      </div>

      <ParticleBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onResumeClick={handleResumeClick} />
        <main className="flex-1">
          <Outlet context={{ onResumeClick: handleResumeClick } satisfies LayoutOutletContext} />
        </main>
        <Footer onResumeClick={handleResumeClick} />
      </div>

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
