import { ArrowRight, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, GlassCard } from '@/components/ui';
import { ProjectGallery } from '@/features/projects/ProjectGallery';
import { ROUTES } from '@/lib/constants';

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="section-rule mb-16 sm:mb-20" />

        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-secondary)] uppercase">
              03 · Featured Projects Showcase
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              Selected <span className="text-gradient-accent">Works.</span>
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              Real-world analytical challenges explored through data,
              statistics, and predictive techniques.
            </p>
          </div>

          <Link to={ROUTES.projects}>
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Open Full Gallery
            </Button>
          </Link>
        </div>

        <ProjectGallery />

        {/* Analytics Laboratory Feature Callout */}
        <GlassCard
          sheen
          glow="secondary"
          className="mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-secondary)]/35 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]">
              <FlaskConical className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
                  Interactive Analytics Laboratory
                </h3>
                <Badge tone="secondary">8 Chart Types</Badge>
              </div>
              <p className="max-w-2xl text-sm text-[var(--color-muted)]">
                Upload your own CSV locally or explore synthetic demonstration
                datasets with descriptive statistics, Pearson correlation,
                non-destructive cleaning, and Z-Score outlier detection.
              </p>
            </div>
          </div>

          <Link to={ROUTES.analyticsLab} className="shrink-0">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Launch Analytics Lab
            </Button>
          </Link>
        </GlassCard>
      </div>
    </section>
  );
}
