import { GlassCard } from '@/components/ui';
import { projects } from '@/data/projects';

const rows: Array<{
  label: string;
  key: keyof (typeof projects)[number]['comparison'];
}> = [
  { label: 'Primary Objective', key: 'primaryGoal' },
  { label: 'Core Technique', key: 'coreTechnique' },
  { label: 'Data Granularity', key: 'dataGranularity' },
  { label: 'Statistical Focus', key: 'statisticalFocus' },
  { label: 'Visualization Focus', key: 'visualizationFocus' },
];

export function ProjectComparison() {
  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="border-b border-[var(--color-border)] px-6 py-4">
        <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
          Analytical Approach Comparison
        </h3>
        <p className="mt-1 text-xs text-[var(--color-muted)]">
          Side-by-side overview comparing statistical methods, data structure,
          and goals across the three projects.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60">
              <th className="px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--color-muted)] uppercase">
                Dimension
              </th>
              {projects.map((project) => (
                <th
                  key={project.id}
                  className="px-5 py-3.5 font-display text-sm font-semibold text-[var(--color-text)]"
                >
                  <span className="mr-2 font-mono text-xs text-[var(--color-secondary)]">
                    {project.number}
                  </span>
                  {project.shortTitle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.key}
                className="border-b border-[var(--color-border)] last:border-b-0"
              >
                <td className="px-6 py-3.5 font-mono text-xs text-[var(--color-muted)]">
                  {row.label}
                </td>
                {projects.map((project) => (
                  <td
                    key={`${project.id}-${row.key}`}
                    className="px-5 py-3.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm"
                  >
                    {project.comparison[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
