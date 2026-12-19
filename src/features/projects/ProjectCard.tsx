import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, GlassCard } from '@/components/ui';
import type { ProjectItem, ProjectVisualKey } from '@/data/projects';

function ProjectVisual({ visualKey }: { visualKey: ProjectVisualKey }) {
  if (visualKey === 'fraud') {
    return (
      <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(22,163,106,0.48), transparent 58%)',
          }}
        />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-[var(--color-muted)]">
          <span>TRANSACTION DISTRIBUTION</span>
          <span className="text-[var(--color-gold)]">ILLUSTRATIVE</span>
        </div>
        <svg viewBox="0 0 320 120" className="relative h-32 w-full">
          <line
            x1="16"
            y1="100"
            x2="304"
            y2="100"
            stroke="var(--color-border-strong)"
            strokeWidth="1"
          />
          <path
            d="M20 100 C68 100, 92 20, 146 20 C200 20, 214 100, 256 100"
            fill="rgba(22, 163, 106, 0.2)"
            stroke="#16A36A"
            strokeWidth="2.2"
          />
          <line
            x1="226"
            y1="14"
            x2="226"
            y2="102"
            stroke="#E9B949"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="272" cy="82" r="5" fill="#FF8066" />
          <circle
            cx="272"
            cy="82"
            r="12"
            fill="none"
            stroke="#FF8066"
            strokeWidth="1"
            opacity="0.5"
          />
          <circle cx="290" cy="68" r="4" fill="#FF8066" opacity="0.85" />
          <text
            x="232"
            y="26"
            fill="#E9B949"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            Z-THRESHOLD
          </text>
        </svg>
      </div>
    );
  }

  if (visualKey === 'agriculture') {
    return (
      <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(circle at 22% 78%, rgba(85,214,190,0.4), transparent 58%)',
          }}
        />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-[var(--color-muted)]">
          <span>TOMATO PRICE TREND</span>
          <span className="text-[var(--color-gold)]">7-DAY HORIZON</span>
        </div>
        <svg viewBox="0 0 320 120" className="relative h-32 w-full">
          {[24, 50, 76, 100].map((y) => (
            <line
              key={y}
              x1="16"
              y1={y}
              x2="304"
              y2={y}
              stroke="var(--color-border)"
              strokeWidth="1"
            />
          ))}
          <path
            d="M20 84 L54 74 L88 80 L122 60 L156 66 L190 48"
            fill="none"
            stroke="#B8F2D0"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M190 48 L300 26 L300 56 Z"
            fill="rgba(233, 185, 73, 0.18)"
          />
          <path
            d="M190 48 L300 40"
            fill="none"
            stroke="#E9B949"
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <circle cx="190" cy="48" r="4.5" fill="#16A36A" />
          <text
            x="206"
            y="22"
            fill="#E9B949"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            LINEAR FORECAST
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(22,163,106,0.42), transparent 60%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono text-[10px] text-[var(--color-muted)]">
        <span>CUSTOMER COHORT MATRIX</span>
        <span className="text-[var(--color-secondary)]">ILLUSTRATIVE</span>
      </div>
      <div className="relative my-auto grid grid-cols-6 gap-2 px-1">
        {[
          0.92, 0.72, 0.56, 0.42, 0.34, 0.28,
          0.88, 0.64, 0.48, 0.36, 0.26, 0.14,
          0.84, 0.58, 0.44, 0.3, 0.16, 0.08,
          0.78, 0.52, 0.36, 0.18, 0.08, 0.04,
        ].map((intensity, i) => (
          <span
            key={i}
            className="h-5 rounded-md border border-[#F6F1E6]/10"
            style={{
              backgroundColor:
                i % 3 === 0
                  ? `rgba(85, 214, 190, ${intensity * 0.85})`
                  : `rgba(22, 163, 106, ${intensity * 0.9})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay: shouldReduceMotion ? 0 : index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <GlassCard
        interactive
        sheen
        glow={index % 2 === 0 ? 'primary' : 'secondary'}
        className="flex h-full flex-col gap-5 p-5"
      >
        <ProjectVisual visualKey={project.visualKey} />

        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.1em] text-[var(--color-secondary)]">
            PROJECT {project.number}
          </span>
          <Badge tone="neutral">{project.domainLabel}</Badge>
        </div>

        <div className="flex-1 space-y-2.5">
          <h3 className="font-display text-xl leading-snug font-semibold text-[var(--color-text)]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} tone="neutral">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="border-t border-[var(--color-border)] pt-4">
          <Link to={project.route} className="inline-flex w-full">
            <Button
              variant="outline"
              size="md"
              className="w-full"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Explore Case Study & Lab
            </Button>
          </Link>
        </div>
      </GlassCard>
    </motion.div>
  );
}
