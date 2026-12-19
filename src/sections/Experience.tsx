import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  ChevronDown,
  FolderGit2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, GlassCard } from '@/components/ui';
import { personalProfile } from '@/data/personal';
import { projects } from '@/data/projects';
import { cn } from '@/lib/utils';

type TimelineKind = 'internship' | 'education' | 'project';

interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  label: string;
  title: string;
  subtitle: string;
  period?: string;
  location?: string;
  badge?: string;
  summary: string;
  details: string[];
  tags?: string[];
  route?: string;
  externalUrl?: string;
}

const kindConfig: Record<
  TimelineKind,
  {
    icon: typeof Briefcase;
    dotBg: string;
    accentText: string;
    badgeTone: 'primary' | 'secondary' | 'neutral';
  }
> = {
  internship: {
    icon: Briefcase,
    dotBg: 'var(--color-lime)',
    accentText: 'var(--color-lime)',
    badgeTone: 'primary',
  },
  education: {
    icon: GraduationCap,
    dotBg: 'var(--color-secondary)',
    accentText: 'var(--color-secondary)',
    badgeTone: 'secondary',
  },
  project: {
    icon: FolderGit2,
    dotBg: 'var(--color-gold)',
    accentText: 'var(--color-gold)',
    badgeTone: 'neutral',
  },
};

export function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const entries: TimelineEntry[] = [
    ...personalProfile.experience.map((exp, idx) => ({
      id: `exp-${idx}`,
      kind: 'internship' as const,
      label: 'Internship',
      title: exp.role,
      subtitle: exp.organization,
      period: exp.period,
      location: exp.location,
      badge: exp.achievement ? 'A Grade' : undefined,
      summary: exp.summary,
      details: exp.highlights,
    })),
    ...personalProfile.education.map((edu, idx) => ({
      id: `edu-${idx}`,
      kind: 'education' as const,
      label: 'Education',
      title: edu.degree,
      subtitle: edu.institution,
      period: edu.period || undefined,
      location: edu.location,
      summary:
        idx === 0
          ? 'Undergraduate engineering degree bridging structured analytical thinking with quantitative problem-solving and data analysis.'
          : 'Foundational academic milestone completed in Tamil Nadu, India.',
      details: edu.highlights ?? [],
    })),
    ...projects.map((proj) => ({
      id: `proj-${proj.id}`,
      kind: 'project' as const,
      label: `Project ${proj.number}`,
      title: proj.title,
      subtitle: proj.domainLabel,
      summary: proj.summary,
      details: proj.methodology,
      tags: proj.technologies,
      route: proj.route,
      externalUrl: proj.repositoryUrl,
    })),
  ];

  const [expandedIds, setExpandedIds] = useState<string[]>([
    entries[0]?.id ?? '',
  ]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="section-rule mb-16 sm:mb-20" />

        <div className="mb-12 max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-primary-bright)] uppercase">
            04 · Interactive Journey
          </p>
          <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl lg:text-5xl">
            Experience &amp;{' '}
            <span className="text-gradient-accent">Education Timeline.</span>
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            Select any milestone to expand verified details across internship
            experience, academic background, and featured analytical projects.
          </p>
        </div>

        {/* Scroll-animated vertical timeline */}
        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-[var(--color-border-strong)] sm:left-4"
          />
          {/* Glowing emerald animated fill */}
          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] origin-top sm:left-4"
            style={{
              scaleY: shouldReduceMotion ? 1 : lineScaleY,
              background:
                'linear-gradient(180deg, #B7F36B 0%, #16A36A 50%, #E9B949 100%)',
              boxShadow: '0 0 12px rgba(22, 163, 106, 0.55)',
            }}
          />

          <div className="space-y-5">
            {entries.map((entry, idx) => {
              const config = kindConfig[entry.kind];
              const Icon = config.icon;
              const isExpanded = expandedIds.includes(entry.id);

              return (
                <motion.div
                  key={entry.id}
                  id={entry.kind === 'education' ? 'education' : undefined}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.06, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative scroll-mt-24"
                >
                  {/* Node indicator */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--color-bg)] sm:-left-[39px]"
                    style={{
                      backgroundColor: config.dotBg,
                      boxShadow: `0 0 14px ${config.dotBg}`,
                    }}
                  />

                  <GlassCard
                    sheen
                    glow={entry.kind === 'internship' ? 'primary' : 'secondary'}
                    className="overflow-hidden p-0"
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpanded(entry.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span
                          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]"
                          style={{ color: config.accentText }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="font-mono text-[10px] tracking-[0.08em] uppercase"
                              style={{ color: config.accentText }}
                            >
                              {entry.label}
                            </span>
                            {entry.badge && (
                              <Badge tone="secondary">
                                <Award className="h-3 w-3" />
                                {entry.badge}
                              </Badge>
                            )}
                          </div>

                          <h3 className="font-display text-lg font-semibold text-[var(--color-text)] sm:text-xl">
                            {entry.title}
                          </h3>
                          <p className="text-sm text-[var(--color-text-secondary)]">
                            {entry.subtitle}
                          </p>

                          {(entry.period || entry.location) && (
                            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--color-muted)]">
                              {entry.period && (
                                <span className="inline-flex items-center gap-1.5 font-mono">
                                  <Calendar className="h-3.5 w-3.5 text-[var(--color-primary-bright)]" />
                                  {entry.period}
                                </span>
                              )}
                              {entry.location && (
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                                  {entry.location}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <ChevronDown
                        className={cn(
                          'mt-1 h-5 w-5 shrink-0 text-[var(--color-muted)] transition-transform duration-300',
                          isExpanded && 'rotate-180 text-[var(--color-text)]'
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-4 border-t border-[var(--color-border)] px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                              {entry.summary}
                            </p>

                            {entry.details.length > 0 && (
                              <ul className="space-y-2">
                                {entry.details.map((detail) => (
                                  <li
                                    key={detail}
                                    className="flex items-start gap-2.5 text-sm text-[var(--color-muted)]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary-bright)]"
                                    />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {entry.tags && entry.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {entry.tags.map((tag) => (
                                  <Badge key={tag} tone="neutral">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            {(entry.route || entry.externalUrl) && (
                              <div className="flex flex-wrap items-center gap-4 pt-1">
                                {entry.route && (
                                  <Link
                                    to={entry.route}
                                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-secondary)] transition-colors hover:text-[var(--color-text)]"
                                  >
                                    <span>Explore Case Study</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </Link>
                                )}
                                {entry.externalUrl && (
                                  <a
                                    href={entry.externalUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-gold)] transition-colors hover:text-[var(--color-text)]"
                                  >
                                    <span>GitHub Repository</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
