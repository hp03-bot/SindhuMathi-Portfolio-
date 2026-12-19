import { useRef, useState } from 'react';
import { CheckCircle2, Lock, Upload } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';
import { parseLabCsv, type ParsedLabCsv } from '../utils/csvParser';
import { ErrorState } from './ErrorState';

export interface CSVUploaderProps {
  onLoaded: (fileName: string, parsed: ParsedLabCsv) => void;
}

const MAX_BYTES = 2 * 1024 * 1024;

export function CSVUploader({ onLoaded }: CSVUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const processFile = (file: File) => {
    setError('');
    setSuccess('');

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Invalid file type. Please upload a .csv file.');
      return;
    }

    if (file.size === 0) {
      setError('The selected file is empty.');
      return;
    }

    if (file.size > MAX_BYTES) {
      setError('File exceeds the 2 MB browser-only upload limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseLabCsv(String(reader.result ?? ''));
        onLoaded(file.name, parsed);
        setSuccess(`Loaded ${parsed.rows.length} rows × ${parsed.headers.length} columns from "${file.name}".`);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Unable to parse CSV content.'
        );
      }
    };
    reader.onerror = () => setError('Could not read the selected file.');
    reader.readAsText(file);
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          const file = event.dataTransfer.files?.[0];
          if (file) processFile(file);
        }}
        className={cn(
          'flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed p-5 transition-colors sm:flex-row',
          dragging
            ? 'border-[var(--color-secondary)] bg-[var(--color-secondary-soft)]'
            : 'border-[var(--color-border-strong)] bg-[var(--color-bg-secondary)]/55'
        )}
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <Upload className="h-4 w-4" />
          </span>
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-[var(--color-text)]">
              Drag &amp; drop a CSV file, or browse locally
            </p>
            <p className="flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
              <Lock className="h-3 w-3 shrink-0 text-[var(--color-secondary)]" />
              Processed strictly in your browser. Files are never uploaded or
              stored on any server.
            </p>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) processFile(file);
            event.target.value = '';
          }}
          className="sr-only"
          aria-label="Choose CSV file"
        />

        <Button
          variant="outline"
          size="sm"
          onClick={() => inputRef.current?.click()}
        >
          Browse CSV
        </Button>
      </div>

      {error && <ErrorState message={error} />}
      {success && !error && (
        <div className="flex items-center gap-2 rounded-xl border border-[var(--color-secondary)]/30 bg-[var(--color-secondary-soft)] px-4 py-2.5 text-xs text-[var(--color-secondary)]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}
    </div>
  );
}
