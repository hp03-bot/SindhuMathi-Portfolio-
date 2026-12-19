import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { personalProfile } from '@/data/personal';
import { PORTFOLIO_NAV_ITEMS, ROUTES } from '@/lib/constants';
import { Button, MagneticButton } from '@/components/ui';

export interface FooterProps {
  onResumeClick: () => void;
}

export function Footer({ onResumeClick }: FooterProps) {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollTo = (sectionId: string, route?: string) => {
    if (route) {
      navigate(route);
      return;
    }
    if (location.pathname !== ROUTES.home) {
      navigate(ROUTES.home);
      window.setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const linkedIn = personalProfile.socialLinks.find(
    (s) => s.platform === 'linkedin'
  );
  const gitHub = personalProfile.socialLinks.find(
    (s) => s.platform === 'github'
  );

  return (
    <footer className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-6 lg:px-8">
        {/* Cinematic headline band */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-secondary)] uppercase">
              Contact & Collaboration
            </p>
            <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              LET&apos;S TURN DATA
              <br />
              INTO{' '}
              <span className="text-gradient-accent">
                SOMETHING MEANINGFUL.
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {personalProfile.careerDirection}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <MagneticButton>
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Download className="h-4 w-4" />}
                onClick={onResumeClick}
              >
                Download Resume
              </Button>
            </MagneticButton>
            {personalProfile.email && (
              <a href={`mailto:${personalProfile.email}`}>
                <Button
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Email Me
                </Button>
              </a>
            )}
          </div>
        </div>

        {/* Contact details & shortcuts */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--color-border)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
              Direct Contact
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-[var(--color-text-secondary)]">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                {personalProfile.email ? (
                  <a
                    href={`mailto:${personalProfile.email}`}
                    className="transition-colors hover:text-[var(--color-text)]"
                  >
                    {personalProfile.email}
                  </a>
                ) : (
                  <span className="text-[var(--color-muted)]">
                    Email pending resume attachment
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2.5 text-[var(--color-text-secondary)]">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                {personalProfile.phone ? (
                  <a
                    href={`tel:${personalProfile.phone}`}
                    className="transition-colors hover:text-[var(--color-text)]"
                  >
                    {personalProfile.phone}
                  </a>
                ) : (
                  <span className="text-[var(--color-muted)]">
                    Phone pending resume attachment
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
              Social Profiles
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <Linkedin className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                {linkedIn ? (
                  <a
                    href={linkedIn.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
                  >
                    LinkedIn
                  </a>
                ) : (
                  <span className="text-[var(--color-muted)]">
                    LinkedIn (URL not provided yet)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2.5">
                <Github className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                {gitHub ? (
                  <a
                    href={gitHub.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
                  >
                    GitHub
                  </a>
                ) : (
                  <span className="text-[var(--color-muted)]">
                    GitHub (URL not provided yet)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3 sm:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
              {PORTFOLIO_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id, item.route)}
                  className="w-fit cursor-pointer text-left text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--color-muted)]">
            © {year} {personalProfile.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-[0.04em] text-[var(--color-muted)]">
            DATA ANALYST PORTFOLIO · PHASE 02
          </p>
        </div>
      </div>
    </footer>
  );
}
