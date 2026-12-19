import type { DataRow } from '../types';

export interface ParsedLabCsv {
  headers: string[];
  rows: DataRow[];
}

const MAX_ROWS = 2000;

/**
 * Splits a single CSV line supporting RFC-4180 quoted values and escaped quotes ("").
 */
function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];

    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }

  result.push(current.trim());
  return result;
}

function coerceCell(raw: string): string | number | null {
  if (raw === '' || raw.toLowerCase() === 'null' || raw.toLowerCase() === 'na') {
    return null;
  }
  const num = Number(raw);
  if (Number.isFinite(num) && /^-?\d+(\.\d+)?$/.test(raw)) {
    return num;
  }
  return raw;
}

/**
 * Parses CSV text locally in the browser with strict validation.
 */
export function parseLabCsv(text: string): ParsedLabCsv {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('The uploaded CSV file is empty.');
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }

  const rawHeaders = splitCsvLine(lines[0]);
  if (rawHeaders.length === 0 || rawHeaders.every((h) => h.length === 0)) {
    throw new Error('CSV header row contains no valid column names.');
  }

  const headers = rawHeaders.map((h, i) => (h.length > 0 ? h : `Column_${i + 1}`));
  const dataLines = lines.slice(1, MAX_ROWS + 1);

  const rows: DataRow[] = dataLines.map((line) => {
    const cells = splitCsvLine(line);
    const record: DataRow = {};
    headers.forEach((header, idx) => {
      record[header] = coerceCell(cells[idx] ?? '');
    });
    return record;
  });

  return { headers, rows };
}

/**
 * Serializes rows into downloadable CSV text.
 */
export function serializeToCsv(headers: string[], rows: DataRow[]): string {
  const escape = (val: string | number | null | undefined) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headLine = headers.map(escape).join(',');
  const bodyLines = rows.map((row) =>
    headers.map((h) => escape(row[h])).join(',')
  );

  return [headLine, ...bodyLines].join('\n');
}
