import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { Button } from '@/components/ui';

export interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Displays an honest notice when no real resume PDF has been attached yet.
 */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface relative w-full max-w-md rounded-[22px] p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <FileText className="h-5 w-5" />
            </div>

            <h2
              id="resume-modal-title"
              className="mt-4 font-display text-xl font-semibold text-[var(--color-text)]"
            >
              Resume PDF Not Attached Yet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              To enable direct PDF downloads and live browser preview without a
              broken link, place the verified resume file at{' '}
              <code className="rounded bg-[var(--color-border)] px-1.5 py-0.5 text-xs text-[var(--color-text)]">
                public/resume/Sindhumathi_K_Resume.pdf
              </code>{' '}
              and refresh the page.
            </p>

            <div className="mt-6 flex justify-end">
              <Button variant="primary" size="sm" onClick={onClose}>
                Got it
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
