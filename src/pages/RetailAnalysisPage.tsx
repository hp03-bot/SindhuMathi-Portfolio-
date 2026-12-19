import { projects } from '@/data/projects';
import { RetailDashboard } from '@/features/analytics-lab/RetailDashboard';
import { CaseStudyLayout } from '@/features/projects/CaseStudyLayout';
import { NotFoundPage } from './NotFoundPage';

export function RetailAnalysisPage() {
  const project = projects.find(
    (item) => item.slug === 'retail-sales-analysis'
  );
  if (!project) return <NotFoundPage />;

  return (
    <CaseStudyLayout project={project} labContent={<RetailDashboard />} />
  );
}
