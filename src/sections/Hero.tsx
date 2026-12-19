import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Camera,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  TrendingUp,
} from 'lucide-react';
import {
  AnimatedText,
  Badge,
  Button,
  GlassCard,
  MagneticButton,
} from '@/components/ui';
import { personalProfile } from '@/data/personal';

export interface HeroProps {
  onResumeClick: () => void;
}

const floatingCards = [
  {
    id: 'python-analytics',
    title: 'Python Analytics',
    tags: ['Python', 'Pandas', 'NumPy'],
    icon: Code2,
    accent: 'var(--color-primary-bright)',
    positionClass: 'lg:-top-6 lg:-left-10 xl:-left-14',
    floatClass: 'animate-float-slow',
    sparkPath: 'M4 24 C16 20, 26 26, 38 14 C50 6, 62 16, 76 8',
  },
  {
    id: 'data-viz',
    title: 'Data Visualization',
    tags: ['Power BI', 'Advanced Excel'],
    icon: BarChart3,
    accent: 'var(--color-secondary)',
    positionClass: 'lg:top-16 lg:-right-8 xl:-right-12',
    floatClass: 'animate-float-delayed',
    sparkBars: [12, 20, 15, 26, 19, 28],
  },
  {
    id: 'stat-analysis',
    title: 'Statistical Analysis',
    tags: ['EDA', 'Linear Regression', 'Statistical Analysis'],
    icon: TrendingUp,
    accent: 'var(--color-gold)',
    positionClass: 'lg:-bottom-8 lg:left-4',
    floatClass: 'animate-float-slow',
    sparkPath: 'M4 26 L18 22 L32 19 L46 14 L60 11 L76 6',
  },
];

export function Hero({ onResumeClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : 42]
  );

  const linkedIn = personalProfile.socialLinks.find(
    (s) => s.platform === 'linkedin'
  );
  const gitHub = personalProfile.socialLinks.find(
    (s) => s.platform === 'github'
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const showPortrait = Boolean(personalProfile.portraitUrl) && !imageFailed;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-72px)] items-center overflow-x-clip py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 md:grid-cols-12 md:gap-8 lg:gap-12 lg:px-8">
        {/* Left Column on Tablet/Desktop, Below Image on Mobile */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 flex flex-col items-center space-y-6 text-center md:order-1 md:col-span-7 md:items-start md:text-left lg:space-y-7"
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--color-lime)]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-lime)]" />
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--color-secondary)] uppercase sm:text-[11px]">
              {personalProfile.availability}
            </span>
          </div>

          {/* Main animated headline */}
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-gold)] uppercase">
              {personalProfile.fullName} · {personalProfile.role}
            </p>
            <h1 className="font-display text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.035em] text-[var(--color-text)] sm:text-5xl lg:text-6xl xl:text-[3.95rem]">
              <span className="block">Turning Data Into</span>
              <span className="text-gradient-accent block min-h-[1.12em]">
                <AnimatedText phrases={personalProfile.heroPhrases} />
              </span>
            </h1>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base md:mx-0 lg:text-lg">
              {personalProfile.intro}
            </p>
          </div>

          {/* Identity tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
            {personalProfile.identityTags.map((tag) => (
              <Badge key={tag} tone="neutral">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Primary / Secondary / Tertiary CTAs */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
            <MagneticButton>
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => scrollTo('projects')}
              >
                View Projects
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Download className="h-4 w-4" />}
                onClick={onResumeClick}
              >
                Download Resume
              </Button>
            </MagneticButton>

            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollTo('contact')}
            >
              Contact Me
            </Button>
          </div>

          {/* Honest social links strip */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 border-t border-[var(--color-border)] pt-5 text-xs text-[var(--color-muted)] md:justify-start">
            <span className="font-mono tracking-[0.06em] uppercase">
              Connect
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              {linkedIn ? (
                <a
                  href={linkedIn.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-glass)] px-3 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-secondary)]/50 hover:text-[var(--color-text)]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <span
                  title="LinkedIn URL not provided yet"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-dashed border-[var(--color-border)] px-3 opacity-65"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </span>
              )}

              {gitHub ? (
                <a
                  href={gitHub.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-glass)] px-3 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary-bright)]/50 hover:text-[var(--color-text)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span
                  title="GitHub URL not provided yet"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-dashed border-[var(--color-border)] px-3 opacity-65"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </span>
              )}

              {personalProfile.email ? (
                <a
                  href={`mailto:${personalProfile.email}`}
                  aria-label="Send email"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-glass)] px-3 text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-secondary)]/50 hover:text-[var(--color-text)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-[var(--color-border)] px-3 transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Column on Tablet/Desktop, Above Introduction on Mobile */}
        <motion.div
          style={{ y: visualY }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 relative flex flex-col items-center justify-center md:order-2 md:col-span-5"
        >
          <div className="relative flex w-full max-w-[420px] items-center justify-center py-4 lg:py-12">
            {/* Soft emerald + cream ambient halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full blur-[70px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(22,163,106,0.38) 0%, rgba(246,241,230,0.12) 55%, transparent 78%)',
              }}
            />

            {/* Outer orbital ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[var(--color-primary-bright)]/28 sm:h-[370px] sm:w-[370px]"
            >
              <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-lime)] shadow-[0_0_16px_rgba(183,243,107,0.85)]" />
              <span className="absolute right-3 bottom-12 h-1.5 w-1.5 rounded-full bg-[var(--color-cream)] shadow-[0_0_14px_rgba(246,241,230,0.85)]" />
            </div>

            {/* Inner dashed ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-reverse pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-dashed border-[var(--color-secondary)]/25 sm:h-[295px] sm:w-[295px]"
            >
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[var(--color-secondary)]" />
            </div>

            {/* Glossy Portrait Frame Card */}
            <GlassCard
              sheen
              glow="primary"
              className="group relative z-10 flex w-full max-w-[280px] flex-col items-center rounded-[28px] p-3.5 sm:max-w-[300px]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-[#C5A059]/45 bg-[#FCFBF7] shadow-[0_0_32px_-12px_rgba(197,160,89,0.45)]">
                {showPortrait ? (
                  <img
                    src={personalProfile.portraitUrl}
                    alt={`${personalProfile.fullName} — ${personalProfile.role} portrait`}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-45"
                      style={{
                        background:
                          'radial-gradient(circle at 28% 22%, rgba(246,241,230,0.45), transparent 60%), radial-gradient(circle at 75% 80%, rgba(22,163,106,0.6), transparent 65%)',
                      }}
                    />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-[0_0_36px_-8px_rgba(22,163,106,0.75)] transition-transform duration-500 group-hover:scale-105">
                      <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--color-text)]">
                        {personalProfile.monogram}
                      </span>
                    </div>
                    <div className="relative space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg)]/60 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-[var(--color-secondary)] uppercase">
                        <Camera className="h-3 w-3" />
                        <span>Photo Placeholder</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--color-muted)]">
                        Place your portrait at{' '}
                        <code className="font-mono text-[var(--color-text)]">
                          public/images/profile.jpg
                        </code>
                      </p>
                    </div>
                  </div>
                )}

                {/* Subtle bottom glossy scrim for caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(7,26,20,0.82), transparent)',
                  }}
                />
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-[#C5A059]/35 bg-[#043927]/80 px-3 py-2 backdrop-blur-md">
                  <div className="text-left">
                    <p className="font-display text-xs font-semibold text-[#FCFBF7]">
                      {personalProfile.fullName}
                    </p>
                    <p className="font-mono text-[10px] text-[#DEC080]">
                      {personalProfile.role}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#C5A059]"
                  />
                </div>
              </div>
            </GlassCard>

            {/* Desktop floating analytics cards */}
            {floatingCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className={`absolute z-20 hidden w-[205px] lg:block ${card.positionClass}`}
                >
                  <div className={card.floatClass}>
                    <GlassCard
                      interactive
                      sheen
                      glow="primary"
                      className="rounded-2xl p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                          style={{ color: card.accent }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-display text-xs font-semibold text-[var(--color-text)]">
                          {card.title}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-end justify-between">
                        {card.sparkBars ? (
                          <div
                            aria-hidden="true"
                            className="flex h-7 items-end gap-1"
                          >
                            {card.sparkBars.map((height, idx) => (
                              <span
                                key={idx}
                                className="w-2 rounded-t-[3px] opacity-85"
                                style={{
                                  height: `${height}px`,
                                  backgroundColor:
                                    idx % 2 === 0
                                      ? 'var(--color-primary-bright)'
                                      : 'var(--color-secondary)',
                                }}
                              />
                            ))}
                          </div>
                        ) : (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 80 30"
                            className="h-7 w-20"
                          >
                            <path
                              d={card.sparkPath}
                              fill="none"
                              stroke={card.accent}
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 px-1.5 py-0.5 font-mono text-[9.5px] text-[var(--color-text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet compact skill highlights */}
          <div className="mt-3 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-3 lg:hidden">
            {floatingCards.map((card) => {
              const Icon = card.icon;
              return (
                <GlassCard key={card.id} className="rounded-2xl p-3.5 text-left">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
                      style={{ color: card.accent }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-display text-xs font-semibold text-[var(--color-text)]">
                      {card.title}
                    </span>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
