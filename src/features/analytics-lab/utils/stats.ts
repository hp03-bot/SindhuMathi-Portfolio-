import type {
  CleaningMode,
  ColumnProfile,
  ColumnType,
  CorrelationResult,
  DataRow,
  DescriptiveStats,
  DynamicInsight,
  OutlierRecord,
} from '../types';

export function toNumeric(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(num) ? num : null;
}

export function isMissing(value: string | number | null | undefined): boolean {
  return value === null || value === undefined || String(value).trim() === '';
}

function looksLikeDate(value: string): boolean {
  if (!/\d{4}-\d{2}-\d{2}/.test(value) && !/\d{4}-\d{2}/.test(value)) {
    return false;
  }
  return !Number.isNaN(Date.parse(value));
}

export function profileColumns(headers: string[], rows: DataRow[]): ColumnProfile[] {
  return headers.map((name) => {
    let missingCount = 0;
    const nonEmpty: Array<string | number> = [];
    const uniqueSet = new Set<string>();

    for (const row of rows) {
      const val = row[name];
      if (isMissing(val)) {
        missingCount += 1;
      } else {
        nonEmpty.push(val as string | number);
        uniqueSet.add(String(val));
      }
    }

    let type: ColumnType = 'categorical';
    if (nonEmpty.length > 0) {
      const numericRatio =
        nonEmpty.filter((v) => toNumeric(v) !== null).length / nonEmpty.length;
      const dateRatio =
        nonEmpty.filter((v) => typeof v === 'string' && looksLikeDate(v)).length /
        nonEmpty.length;

      if (numericRatio >= 0.8) {
        type = 'numeric';
      } else if (dateRatio >= 0.8) {
        type = 'date';
      }
    }

    return {
      name,
      type,
      missingCount,
      uniqueCount: uniqueSet.size,
    };
  });
}

export function countDuplicateRows(headers: string[], rows: DataRow[]): number {
  const seen = new Set<string>();
  let duplicates = 0;

  for (const row of rows) {
    const key = headers.map((h) => String(row[h] ?? '')).join('||');
    if (seen.has(key)) {
      duplicates += 1;
    } else {
      seen.add(key);
    }
  }

  return duplicates;
}

export function applyCleaningPreview(
  headers: string[],
  rows: DataRow[],
  mode: CleaningMode,
  profiles: ColumnProfile[]
): DataRow[] {
  if (mode === 'original') return rows;

  if (mode === 'drop-missing') {
    return rows.filter((row) => headers.every((h) => !isMissing(row[h])));
  }

  if (mode === 'dedupe') {
    const seen = new Set<string>();
    return rows.filter((row) => {
      const key = headers.map((h) => String(row[h] ?? '')).join('||');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // fill-mean: non-destructive copy replacing missing numeric cells with column mean
  const means: Record<string, number> = {};
  for (const p of profiles) {
    if (p.type !== 'numeric') continue;
    const nums = rows
      .map((r) => toNumeric(r[p.name]))
      .filter((n): n is number => n !== null);
    if (nums.length > 0) {
      means[p.name] = Number(
        (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)
      );
    }
  }

  return rows.map((row) => {
    const next: DataRow = { ...row };
    for (const p of profiles) {
      if (isMissing(next[p.name]) && p.type === 'numeric' && means[p.name] !== undefined) {
        next[p.name] = means[p.name];
      }
    }
    return next;
  });
}

export function computeDescriptiveStats(
  rows: DataRow[],
  column: string
): DescriptiveStats | null {
  if (!column) return null;
  const nums: number[] = [];
  let missing = 0;

  for (const row of rows) {
    const val = toNumeric(row[column]);
    if (val === null) {
      missing += 1;
    } else {
      nums.push(val);
    }
  }

  if (nums.length === 0) return null;

  const sorted = [...nums].sort((a, b) => a - b);
  const count = sorted.length;
  const sum = sorted.reduce((a, b) => a + b, 0);
  const mean = sum / count;

  const mid = Math.floor(count / 2);
  const median =
    count % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

  const freq = new Map<number, number>();
  let maxFreq = 0;
  let modeVal = sorted[0];
  for (const n of sorted) {
    const f = (freq.get(n) ?? 0) + 1;
    freq.set(n, f);
    if (f > maxFreq) {
      maxFreq = f;
      modeVal = n;
    }
  }

  const min = sorted[0];
  const max = sorted[count - 1];
  const range = max - min;
  const variance =
    sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0) / count;
  const stdDev = Math.sqrt(variance);

  return {
    count,
    missing,
    mean,
    median,
    mode: maxFreq <= 1 ? 'No repeat' : String(modeVal),
    min,
    max,
    range,
    stdDev,
    variance,
  };
}

export function computePearsonCorrelation(
  rows: DataRow[],
  colX: string,
  colY: string
): CorrelationResult {
  const pairs: Array<[number, number]> = [];

  for (const row of rows) {
    const x = toNumeric(row[colX]);
    const y = toNumeric(row[colY]);
    if (x !== null && y !== null) {
      pairs.push([x, y]);
    }
  }

  if (pairs.length < 3) {
    return {
      r: 0,
      pairCount: pairs.length,
      strength: 'insufficient',
      interpretation: 'At least 3 paired numeric rows are needed to calculate Pearson correlation.',
    };
  }

  const n = pairs.length;
  const meanX = pairs.reduce((s, [x]) => s + x, 0) / n;
  const meanY = pairs.reduce((s, [, y]) => s + y, 0) / n;

  let numerator = 0;
  let denomX = 0;
  let denomY = 0;

  for (const [x, y] of pairs) {
    const dx = x - meanX;
    const dy = y - meanY;
    numerator += dx * dy;
    denomX += dx * dx;
    denomY += dy * dy;
  }

  const denom = Math.sqrt(denomX * denomY);
  const r = denom === 0 ? 0 : numerator / denom;

  let strength: CorrelationResult['strength'] = 'weak';
  if (r >= 0.7) strength = 'strong positive';
  else if (r >= 0.35) strength = 'moderate positive';
  else if (r <= -0.7) strength = 'strong negative';
  else if (r <= -0.35) strength = 'moderate negative';

  const interpretation =
    strength === 'weak'
      ? `Weak linear association (r = ${r.toFixed(2)}) between ${colX} and ${colY}. Correlation does not imply causation.`
      : `A ${strength} linear relationship (r = ${r.toFixed(2)}) is observed between ${colX} and ${colY}. Correlation does not prove causation.`;

  return { r, pairCount: n, strength, interpretation };
}

export function detectOutliers(
  rows: DataRow[],
  column: string,
  threshold: number
): { mean: number; stdDev: number; records: OutlierRecord[] } {
  const stats = computeDescriptiveStats(rows, column);
  if (!stats) {
    return { mean: 0, stdDev: 0, records: [] };
  }

  const records: OutlierRecord[] = [];
  rows.forEach((row, idx) => {
    const val = toNumeric(row[column]);
    if (val === null) return;
    const zScore = stats.stdDev === 0 ? 0 : (val - stats.mean) / stats.stdDev;
    records.push({
      index: idx + 1,
      row,
      value: val,
      zScore,
      flagged: Math.abs(zScore) >= threshold,
    });
  });

  return { mean: stats.mean, stdDev: stats.stdDev, records };
}

export function buildHistogram(
  rows: DataRow[],
  column: string,
  bins = 6
): Array<{ range: string; count: number }> {
  const values = rows
    .map((r) => toNumeric(r[column]))
    .filter((v): v is number => v !== null);
  if (values.length === 0) return [];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const width = max === min ? 1 : (max - min) / bins;

  return Array.from({ length: bins }, (_, i) => {
    const low = min + i * width;
    const high = i === bins - 1 ? max + 0.001 : low + width;
    const count = values.filter((v) => v >= low && v < high).length;
    return {
      range: `${Math.round(low)}–${Math.round(high)}`,
      count,
    };
  });
}

export function computeInsights(
  rows: DataRow[],
  profiles: ColumnProfile[],
  numericCol: string,
  categoryCol?: string
): DynamicInsight[] {
  if (rows.length === 0) {
    return [
      {
        id: 'empty',
        label: 'Insufficient Data',
        detail: 'No visible rows match the active filters. Reset filters to recompute insights.',
        tone: 'neutral',
      },
    ];
  }

  const insights: DynamicInsight[] = [];
  const totalMissing = profiles.reduce((sum, p) => sum + p.missingCount, 0);

  insights.push({
    id: 'missing',
    label: 'Data Completeness',
    detail:
      totalMissing === 0
        ? `All ${rows.length} visible rows are complete across ${profiles.length} columns.`
        : `${totalMissing} missing cell(s) detected across the ${rows.length} visible rows.`,
    tone: totalMissing > 0 ? 'primary' : 'secondary',
  });

  if (numericCol) {
    const stats = computeDescriptiveStats(rows, numericCol);
    if (stats) {
      insights.push({
        id: 'spread',
        label: `Distribution of ${numericCol}`,
        detail: `Mean is ${stats.mean.toFixed(2)} with median ${stats.median.toFixed(2)} (range ${stats.min.toFixed(1)} to ${stats.max.toFixed(1)}).`,
        tone: 'neutral',
      });

      const outliers = detectOutliers(rows, numericCol, 2.0);
      const flagged = outliers.records.filter((r) => r.flagged).length;
      if (flagged > 0) {
        insights.push({
          id: 'outliers',
          label: 'Unusual Observations',
          detail: `${flagged} record(s) exceed |Z| ≥ 2.0 in ${numericCol}. Statistical outliers require domain verification.`,
          tone: 'secondary',
        });
      }

      // Simple directional trend from first half vs second half
      if (outliers.records.length >= 6) {
        const half = Math.floor(outliers.records.length / 2);
        const firstAvg =
          outliers.records.slice(0, half).reduce((s, r) => s + r.value, 0) / half;
        const secondAvg =
          outliers.records.slice(half).reduce((s, r) => s + r.value, 0) /
          (outliers.records.length - half);
        const direction =
          secondAvg > firstAvg * 1.03
            ? 'upward'
            : secondAvg < firstAvg * 0.97
              ? 'downward'
              : 'relatively flat';
        insights.push({
          id: 'trend',
          label: 'Directional Trend',
          detail: `Comparing the first half to the second half of visible rows suggests a ${direction} shift in ${numericCol}.`,
          tone: 'primary',
        });
      }
    }
  }

  if (categoryCol && numericCol) {
    const totals = new Map<string, number>();
    for (const row of rows) {
      const cat = isMissing(row[categoryCol]) ? 'Missing' : String(row[categoryCol]);
      const val = toNumeric(row[numericCol]);
      if (val !== null) {
        totals.set(cat, (totals.get(cat) ?? 0) + val);
      }
    }
    const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]);
    if (entries.length >= 2) {
      const top = entries[0];
      const low = entries[entries.length - 1];
      insights.push({
        id: 'categories',
        label: 'Category Comparison',
        detail: `Highest total ${numericCol}: "${top[0]}" (${top[1].toFixed(1)}). Lowest: "${low[0]}" (${low[1].toFixed(1)}).`,
        tone: 'secondary',
      });
    }
  }

  return insights;
}
