export type DataRow = Record<string, string | number | null>;

export type ColumnType = 'numeric' | 'date' | 'categorical';

export interface ColumnProfile {
  name: string;
  type: ColumnType;
  missingCount: number;
  uniqueCount: number;
}

export interface CohortRow {
  cohort: string;
  periods: Array<number | null>;
}

export interface LabDataset {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  isSynthetic: boolean;
  sourceNotice: string;
  caveat: string;
  headers: string[];
  rows: DataRow[];
  defaultXAxis?: string;
  defaultYAxis?: string;
  categoryColumn?: string;
  cohortMatrix?: CohortRow[];
}

export type CleaningMode = 'original' | 'drop-missing' | 'fill-mean' | 'dedupe';

export type ChartKind =
  | 'bar'
  | 'line'
  | 'area'
  | 'pie'
  | 'scatter'
  | 'histogram'
  | 'correlation'
  | 'cohort';

export interface DescriptiveStats {
  count: number;
  missing: number;
  mean: number;
  median: number;
  mode: string;
  min: number;
  max: number;
  range: number;
  stdDev: number;
  variance: number;
}

export interface CorrelationResult {
  r: number;
  pairCount: number;
  strength: 'strong positive' | 'moderate positive' | 'weak' | 'moderate negative' | 'strong negative' | 'insufficient';
  interpretation: string;
}

export interface OutlierRecord {
  index: number;
  row: DataRow;
  value: number;
  zScore: number;
  flagged: boolean;
}

export interface DynamicInsight {
  id: string;
  label: string;
  detail: string;
  tone: 'primary' | 'secondary' | 'neutral';
}
