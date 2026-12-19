import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  Database,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { Badge, Button, GlassCard } from '@/components/ui';
import { LAB_DATASETS } from '../datasets';
import type { ChartKind, CleaningMode, LabDataset } from '../types';
import type { ParsedLabCsv } from '../utils/csvParser';
import {
  applyCleaningPreview,
  computeInsights,
  countDuplicateRows,
  isMissing,
  profileColumns,
} from '../utils/stats';
import { ChartWorkspace } from './ChartWorkspace';
import { CorrelationAnalyzer } from './CorrelationAnalyzer';
import { CSVUploader } from './CSVUploader';
import { DatasetPreview } from './DatasetPreview';
import { DatasetSelector } from './DatasetSelector';
import { DataSummaryCards } from './DataSummaryCards';
import { InsightsPanel } from './InsightsPanel';
import { OutlierDetector } from './OutlierDetector';
import { StatisticsPanel } from './StatisticsPanel';
import { cn } from '@/lib/utils';

type WorkspaceTab = 'explorer' | 'charts' | 'toolkit';

export interface AnalyticsLabLayoutProps {
  initialDatasetId?: string;
}

export function AnalyticsLabLayout({
  initialDatasetId,
}: AnalyticsLabLayoutProps) {
  const shouldReduceMotion = useReducedMotion();

  const resolvedInitialId = LAB_DATASETS.some((d) => d.id === initialDatasetId)
    ? (initialDatasetId as string)
    : LAB_DATASETS[0].id;

  const [customDataset, setCustomDataset] = useState<LabDataset | null>(null);
  const [selectedDatasetId, setSelectedDatasetId] =
    useState<string>(resolvedInitialId);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('charts');
  const [cleaningMode, setCleaningMode] = useState<CleaningMode>('original');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [chartKind, setChartKind] = useState<ChartKind>('bar');
  const [outlierThreshold, setOutlierThreshold] = useState<number>(2.0);
  const [axisOverrides, setAxisOverrides] = useState<{
    x?: string;
    y?: string;
    statCol?: string;
    corrX?: string;
    corrY?: string;
  }>({});

  const availableDatasets = useMemo(
    () => (customDataset ? [...LAB_DATASETS, customDataset] : LAB_DATASETS),
    [customDataset]
  );

  const activeDataset = useMemo(
    () =>
      availableDatasets.find((d) => d.id === selectedDatasetId) ??
      LAB_DATASETS[0],
    [availableDatasets, selectedDatasetId]
  );

  const originalProfiles = useMemo(
    () => profileColumns(activeDataset.headers, activeDataset.rows),
    [activeDataset]
  );

  const numericHeaders = useMemo(
    () => originalProfiles.filter((p) => p.type === 'numeric').map((p) => p.name),
    [originalProfiles]
  );

  const categoryColumn = useMemo(() => {
    if (
      activeDataset.categoryColumn &&
      activeDataset.headers.includes(activeDataset.categoryColumn)
    ) {
      return activeDataset.categoryColumn;
    }
    return originalProfiles.find((p) => p.type === 'categorical')?.name;
  }, [activeDataset, originalProfiles]);

  const categoryValues = useMemo(() => {
    if (!categoryColumn) return [];
    const set = new Set<string>();
    for (const row of activeDataset.rows) {
      if (!isMissing(row[categoryColumn])) {
        set.add(String(row[categoryColumn]));
      }
    }
    return [...set];
  }, [activeDataset.rows, categoryColumn]);

  const cleanedRows = useMemo(
    () =>
      applyCleaningPreview(
        activeDataset.headers,
        activeDataset.rows,
        cleaningMode,
        originalProfiles
      ),
    [activeDataset, cleaningMode, originalProfiles]
  );

  const visibleRows = useMemo(() => {
    if (!categoryColumn || categoryFilter === 'All') return cleanedRows;
    return cleanedRows.filter(
      (row) => String(row[categoryColumn] ?? '') === categoryFilter
    );
  }, [categoryColumn, categoryFilter, cleanedRows]);

  const visibleProfiles = useMemo(
    () => profileColumns(activeDataset.headers, visibleRows),
    [activeDataset.headers, visibleRows]
  );

  const duplicateCount = useMemo(
    () => countDuplicateRows(activeDataset.headers, visibleRows),
    [activeDataset.headers, visibleRows]
  );

  const xAxis =
    axisOverrides.x && activeDataset.headers.includes(axisOverrides.x)
      ? axisOverrides.x
      : activeDataset.defaultXAxis ?? activeDataset.headers[0] ?? '';

  const yAxis =
    axisOverrides.y && activeDataset.headers.includes(axisOverrides.y)
      ? axisOverrides.y
      : activeDataset.defaultYAxis ?? numericHeaders[0] ?? activeDataset.headers[0] ?? '';

  const statCol =
    axisOverrides.statCol && numericHeaders.includes(axisOverrides.statCol)
      ? axisOverrides.statCol
      : numericHeaders[0] ?? '';

  const corrX =
    axisOverrides.corrX && numericHeaders.includes(axisOverrides.corrX)
      ? axisOverrides.corrX
      : numericHeaders[0] ?? '';

  const corrY =
    axisOverrides.corrY && numericHeaders.includes(axisOverrides.corrY)
      ? axisOverrides.corrY
      : numericHeaders[1] ?? numericHeaders[0] ?? '';

  const insights = useMemo(
    () => computeInsights(visibleRows, visibleProfiles, statCol, categoryColumn),
    [visibleRows, visibleProfiles, statCol, categoryColumn]
  );

  const handleSelectDataset = (id: string) => {
    setSelectedDatasetId(id);
    setCategoryFilter('All');
    setCleaningMode('original');
    setAxisOverrides({});
    if (chartKind === 'cohort' && id !== 'retail-cohort') {
      setChartKind('bar');
    }
  };

  const handleCsvLoaded = (fileName: string, parsed: ParsedLabCsv) => {
    const newDataset: LabDataset = {
      id: 'custom-upload',
      name: `Uploaded: ${fileName}`,
      shortLabel: fileName.slice(0, 22),
      description: 'Local browser-parsed CSV dataset (never sent to a server).',
      isSynthetic: false,
      sourceNotice: `Local CSV upload ("${fileName}") — processed strictly in your browser.`,
      caveat:
        'Statistical summaries and outlier flags reflect only the uploaded CSV records.',
      headers: parsed.headers,
      rows: parsed.rows,
    };
    setCustomDataset(newDataset);
    setSelectedDatasetId('custom-upload');
    setCategoryFilter('All');
    setCleaningMode('original');
    setAxisOverrides({});
    if (chartKind === 'cohort') setChartKind('bar');
  };

  const handleResetAnalysis = () => {
    setCleaningMode('original');
    setCategoryFilter('All');
    setChartKind('bar');
    setOutlierThreshold(2.0);
    setAxisOverrides({});
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl space-y-3">
            <Badge tone="secondary">Phase 04 · Interactive Analytics Lab</Badge>
            <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-5xl">
              Explore Data.{' '}
              <span className="text-gradient-accent">Discover Insights.</span>
            </h1>
            <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              An interactive space to explore datasets, understand analytical
              methods, and experience data-driven problem solving.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={handleResetAnalysis}
          >
            Reset Analysis
          </Button>
        </motion.header>

        {/* Dataset Selector + Upload */}
        <div className="space-y-4">
          <DatasetSelector
            datasets={availableDatasets}
            selectedId={activeDataset.id}
            onSelect={handleSelectDataset}
            hasCustomDataset={Boolean(customDataset)}
          />
          <CSVUploader onLoaded={handleCsvLoaded} />
        </div>

        {/* Synthetic/Caveat Notice */}
        <GlassCard className="flex items-start gap-3 border-[var(--color-secondary)]/30 p-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
          <div className="space-y-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
            <p className="font-semibold text-[var(--color-text)]">
              {activeDataset.sourceNotice}
            </p>
            <p className="text-[var(--color-muted)]">{activeDataset.caveat}</p>
          </div>
        </GlassCard>

        {/* Summary KPI Cards */}
        <DataSummaryCards
          rowCount={visibleRows.length}
          columnProfiles={visibleProfiles}
          duplicateCount={duplicateCount}
        />

        {/* Workspace Navigation Tabs & Category Filter */}
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Analytics lab workspace views"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'charts', label: 'Chart Workspace', icon: BarChart3 },
                { id: 'explorer', label: 'Dataset Explorer', icon: Database },
                { id: 'toolkit', label: 'Analysis Toolkit', icon: Wrench },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors',
                    active
                      ? 'border-[var(--color-primary)]/60 bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                      : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {categoryColumn && categoryValues.length > 0 && (
            <label className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
              <span className="font-mono uppercase">{categoryColumn}</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)] focus:border-[var(--color-secondary)]/60 focus:outline-none"
              >
                <option value="All">All Values</option>
                {categoryValues.map((val) => (
                  <option key={val} value={val}>
                    {val}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        {/* Main Workspace + Live Insights Panel */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="space-y-6 xl:col-span-8">
            {activeTab === 'charts' && (
              <ChartWorkspace
                chartKind={chartKind}
                onChartKindChange={setChartKind}
                headers={activeDataset.headers}
                numericHeaders={numericHeaders}
                xAxis={xAxis}
                yAxis={yAxis}
                onXAxisChange={(x) => setAxisOverrides((prev) => ({ ...prev, x }))}
                onYAxisChange={(y) => setAxisOverrides((prev) => ({ ...prev, y }))}
                rows={visibleRows}
                isSynthetic={activeDataset.isSynthetic}
                sourceNotice={activeDataset.sourceNotice}
                cohortMatrix={activeDataset.cohortMatrix}
              />
            )}

            {activeTab === 'explorer' && (
              <DatasetPreview
                headers={activeDataset.headers}
                rows={visibleRows}
                profiles={visibleProfiles}
                datasetName={activeDataset.shortLabel}
              />
            )}

            {activeTab === 'toolkit' && (
              <div className="space-y-6">
                <StatisticsPanel
                  numericHeaders={numericHeaders}
                  selectedColumn={statCol}
                  onSelectColumn={(col) =>
                    setAxisOverrides((prev) => ({ ...prev, statCol: col }))
                  }
                  rows={visibleRows}
                  cleaningMode={cleaningMode}
                  onCleaningModeChange={setCleaningMode}
                  originalRowCount={activeDataset.rows.length}
                />

                <CorrelationAnalyzer
                  numericHeaders={numericHeaders}
                  colX={corrX}
                  colY={corrY}
                  onColXChange={(col) =>
                    setAxisOverrides((prev) => ({ ...prev, corrX: col }))
                  }
                  onColYChange={(col) =>
                    setAxisOverrides((prev) => ({ ...prev, corrY: col }))
                  }
                  rows={visibleRows}
                />

                <OutlierDetector
                  numericHeaders={numericHeaders}
                  selectedColumn={statCol}
                  onSelectColumn={(col) =>
                    setAxisOverrides((prev) => ({ ...prev, statCol: col }))
                  }
                  threshold={outlierThreshold}
                  onThresholdChange={setOutlierThreshold}
                  rows={visibleRows}
                />
              </div>
            )}
          </div>

          <aside className="xl:col-span-4">
            <div className="xl:sticky xl:top-24">
              <InsightsPanel
                insights={insights}
                isSynthetic={activeDataset.isSynthetic}
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
