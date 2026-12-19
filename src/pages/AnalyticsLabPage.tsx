import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnalyticsLabLayout } from '@/features/analytics-lab/lab/AnalyticsLabLayout';

export function AnalyticsLabPage() {
  const [searchParams] = useSearchParams();
  const initialDatasetId = searchParams.get('dataset') ?? undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return <AnalyticsLabLayout initialDatasetId={initialDatasetId} />;
}
