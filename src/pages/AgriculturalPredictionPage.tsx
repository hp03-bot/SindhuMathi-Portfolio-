import { projects } from '@/data/projects';
import { AgriculturalPrediction } from '@/features/analytics-lab/AgriculturalPrediction';
import { CaseStudyLayout } from '@/features/projects/CaseStudyLayout';
import { NotFoundPage } from './NotFoundPage';

export function AgriculturalPredictionPage() {
  const project = projects.find(
    (item) => item.slug === 'agricultural-price-prediction'
  );
  if (!project) return <NotFoundPage />;

  return (
    <CaseStudyLayout
      project={project}
      labContent={<AgriculturalPrediction />}
    />
  );
}
