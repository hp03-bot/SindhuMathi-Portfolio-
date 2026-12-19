import { useMemo, useState } from 'react';
import { Columns2 } from 'lucide-react';
import { Button } from '@/components/ui';
import { projects } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectComparison } from './ProjectComparison';
import {
  ProjectFilters,
  type ProjectFilterValue,
} from './ProjectFilters';

export interface ProjectGalleryProps {
  defaultShowComparison?: boolean;
}

export function ProjectGallery({
  defaultShowComparison = false,
}: ProjectGalleryProps) {
  const [filter, setFilter] = useState<ProjectFilterValue>('all');
  const [showComparison, setShowComparison] = useState<boolean>(
    defaultShowComparison
  );

  const visibleProjects = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((item) => item.domain === filter),
    [filter]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ProjectFilters selected={filter} onChange={setFilter} />
        <Button
          variant={showComparison ? 'secondary' : 'outline'}
          size="sm"
          leftIcon={<Columns2 className="h-3.5 w-3.5" />}
          onClick={() => setShowComparison((prev) => !prev)}
        >
          {showComparison ? 'Hide Comparison' : 'Compare Approaches'}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>

      {showComparison && <ProjectComparison />}
    </div>
  );
}
