import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, GlassCard, MagneticButton } from '@/components/ui';
import { personalProfile } from '@/data/personal';
import { skillItems } from '@/data/skills';

export interface ResumeSectionProps {
  onResumeClick: () => void;
}

type PdfCheckState = 'checking' | 'available' | 'missing';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ResumeSection({ onResumeClick }: ResumeSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [pdfStatus, setPdfStatus] = useState<PdfCheckState>('checking');
  const [fileSizeLabel, setFileSizeLabel] = useState<string>('');
  const [downloaded, setDownloaded] = useState(false);

  const resumeUrl = personalProfile.resumeUrl;
  const resumeListedSkills = skillItems.filter((s) => s.source === 'resume');

  useEffect(() => {
    if (!resumeUrl) {
      setPdfStatus('missing');
      return;
    }

    let cancelled = false;
    fetch(resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') ?? '';
        const isPdf = res.ok && contentType.includes('pdf');
        if (isPdf) {
          const length = Number(res.headers.get('content-length') ?? 0);
          if (length > 0) setFileSizeLabel(formatBytes(length));
          setPdfStatus('available');
        } else {
          setPdfStatus('missing');
        }
      })
      .catch(() => {
        if (!cancelled) setPdfStatus('missing');
      });

    return () => {
      cancelled = true;
    };
  }, [resumeUrl]);

  const handleDownload = () => {
    if (pdfStatus === 'available' && resumeUrl) {
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = 'Sindhumathi_K_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2600);
      return;
    }
    onResumeClick();
  };

  return (
    <section
      id="resume"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="section-rule mb-16 sm:mb-20" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: File Info & Actions */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-gold)] uppercase">
                Resume &amp; Credentials
              </p>
              <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--color-text)] sm:text-4xl">
                Curriculum <span className="text-gradient-accent">Vitae.</span>
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                Download the latest verified PDF resume directly or preview it
                in a new browser tab.
              </p>
            </div>

            <GlassCard sheen glow="primary" className="space-y-5 p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-primary-bright)]/35 bg-[var(--color-primary-soft)] text-[var(--color-primary-bright)]">
                  <FileText className="h-6 w-6" />
                </span>
                <div className="min-w-0 space-y-1">
                  <p className="truncate font-display text-base font-semibold text-[var(--color-text)]">
                    Sindhumathi_K_Resume.pdf
                  </p>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--color-muted)]">
                    <span>PDF Document</span>
                    {fileSizeLabel && <span>· {fileSizeLabel}</span>}
                    <Badge
                      tone={pdfStatus === 'available' ? 'primary' : 'neutral'}
                    >
                      {pdfStatus === 'available'
                        ? 'Ready'
                        : pdfStatus === 'checking'
                          ? 'Checking'
                          : 'Placeholder'}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                    leftIcon={
                      downloaded ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )
                    }
                    onClick={handleDownload}
                  >
                    {downloaded ? 'Downloaded!' : 'Download Resume'}
                  </Button>
                </MagneticButton>

                {pdfStatus === 'available' ? (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full sm:w-auto"
                  >
                    <Button
                      variant="outline"
                      size="md"
                      className="w-full sm:w-auto"
                      rightIcon={<ExternalLink className="h-4 w-4" />}
                    >
                      Open Resume
                    </Button>
                  </a>
                ) : (
                  <Button
                    variant="outline"
                    size="md"
                    className="w-full sm:w-auto"
                    rightIcon={<ExternalLink className="h-4 w-4" />}
                    onClick={onResumeClick}
                  >
                    Open Resume
                  </Button>
                )}
              </div>
            </GlassCard>

            {/* Quick Verified Snapshot */}
            <GlassCard className="space-y-3 p-5">
              <div className="flex items-center gap-2 text-[var(--color-secondary)]">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-[11px] tracking-[0.08em] uppercase">
                  Verified Resume Toolkit
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {resumeListedSkills.map((skill) => (
                  <Badge key={skill.id} tone="neutral">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Live PDF Preview or Honest Placeholder */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7"
          >
            <GlassCard className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 px-5 py-3">
                <span className="font-mono text-[11px] text-[var(--color-muted)]">
                  Document Preview
                </span>
                <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--color-secondary)] uppercase">
                  {pdfStatus === 'available'
                    ? 'Live Embedded PDF'
                    : 'Awaiting PDF File'}
                </span>
              </div>

              {pdfStatus === 'available' ? (
                <iframe
                  src={`${resumeUrl}#toolbar=0&view=FitH`}
                  title="Sindhumathi K Resume PDF Preview"
                  className="h-[460px] w-full bg-[var(--color-bg-secondary)]"
                />
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center gap-4 px-6 py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-secondary)]">
                    <FolderOpen className="h-6 w-6" />
                  </span>
                  <div className="max-w-md space-y-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
                      Resume PDF Placeholder
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                      No fake resume content is displayed. Drop your verified
                      PDF into{' '}
                      <code className="rounded bg-[var(--color-border)] px-1.5 py-0.5 font-mono text-xs text-[var(--color-text)]">
                        public/resume/Sindhumathi_K_Resume.pdf
                      </code>{' '}
                      to activate direct downloads and live preview
                      automatically.
                    </p>
                  </div>
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
