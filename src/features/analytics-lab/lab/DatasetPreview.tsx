import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Badge, GlassCard } from '@/components/ui';
import type { ColumnProfile, DataRow } from '../types';
import { isMissing } from '../utils/stats';
import { EmptyState } from './EmptyState';
import { ExportButton } from './ExportButton';

export interface DatasetPreviewProps {
  headers: string[];
  rows: DataRow[];
  profiles: ColumnProfile[];
  datasetName: string;
}

export function DatasetPreview({
  headers,
  rows,
  profiles,
  datasetName,
}: DatasetPreviewProps) {
  const [search, setSearch] = useState('');
  const [hiddenCols, setHiddenCols] = useState<string[]>([]);

  const visibleHeaders = useMemo(
    () => headers.filter((h) => !hiddenCols.includes(h)),
    [headers, hiddenCols]
  );

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      headers.some((h) => String(row[h] ?? '').toLowerCase().includes(q))
    );
  }, [headers, rows, search]);

  const toggleColumn = (col: string) => {
    setHiddenCols((prev) =>
      prev.includes(col) ? prev.filter((item) => item !== col) : [...prev, col]
    );
  };

  if (rows.length === 0) {
    return (
      <EmptyState
        title="No rows to display"
        description="Try resetting filters or uploading a non-empty CSV file."
      />
    );
  }

  return (
    <GlassCard className="space-y-4 overflow-hidden p-0">
      <div className="flex flex-col gap-3 border-b border-[var(--color-border)] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search rows..."
            aria-label="Search dataset rows"
            className="h-9 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] pr-8 pl-9 text-xs text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-secondary)]/60 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear table search"
              onClick={() => setSearch('')}
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-[var(--color-muted)]">
            Showing {Math.min(filteredRows.length, 30)} of {filteredRows.length}
          </span>
          <ExportButton
            headers={visibleHeaders}
            rows={filteredRows}
            fileName={`${datasetName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`}
          />
        </div>
      </div>

      {/* Column toggle chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--color-border)] px-5 pb-3">
        <span className="mr-1 font-mono text-[10px] tracking-[0.06em] text-[var(--color-muted)] uppercase">
          Columns:
        </span>
        {profiles.map((col) => {
          const hidden = hiddenCols.includes(col.name);
          return (
            <button
              key={col.name}
              type="button"
              onClick={() => toggleColumn(col.name)}
              aria-pressed={!hidden}
              className="cursor-pointer"
            >
              <Badge tone={hidden ? 'neutral' : col.type === 'numeric' ? 'primary' : 'secondary'}>
                {col.name} ({col.type})
              </Badge>
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/65">
              {visibleHeaders.map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 font-mono text-[11px] font-medium text-[var(--color-muted)] whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.slice(0, 30).map((row, rIdx) => (
              <tr
                key={`row-${rIdx}`}
                className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-white/[0.02]"
              >
                {visibleHeaders.map((header) => {
                  const val = row[header];
                  const missing = isMissing(val);
                  return (
                    <td
                      key={`${rIdx}-${header}`}
                      className="px-4 py-2.5 font-mono whitespace-nowrap text-[var(--color-text-secondary)]"
                    >
                      {missing ? (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] text-amber-300">
                          NULL
                        </span>
                      ) : (
                        String(val)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
