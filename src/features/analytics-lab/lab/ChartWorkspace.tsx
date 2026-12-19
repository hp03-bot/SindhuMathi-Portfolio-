import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge, GlassCard } from '@/components/ui';
import {
  CHART_COLORS,
  CHART_PIE_PALETTE,
  CHART_TOOLTIP_STYLE,
} from '../chartTheme';
import type { ChartKind, CohortRow, DataRow } from '../types';
import {
  buildHistogram,
  computePearsonCorrelation,
  isMissing,
  toNumeric,
} from '../utils/stats';
import { AxisSelector } from './AxisSelector';
import { ChartTypeSelector } from './ChartTypeSelector';
import { CohortHeatmap } from './CohortHeatmap';
import { EmptyState } from './EmptyState';
import { ExportButton } from './ExportButton';

const PIE_COLORS = CHART_PIE_PALETTE;
const TOOLTIP_STYLE = CHART_TOOLTIP_STYLE;

export interface ChartWorkspaceProps {
  chartKind: ChartKind;
  onChartKindChange: (kind: ChartKind) => void;
  headers: string[];
  numericHeaders: string[];
  xAxis: string;
  yAxis: string;
  onXAxisChange: (val: string) => void;
  onYAxisChange: (val: string) => void;
  rows: DataRow[];
  isSynthetic: boolean;
  sourceNotice: string;
  cohortMatrix?: CohortRow[];
}

export function ChartWorkspace({
  chartKind,
  onChartKindChange,
  headers,
  numericHeaders,
  xAxis,
  yAxis,
  onXAxisChange,
  onYAxisChange,
  rows,
  isSynthetic,
  sourceNotice,
  cohortMatrix,
}: ChartWorkspaceProps) {
  const pieData = useMemo(() => {
    const totals = new Map<string, number>();
    for (const row of rows) {
      const label = isMissing(row[xAxis]) ? 'Missing' : String(row[xAxis]);
      const val = toNumeric(row[yAxis]);
      if (val !== null) {
        totals.set(label, (totals.get(label) ?? 0) + val);
      }
    }
    return [...totals.entries()]
      .slice(0, 8)
      .map(([name, value]) => ({ name, value: Number(value.toFixed(2)) }));
  }, [rows, xAxis, yAxis]);

  const seriesData = useMemo(
    () =>
      rows
        .map((row, idx) => ({
          name: isMissing(row[xAxis]) ? `#${idx + 1}` : String(row[xAxis]),
          xNum: toNumeric(row[xAxis]) ?? idx + 1,
          value: toNumeric(row[yAxis]),
        }))
        .filter((d) => d.value !== null),
    [rows, xAxis, yAxis]
  );

  const histogramData = useMemo(
    () => buildHistogram(rows, yAxis, 6),
    [rows, yAxis]
  );

  const correlationMatrix = useMemo(() => {
    return numericHeaders.map((rowCol) => ({
      rowCol,
      values: numericHeaders.map((colCol) => ({
        colCol,
        r:
          rowCol === colCol
            ? 1
            : computePearsonCorrelation(rows, rowCol, colCol).r,
      })),
    }));
  }, [numericHeaders, rows]);

  const renderChart = () => {
    if (chartKind === 'cohort') {
      return <CohortHeatmap matrix={cohortMatrix} />;
    }

    if (chartKind === 'correlation') {
      if (numericHeaders.length < 2) {
        return (
          <EmptyState
            title="Need at least two numeric columns"
            description="Upload or select a dataset with 2+ numeric fields to render the Pearson correlation heatmap."
          />
        );
      }
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[380px] border-separate border-spacing-1.5 text-center text-xs">
            <thead>
              <tr className="font-mono text-[10px] text-[var(--color-muted)]">
                <th className="py-1 text-left">Metric</th>
                {numericHeaders.map((h) => (
                  <th key={h} className="px-2 py-1">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {correlationMatrix.map((row) => (
                <tr key={row.rowCol}>
                  <td className="pr-2 text-left font-mono text-[11px] whitespace-nowrap text-[var(--color-text-secondary)]">
                    {row.rowCol}
                  </td>
                  {row.values.map((cell) => {
                    const intensity = Math.min(Math.abs(cell.r), 1);
                    const bg =
                      cell.r >= 0
                        ? `rgba(22, 163, 106, ${intensity * 0.68 + 0.14})`
                        : `rgba(255, 128, 102, ${intensity * 0.62 + 0.14})`;
                    return (
                      <td
                        key={`${row.rowCol}-${cell.colCol}`}
                        className="rounded-lg border border-[#F6F1E6]/10 px-2 py-3 font-mono text-[11px] text-[#F6F1E6]"
                        style={{ backgroundColor: bg }}
                      >
                        {cell.r.toFixed(2)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (rows.length === 0 || (chartKind !== 'histogram' && seriesData.length === 0)) {
      return (
        <EmptyState
          title="Insufficient numeric data"
          description="Choose a numeric Y-axis or reset filters to render this chart."
        />
      );
    }

    if (chartKind === 'bar') {
      return (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={seriesData}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="value" name={yAxis} fill={CHART_COLORS.primary} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (chartKind === 'line') {
      return (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={seriesData}>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="value"
                name={yAxis}
                stroke={CHART_COLORS.secondary}
                strokeWidth={2.4}
                dot={{ r: 3.5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (chartKind === 'area') {
      return (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={seriesData}>
              <defs>
                <linearGradient id="labAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.44} />
                  <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area
                type="monotone"
                dataKey="value"
                name={yAxis}
                stroke={CHART_COLORS.primary}
                strokeWidth={2.2}
                fill="url(#labAreaGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (chartKind === 'pie') {
      return (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={105}
                innerRadius={52}
                paddingAngle={2}
              >
                {pieData.map((entry, idx) => (
                  <Cell
                    key={entry.name}
                    fill={PIE_COLORS[idx % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (chartKind === 'scatter') {
      return (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
              <XAxis type="number" dataKey="xNum" name={xAxis} stroke={CHART_COLORS.muted} fontSize={11} />
              <YAxis type="number" dataKey="value" name={yAxis} stroke={CHART_COLORS.muted} fontSize={11} />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name={`${xAxis} vs ${yAxis}`} data={seriesData} fill={CHART_COLORS.cyan} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      );
    }

    // Histogram
    return (
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={histogramData}>
            <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
            <XAxis dataKey="range" stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
            <YAxis stroke={CHART_COLORS.muted} fontSize={11} tickLine={false} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="count" name="Frequency" fill={CHART_COLORS.primary} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <GlassCard className="space-y-6 p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-display text-xl font-semibold text-[var(--color-text)]">
              Interactive Chart Workspace
            </h2>
            <Badge tone={isSynthetic ? 'primary' : 'secondary'}>
              {isSynthetic ? 'Synthetic Data' : 'Uploaded CSV'}
            </Badge>
          </div>
          <p className="text-xs text-[var(--color-muted)]">{sourceNotice}</p>
        </div>
        <ExportButton
          headers={headers}
          rows={rows}
          fileName={`chart-data-${chartKind}.csv`}
          label="Export Chart CSV"
        />
      </div>

      <div className="flex flex-col gap-4 border-y border-[var(--color-border)] py-4 lg:flex-row lg:items-center lg:justify-between">
        <ChartTypeSelector
          selected={chartKind}
          onChange={onChartKindChange}
          hasCohortMatrix={Boolean(cohortMatrix && cohortMatrix.length > 0)}
        />
        <AxisSelector
          headers={headers}
          numericHeaders={numericHeaders}
          xAxis={xAxis}
          yAxis={yAxis}
          onXAxisChange={onXAxisChange}
          onYAxisChange={onYAxisChange}
          hideAxes={chartKind === 'correlation' || chartKind === 'cohort'}
        />
      </div>

      {renderChart()}
    </GlassCard>
  );
}
