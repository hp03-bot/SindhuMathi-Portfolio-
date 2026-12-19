export interface AxisSelectorProps {
  headers: string[];
  numericHeaders: string[];
  xAxis: string;
  yAxis: string;
  onXAxisChange: (value: string) => void;
  onYAxisChange: (value: string) => void;
  hideAxes?: boolean;
}

export function AxisSelector({
  headers,
  numericHeaders,
  xAxis,
  yAxis,
  onXAxisChange,
  onYAxisChange,
  hideAxes = false,
}: AxisSelectorProps) {
  if (hideAxes) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
        <span className="font-mono uppercase">X-Axis</span>
        <select
          value={xAxis}
          onChange={(e) => onXAxisChange(e.target.value)}
          className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)] focus:border-[var(--color-secondary)]/60 focus:outline-none"
        >
          {headers.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </label>

      <label className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
        <span className="font-mono uppercase">Y-Axis</span>
        <select
          value={yAxis}
          onChange={(e) => onYAxisChange(e.target.value)}
          className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)] focus:border-[var(--color-secondary)]/60 focus:outline-none"
        >
          {(numericHeaders.length > 0 ? numericHeaders : headers).map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
