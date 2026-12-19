import { projects } from '@/data/projects';
import { FraudDetection } from '@/features/analytics-lab/FraudDetection';
import { CaseStudyLayout } from '@/features/projects/CaseStudyLayout';
import { NotFoundPage } from './NotFoundPage';

export function FraudDetectionPage() {
  const project = projects.find(
    (item) => item.slug === 'credit-card-fraud-detection'
  );
  if (!project) return <NotFoundPage />;

  return (
    <CaseStudyLayout project={project} labContent={<FraudDetection />} />
  );
}
