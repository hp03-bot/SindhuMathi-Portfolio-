import { Download } from 'lucide-react';
import { Button } from '@/components/ui';
import type { DataRow } from '../types';
import { serializeToCsv } from '../utils/csvParser';

export interface ExportButtonProps {
  headers: string[];
  rows: DataRow[];
  fileName?: string;
  label?: string;
}

export function ExportButton({
  headers,
  rows,
  fileName = 'analytics-lab-export.csv',
  label = 'Export CSV',
}: ExportButtonProps) {
  const handleExport = () => {
    if (rows.length === 0 || headers.length === 0) return;
    const csv = serializeToCsv(headers, rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={rows.length === 0}
      leftIcon={<Download className="h-3.5 w-3.5" />}
      onClick={handleExport}
    >
      {label}
    </Button>
  );
}
