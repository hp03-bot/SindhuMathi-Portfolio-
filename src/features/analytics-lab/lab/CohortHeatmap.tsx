import type { CohortRow } from '../types';
import { EmptyState } from './EmptyState';

export interface CohortHeatmapProps {
  matrix?: CohortRow[];
}

export function CohortHeatmap({ matrix }: CohortHeatmapProps) {
  if (!matrix || matrix.length === 0) {
    return (
      <EmptyState
        title="No cohort matrix available"
        description="Select the Retail Sales & Customer Cohorts demonstration dataset to inspect the retention heatmap."
      />
    );
  }

  const periodCount = Math.max(...matrix.map((row) => row.periods.length));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[440px] border-separate border-spacing-1.5 text-center text-xs">
        <thead>
          <tr className="font-mono text-[10px] text-[var(--color-muted)] uppercase">
            <th className="py-1.5 pr-2 text-left">Cohort</th>
            {Array.from({ length: periodCount }, (_, idx) => (
              <th key={idx} className="py-1.5">
                M{idx}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row) => (
            <tr key={row.cohort}>
              <td className="py-1.5 pr-3 text-left font-mono text-xs whitespace-nowrap text-[var(--color-text-secondary)]">
                {row.cohort}
              </td>
              {row.periods.map((val, idx) => (
                <td
                  key={`${row.cohort}-${idx}`}
                  className="rounded-lg border border-[#F6F1E6]/10 py-3 font-mono text-[11px]"
                  style={
                    val === null
                      ? {
                          backgroundColor: 'rgba(201,195,180,0.08)',
                          color: '#C9C3B4',
                        }
                      : {
                          backgroundColor: `rgba(22, 163, 106, ${(val / 100) * 0.72 + 0.14})`,
                          color: '#F6F1E6',
                        }
                  }
                >
                  {val === null ? '—' : `${val}%`}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
