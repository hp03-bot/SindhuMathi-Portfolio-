import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { ProjectGallery } from '@/features/projects/ProjectGallery';
import { ROUTES } from '@/lib/constants';

export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-6 lg:px-8">
        <div>
          <Link to={ROUTES.home}>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-secondary)] uppercase">
            Project Intelligence Gallery
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-5xl">
            Selected <span className="text-gradient-accent">Works.</span>
          </h1>
          <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            Filter projects by analytical domain, compare methodologies side by
            side, and open any case study to interact with its demonstration lab.
          </p>
        </div>

        <ProjectGallery defaultShowComparison />
      </div>
    </section>
  );
}
