import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, Compass, Cpu, Globe, GraduationCap } from 'lucide-react';
import { Badge, Button, GlassCard } from '@/components/ui';
import { personalProfile } from '@/data/personal';

export function About() {
  const shouldReduceMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="section-rule mb-16 sm:mb-20" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Editorial heading & pull quote */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-secondary)] uppercase">
              01 · About Me
            </p>
            <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl lg:text-5xl">
              Beyond the <span className="text-gradient-accent">Numbers.</span>
            </h2>

            <blockquote className="relative border-l-2 border-[var(--color-primary)] pl-5">
              <p className="font-display text-lg leading-snug font-medium text-[var(--color-text-secondary)] sm:text-xl">
                “{personalProfile.aboutQuote}”
              </p>
            </blockquote>

            <div className="pt-2">
              <Button
                variant="outline"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => scrollTo('experience')}
              >
                Discover My Journey
              </Button>
            </div>
          </motion.div>

          {/* Narrative & structured cards */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <GlassCard sheen className="space-y-4">
              {personalProfile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
              <div className="flex items-start gap-3 border-t border-[var(--color-border)] pt-4">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {personalProfile.careerDirection}
                </p>
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <GlassCard interactive glow="primary" className="space-y-3 p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm font-semibold text-[var(--color-text)]">
                    Analytical Interests
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {personalProfile.analyticalInterests.map((item) => (
                    <Badge key={item} tone="neutral">
                      {item}
                    </Badge>
                  ))}
                </div>
              </GlassCard>

              <GlassCard interactive glow="secondary" className="space-y-3 p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm font-semibold text-[var(--color-text)]">
                    Technical Focus
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {personalProfile.technicalInterests.map((item) => (
                    <Badge key={item} tone="neutral">
                      {item}
                    </Badge>
                  ))}
                </div>
              </GlassCard>

              <GlassCard interactive glow="primary" className="space-y-3 p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-gold)]/35 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                    <Award className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm font-semibold text-[var(--color-text)]">
                    Certification
                  </h3>
                </div>
                {personalProfile.certifications.map((cert) => (
                  <div key={cert.name} className="space-y-0.5">
                    <p className="text-sm font-medium text-[var(--color-text)]">
                      {cert.name}
                    </p>
                    <p className="text-xs text-[var(--color-muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </GlassCard>

              <GlassCard interactive glow="secondary" className="space-y-3 p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]">
                    <Globe className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-sm font-semibold text-[var(--color-text)]">
                    Languages &amp; Location
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {personalProfile.languages.map((lang) => (
                    <Badge key={lang.name} tone="neutral">
                      {lang.name} · {lang.proficiency}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-[var(--color-muted)]">
                  {personalProfile.location}
                </p>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
