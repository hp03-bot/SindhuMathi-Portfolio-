import { SkillExplorer } from '@/features/skills/SkillExplorer';

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="section-rule mb-16 sm:mb-20" />

        <div className="mb-10 max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-primary)] uppercase">
            02 · Skills Intelligence Dashboard
          </p>
          <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl lg:text-5xl">
            An Analytical Mind.
            <br />
            <span className="text-gradient-accent">A Technical Toolkit.</span>
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            Exploring data, discovering patterns, and transforming information
            into meaningful insights. Select any skill to inspect its role and
            connected projects.
          </p>
        </div>

        <SkillExplorer />
      </div>
    </section>
  );
}
