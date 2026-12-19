import { type ReactNode, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
  FileSearch,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, GlassCard } from '@/components/ui';
import { projects, type ProjectItem } from '@/data/projects';
import { ROUTES } from '@/lib/constants';

export interface CaseStudyLayoutProps {
  project: ProjectItem;
  labContent: ReactNode;
}

export function CaseStudyLayout({ project, labContent }: CaseStudyLayoutProps) {
  const shouldReduceMotion = useReducedMotion();
  const related = projects.filter((item) => item.id !== project.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl space-y-14 px-5 sm:px-6 lg:px-8">
        {/* Back link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to={ROUTES.projects}>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to Projects
            </Button>
          </Link>
          <Badge tone="neutral">Case Study {project.number}</Badge>
        </div>

        {/* 1. Project Hero */}
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="secondary">PROJECT {project.number}</Badge>
            <Badge tone="primary">{project.domainLabel}</Badge>
          </div>
          <h1 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {project.overview}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.technologies.map((tech) => (
              <Badge key={tech} tone="neutral">
                {tech}
              </Badge>
            ))}
          </div>
        </motion.header>

        {/* 2 & 3. Problem Statement + Analytical Objectives */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard sheen glow="primary" className="space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--color-primary)]">
              <FileSearch className="h-4 w-4" />
              <span className="font-mono text-xs tracking-[0.08em] uppercase">
                Problem Statement
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {project.problemStatement}
            </p>
          </GlassCard>

          <GlassCard sheen glow="secondary" className="space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--color-secondary)]">
              <Target className="h-4 w-4" />
              <span className="font-mono text-xs tracking-[0.08em] uppercase">
                Analytical Objectives
              </span>
            </div>
            <ul className="space-y-2">
              {project.objectives.map((obj) => (
                <li
                  key={obj}
                  className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* 4. Dataset Information */}
        <GlassCard className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-[var(--color-secondary)]">
              <Database className="h-4 w-4" />
              <span className="font-mono text-xs tracking-[0.08em] uppercase">
                Dataset Information
              </span>
            </div>
            <Badge tone="neutral">{project.datasetInfo.status}</Badge>
          </div>
          <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {project.datasetInfo.description}
          </p>
          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
            {project.datasetInfo.demoNote}
          </p>
        </GlassCard>

        {/* 5. Methodology & Analysis Process */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs tracking-[0.1em] text-[var(--color-primary)] uppercase">
              Methodology & Process
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
              Step-by-Step Data Analysis Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.analysisProcess.map((stage) => (
              <GlassCard key={stage.step} className="space-y-2.5 p-5">
                <span className="font-mono text-xs font-semibold text-[var(--color-secondary)]">
                  STEP {stage.step}
                </span>
                <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
                  {stage.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                  {stage.detail}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* 6. Interactive Analytics Lab */}
        <section className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.1em] text-[var(--color-secondary)] uppercase">
                Interactive Demonstration Lab
              </p>
              <h2 className="font-display text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                Visualizations & Exploration
              </h2>
            </div>
            <Link to={`${ROUTES.analyticsLab}?dataset=${project.labDemoKey}`}>
              <Button
                variant="secondary"
                size="sm"
                rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              >
                Open in Full Analytics Lab
              </Button>
            </Link>
          </div>

          {labContent}
        </section>

        {/* 7. Key Findings, Limitations & Conclusion */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">
              Key Findings Status
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {project.findingsNote}
            </p>
            <div className="border-t border-[var(--color-border)] pt-4">
              <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
                Conclusion
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {project.conclusion}
              </p>
            </div>
          </GlassCard>

          <GlassCard className="space-y-3">
            <div className="flex items-center gap-2 text-[var(--color-primary)]">
              <AlertCircle className="h-4 w-4" />
              <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">
                Limitations & Caveats
              </h2>
            </div>
            <ul className="space-y-2.5">
              {project.limitations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>

        {/* 8. Related Projects */}
        <section className="space-y-5 border-t border-[var(--color-border)] pt-10">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-text)]">
            Related Case Studies
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <Link key={item.id} to={item.route} className="group block">
                <GlassCard
                  interactive
                  sheen
                  className="flex h-full items-center justify-between gap-4 p-5"
                >
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] text-[var(--color-secondary)]">
                      PROJECT {item.number}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
                      {item.shortTitle}
                    </h3>
                    <p className="text-xs text-[var(--color-muted)]">
                      {item.domainLabel}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-secondary)]" />
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
