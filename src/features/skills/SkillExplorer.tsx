import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, GlassCard } from '@/components/ui';
import { projects } from '@/data/projects';
import {
  skillCategories,
  skillItems,
  type SkillItem,
  type SkillSource,
} from '@/data/skills';
import { cn } from '@/lib/utils';
import { skillIconMap } from './SkillCard';
import { SkillCategory } from './SkillCategory';

type SourceFilter = 'all' | SkillSource;

export function SkillExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [query, setQuery] = useState<string>('');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(skillItems[0]);

  const categoryTabs = useMemo(
    () => ['All', ...skillCategories.map((c) => c.title)],
    []
  );

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return skillCategories
      .filter(
        (cat) => selectedCategory === 'All' || cat.title === selectedCategory
      )
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter((skill) => {
          const matchesSource =
            sourceFilter === 'all' || skill.source === sourceFilter;
          const matchesQuery =
            normalized.length === 0 ||
            skill.name.toLowerCase().includes(normalized) ||
            skill.category.toLowerCase().includes(normalized) ||
            skill.summary.toLowerCase().includes(normalized) ||
            skill.highlights.some((h) => h.toLowerCase().includes(normalized));
          return matchesSource && matchesQuery;
        }),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [query, selectedCategory, sourceFilter]);

  const totalVisible = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    [filteredCategories]
  );

  const relatedProjects = useMemo(
    () =>
      projects.filter((project) =>
        selectedSkill.relatedProjectSlugs.includes(project.slug)
      ),
    [selectedSkill]
  );

  const SelectedIcon = skillIconMap[selectedSkill.iconKey];

  return (
    <div className="space-y-8">
      {/* Controls bar */}
      <GlassCard className="space-y-5 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search input */}
          <div className="relative w-full lg:max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills, libraries, or methods..."
              aria-label="Search skills"
              className="h-10 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] pr-9 pl-10 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-secondary)]/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[var(--color-muted)] hover:text-[var(--color-text)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Source distinction pills */}
          <div
            role="group"
            aria-label="Filter skills by source"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: 'all', label: 'All Sources' },
                { id: 'resume', label: 'Resume-Listed' },
                { id: 'project', label: 'Project-Demonstrated' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={sourceFilter === option.id}
                onClick={() => setSourceFilter(option.id)}
                className={cn(
                  'cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors',
                  sourceFilter === option.id
                    ? 'border-[var(--color-secondary)]/55 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]'
                    : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Skill category filters"
          className="flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-4"
        >
          {categoryTabs.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab)}
                className={cn(
                  'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  active
                    ? 'border-[var(--color-primary)]/60 bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                    : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]'
                )}
              >
                {tab}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[11px] text-[var(--color-muted)]">
            {totalVisible} shown
          </span>
        </div>
      </GlassCard>

      {/* Main split: Skill Grid + Interactive Inspector */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <div className="space-y-10 xl:col-span-8">
          {filteredCategories.length === 0 ? (
            <GlassCard className="py-12 text-center">
              <p className="font-display text-lg font-medium text-[var(--color-text)]">
                No matching skills found
              </p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Try clearing your search term or switching category/source filters.
              </p>
            </GlassCard>
          ) : (
            filteredCategories.map((cat) => (
              <SkillCategory
                key={cat.id}
                title={cat.title}
                description={cat.description}
                skills={cat.skills}
                selectedSkillId={selectedSkill.id}
                onSelectSkill={setSelectedSkill}
              />
            ))
          )}
        </div>

        {/* Sticky Skill-to-Project Inspector */}
        <aside className="xl:col-span-4">
          <div className="xl:sticky xl:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <GlassCard
                  sheen
                  glow={
                    selectedSkill.source === 'resume' ? 'primary' : 'secondary'
                  }
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]"
                      style={{
                        color:
                          selectedSkill.source === 'resume'
                            ? 'var(--color-primary)'
                            : 'var(--color-secondary)',
                      }}
                    >
                      <SelectedIcon className="h-6 w-6" />
                    </span>
                    <Badge
                      tone={
                        selectedSkill.source === 'resume'
                          ? 'primary'
                          : 'secondary'
                      }
                    >
                      {selectedSkill.source === 'resume'
                        ? 'Resume-Listed'
                        : 'Project-Demonstrated'}
                    </Badge>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
                      {selectedSkill.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[var(--color-text)]">
                      {selectedSkill.name}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {selectedSkill.roleInAnalysis}
                  </p>

                  <div className="space-y-2 border-t border-[var(--color-border)] pt-4">
                    <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
                      Key Techniques & Ecosystem
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSkill.highlights.map((item) => (
                        <Badge key={item} tone="neutral">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[var(--color-border)] pt-4">
                    <div className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                      <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
                        Connected Projects
                      </p>
                    </div>

                    {relatedProjects.length > 0 ? (
                      <div className="space-y-2">
                        {relatedProjects.map((project) => (
                          <Link
                            key={project.id}
                            to={project.route}
                            className="group flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 px-3.5 py-2.5 text-sm text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-secondary)]/45 hover:text-[var(--color-text)]"
                          >
                            <span className="truncate font-medium">
                              {project.number} · {project.shortTitle}
                            </span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-secondary)]" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="rounded-xl border border-dashed border-[var(--color-border)] px-3.5 py-3 text-xs leading-relaxed text-[var(--color-muted)]">
                        Listed directly on Sindhumathi&apos;s resume toolkit.
                        Project-specific links will be added as supporting
                        repositories or dashboards are attached.
                      </p>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}
