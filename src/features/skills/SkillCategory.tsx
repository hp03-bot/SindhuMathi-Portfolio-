import type { SkillItem } from '@/data/skills';
import { SkillCard } from './SkillCard';

export interface SkillCategoryProps {
  title: string;
  description: string;
  skills: SkillItem[];
  selectedSkillId: string | null;
  onSelectSkill: (skill: SkillItem) => void;
}

export function SkillCategory({
  title,
  description,
  skills,
  selectedSkillId,
  onSelectSkill,
}: SkillCategoryProps) {
  if (skills.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-display text-xl font-semibold text-[var(--color-text)]">
          {title}
        </h3>
        <p className="text-xs text-[var(--color-muted)]">{description}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, idx) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            index={idx}
            isSelected={selectedSkillId === skill.id}
            onSelect={onSelectSkill}
          />
        ))}
      </div>
    </div>
  );
}
