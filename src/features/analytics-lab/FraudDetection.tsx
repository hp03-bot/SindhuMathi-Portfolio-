import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle } from 'lucide-react';
import { Badge, GlassCard } from '@/components/ui';
import { CHART_COLORS, CHART_TOOLTIP_STYLE } from './chartTheme';
import { ChartContainer } from './ChartContainer';
import { DataUploader, type ParsedCsvData } from './DataUploader';

interface TransactionRecord {
  id: string;
  label: string;
  amount: number;
}

const SYNTHETIC_TRANSACTIONS: TransactionRecord[] = [
  { id: 'TX-101', label: 'Grocery', amount: 48 },
  { id: 'TX-102', label: 'Transit', amount: 22 },
  { id: 'TX-103', label: 'Dining', amount: 65 },
  { id: 'TX-104', label: 'Utilities', amount: 112 },
  { id: 'TX-105', label: 'Pharmacy', amount: 34 },
  { id: 'TX-106', label: 'Retail', amount: 88 },
  { id: 'TX-107', label: 'Coffee', amount: 14 },
  { id: 'TX-108', label: 'Streaming', amount: 19 },
  { id: 'TX-109', label: 'Grocery', amount: 74 },
  { id: 'TX-110', label: 'Fuel', amount: 56 },
  { id: 'TX-111', label: 'Dining', amount: 92 },
  { id: 'TX-112', label: 'Retail', amount: 128 },
  { id: 'TX-113', label: 'Online', amount: 68 },
  { id: 'TX-114', label: 'Electronics', amount: 540 },
  { id: 'TX-115', label: 'Grocery', amount: 52 },
  { id: 'TX-116', label: 'Travel', amount: 615 },
  { id: 'TX-117', label: 'Transit', amount: 29 },
  { id: 'TX-118', label: 'Dining', amount: 44 },
  { id: 'TX-119', label: 'Utilities', amount: 98 },
  { id: 'TX-120', label: 'Retail', amount: 77 },
  { id: 'TX-121', label: 'Grocery', amount: 61 },
  { id: 'TX-122', label: 'Pharmacy', amount: 41 },
  { id: 'TX-123', label: 'Fuel', amount: 63 },
  { id: 'TX-124', label: 'Unusual Spend', amount: 890 },
  { id: 'TX-125', label: 'Retail', amount: 84 },
  { id: 'TX-126', label: 'Dining', amount: 55 },
  { id: 'TX-127', label: 'Online', amount: 95 },
  { id: 'TX-128', label: 'Grocery', amount: 70 },
];

export function FraudDetection() {
  const [customData, setCustomData] = useState<ParsedCsvData | null>(null);
  const [threshold, setThreshold] = useState<number>(2.0);
  const [onlyFlagged, setOnlyFlagged] = useState<boolean>(false);

  const activeRecords = useMemo<TransactionRecord[]>(() => {
    if (!customData) return SYNTHETIC_TRANSACTIONS;

    const numericHeader = customData.headers.find((header) =>
      customData.rows.some((row) => {
        const val = Number(row[header]);
        return row[header] !== '' && Number.isFinite(val);
      })
    );

    if (!numericHeader) return [];

    return customData.rows
      .map((row, idx) => {
        const amount = Number(row[numericHeader]);
        if (!Number.isFinite(amount)) return null;
        return {
          id: row[customData.headers[0]] || `ROW-${idx + 1}`,
          label: numericHeader,
          amount,
        };
      })
      .filter((item): item is TransactionRecord => item !== null);
  }, [customData]);

  const analysis = useMemo(() => {
    if (activeRecords.length === 0) {
      return { mean: 0, stdDev: 0, enriched: [], histogram: [] };
    }

    const amounts = activeRecords.map((r) => r.amount);
    const mean = amounts.reduce((sum, v) => sum + v, 0) / amounts.length;
    const variance =
      amounts.reduce((sum, v) => sum + (v - mean) ** 2, 0) / amounts.length;
    const stdDev = Math.sqrt(variance);

    const enriched = activeRecords.map((record, index) => {
      const zScore = stdDev === 0 ? 0 : (record.amount - mean) / stdDev;
      return {
        ...record,
        index: index + 1,
        zScore,
        absZ: Math.abs(zScore),
        flagged: Math.abs(zScore) >= threshold,
      };
    });

    const min = Math.min(...amounts);
    const max = Math.max(...amounts);
    const bucketCount = 6;
    const span = max === min ? 1 : (max - min) / bucketCount;

    const histogram = Array.from({ length: bucketCount }, (_, i) => {
      const low = min + i * span;
      const high = i === bucketCount - 1 ? max + 0.01 : low + span;
      const count = amounts.filter((v) => v >= low && v < high).length;
      return {
        range: `${Math.round(low)}–${Math.round(high)}`,
        count,
        isHighTail: i >= bucketCount - 2,
      };
    });

    return { mean, stdDev, enriched, histogram };
  }, [activeRecords, threshold]);

  const flaggedCount = analysis.enriched.filter((r) => r.flagged).length;
  const displayedRows = onlyFlagged
    ? analysis.enriched.filter((r) => r.flagged)
    : analysis.enriched.slice(0, 12);

  return (
    <div className="space-y-6">
      {/* Caution banner */}
      <GlassCard className="flex items-start gap-3 border-[var(--color-secondary)]/30 p-4">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
          <strong className="text-[var(--color-text)]">
            {customData ? 'User-Uploaded CSV Mode' : 'Synthetic Demo Data'} —
          </strong>{' '}
          This interactive lab demonstrates statistical outlier inspection using{' '}
          <code className="font-mono text-xs text-[var(--color-secondary)]">
            Z = (X - Mean) / Standard Deviation
          </code>
          . A high Z-Score indicates an unusual value relative to the sample
          mean—it does <strong>not</strong> prove a transaction is fraudulent.
        </p>
      </GlassCard>

      <DataUploader
        isCustomData={Boolean(customData)}
        onDataLoaded={setCustomData}
        onReset={() => setCustomData(null)}
        helperText="Upload a CSV containing a numeric amount column (up to 500 rows, parsed locally in your browser)."
      />

      {/* Interactive controls & computed stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard className="p-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
            Sample Mean (μ)
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-[var(--color-text)]">
            {analysis.mean.toFixed(1)}
          </p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
            Std Deviation (σ)
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-[var(--color-text)]">
            {analysis.stdDev.toFixed(1)}
          </p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
            Flagged (|Z| ≥ {threshold.toFixed(1)})
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-[var(--color-secondary)]">
            {flaggedCount}{' '}
            <span className="text-sm font-normal text-[var(--color-muted)]">
              / {analysis.enriched.length}
            </span>
          </p>
        </GlassCard>
        <GlassCard className="flex flex-col justify-between gap-2 p-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="z-threshold"
              className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase"
            >
              Z-Score Threshold
            </label>
            <span className="font-mono text-xs font-semibold text-[var(--color-primary)]">
              {threshold.toFixed(1)}
            </span>
          </div>
          <input
            id="z-threshold"
            type="range"
            min={1}
            max={3.5}
            step={0.1}
            value={threshold}
            onChange={(event) => setThreshold(Number(event.target.value))}
            className="w-full accent-[#16A36A]"
          />
        </GlassCard>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartContainer
          title="Transaction Amount Distribution"
          subtitle="Histogram grouping values into equal-width bins to inspect skewness."
          badgeLabel={customData ? 'Uploaded CSV' : 'Synthetic Demo Data'}
        >
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.histogram}>
                <CartesianGrid
                  stroke={CHART_COLORS.grid}
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="range"
                  stroke={CHART_COLORS.muted}
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {analysis.histogram.map((entry, idx) => (
                    <Cell
                      key={`bin-${idx}`}
                      fill={entry.isHighTail ? CHART_COLORS.coral : CHART_COLORS.primary}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>

        <ChartContainer
          title="Z-Score Outlier Scatter"
          subtitle="Observations above the dashed threshold line are flagged for review."
          badgeLabel={`Cutoff ±${threshold.toFixed(1)}`}
          badgeTone="primary"
        >
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid
                  stroke={CHART_COLORS.grid}
                  strokeDasharray="3 3"
                />
                <XAxis
                  type="number"
                  dataKey="index"
                  name="Record"
                  stroke={CHART_COLORS.muted}
                  fontSize={11}
                  tickLine={false}
                />
                <YAxis
                  type="number"
                  dataKey="zScore"
                  name="Z-Score"
                  stroke={CHART_COLORS.muted}
                  fontSize={11}
                  tickLine={false}
                />
                <ReferenceLine
                  y={threshold}
                  stroke={CHART_COLORS.gold}
                  strokeDasharray="4 4"
                />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={CHART_TOOLTIP_STYLE}
                />
                <Scatter name="Transactions" data={analysis.enriched}>
                  {analysis.enriched.map((entry) => (
                    <Cell
                      key={entry.id}
                      fill={entry.flagged ? CHART_COLORS.coral : CHART_COLORS.primary}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>
      </div>

      {/* Preview Table */}
      <GlassCard className="overflow-hidden p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
              Record Inspection Preview
            </h3>
            <p className="text-xs text-[var(--color-muted)]">
              Toggle to isolate records crossing the active Z-Score cutoff.
            </p>
          </div>
          <button
            type="button"
            aria-pressed={onlyFlagged}
            onClick={() => setOnlyFlagged((prev) => !prev)}
            className="cursor-pointer rounded-full border border-[var(--color-border-strong)] px-3.5 py-1.5 font-mono text-xs text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-secondary)]/60 hover:text-[var(--color-text)]"
          >
            {onlyFlagged ? 'Showing Flagged Only' : 'Show Flagged Only'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60">
                <th className="px-5 py-3 font-mono text-[11px] text-[var(--color-muted)] uppercase">
                  ID
                </th>
                <th className="px-5 py-3 font-mono text-[11px] text-[var(--color-muted)] uppercase">
                  Label
                </th>
                <th className="px-5 py-3 font-mono text-[11px] text-[var(--color-muted)] uppercase">
                  Amount
                </th>
                <th className="px-5 py-3 font-mono text-[11px] text-[var(--color-muted)] uppercase">
                  Z-Score
                </th>
                <th className="px-5 py-3 font-mono text-[11px] text-[var(--color-muted)] uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {displayedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-6 text-center text-xs text-[var(--color-muted)]"
                  >
                    No records match the current filter threshold.
                  </td>
                </tr>
              ) : (
                displayedRows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-[var(--color-border)] last:border-b-0"
                  >
                    <td className="px-5 py-2.5 font-mono text-[var(--color-text)]">
                      {row.id}
                    </td>
                    <td className="px-5 py-2.5 text-[var(--color-text-secondary)]">
                      {row.label}
                    </td>
                    <td className="px-5 py-2.5 font-mono text-[var(--color-text)]">
                      {row.amount.toFixed(2)}
                    </td>
                    <td className="px-5 py-2.5 font-mono text-[var(--color-text-secondary)]">
                      {row.zScore.toFixed(2)}
                    </td>
                    <td className="px-5 py-2.5">
                      <Badge tone={row.flagged ? 'secondary' : 'neutral'}>
                        {row.flagged ? 'Unusual' : 'Baseline'}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
