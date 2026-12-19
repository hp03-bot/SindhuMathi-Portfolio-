import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Upload } from 'lucide-react';
import { Button } from '@/components/ui';

export interface ParsedCsvData {
  fileName: string;
  headers: string[];
  rows: Record<string, string>[];
}

export interface DataUploaderProps {
  onDataLoaded: (data: ParsedCsvData) => void;
  onReset: () => void;
  isCustomData: boolean;
  helperText?: string;
}

const MAX_ROWS = 500;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB browser safety cap

function parseCsvText(text: string): { headers: string[]; rows: Record<string, string>[] } {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }

  const headers = lines[0]
    .split(',')
    .map((h) => h.trim().replace(/^"|"$/g, ''));

  if (headers.length === 0 || headers.some((h) => h.length === 0)) {
    throw new Error('CSV header row contains empty column names.');
  }

  const rows = lines.slice(1, MAX_ROWS + 1).map((line) => {
    const values = line
      .split(',')
      .map((cell) => cell.trim().replace(/^"|"$/g, ''));
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = values[index] ?? '';
    });
    return record;
  });

  return { headers, rows };
}

export function DataUploader({
  onDataLoaded,
  onReset,
  isCustomData,
  helperText = 'Upload a local CSV file with at least one numeric amount column (parsed strictly in your browser).',
}: DataUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string>('');
  const [status, setStatus] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');
    setStatus('');

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please select a valid .csv file.');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setError('File exceeds the 2 MB browser preview limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const content = String(reader.result ?? '');
        const parsed = parseCsvText(content);
        onDataLoaded({
          fileName: file.name,
          headers: parsed.headers,
          rows: parsed.rows,
        });
        setStatus(`Loaded ${parsed.rows.length} rows from "${file.name}".`);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Unable to parse CSV file.'
        );
      }
    };
    reader.onerror = () => {
      setError('Failed to read the selected file.');
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]/50 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[var(--color-text)]">
            Explore Your Own CSV Dataset
          </p>
          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
            {helperText}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Upload CSV dataset"
          />
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Upload className="h-3.5 w-3.5" />}
            onClick={() => inputRef.current?.click()}
          >
            Upload CSV
          </Button>
          {isCustomData && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => {
                setError('');
                setStatus('');
                onReset();
              }}
            >
              Reset Demo
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {status && !error && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] px-3 py-2 text-xs text-[var(--color-secondary)]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{status}</span>
        </div>
      )}
    </div>
  );
}
