import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { personalProfile } from '@/data/personal';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useTheme } from '@/hooks/useTheme';
import { PORTFOLIO_NAV_ITEMS, ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';

export interface NavbarProps {
  onResumeClick: () => void;
}

export function Navbar({ onResumeClick }: NavbarProps) {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const sectionIds = useMemo(
    () => PORTFOLIO_NAV_ITEMS.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (isDesktop && menuOpen) setMenuOpen(false);
  }, [isDesktop, menuOpen]);

  const handleNavClick = (sectionId: string, route?: string) => {
    setMenuOpen(false);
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

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-b border-[var(--color-border)] bg-[var(--color-nav-bg)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent backdrop-blur-sm'
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-3 text-left focus-visible:rounded-lg cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] font-mono text-xs font-semibold text-[var(--color-text)] shadow-[0_0_24px_-10px_rgba(22,163,106,0.8)] transition-transform duration-300 group-hover:scale-105"
          >
            {personalProfile.monogram}
          </span>
          <span className="font-display text-sm font-semibold tracking-[0.04em] text-[var(--color-text)] uppercase">
            {personalProfile.displayName}
          </span>
        </button>

        {/* Desktop navigation */}
        {isDesktop && (
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-glass)] px-2 py-1.5 backdrop-blur-lg"
          >
            {PORTFOLIO_NAV_ITEMS.map((item) => {
              const isActive = item.route
                ? location.pathname === item.route
                : location.pathname === ROUTES.home && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id, item.route)}
                  className={cn(
                    'relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200',
                    isActive
                      ? 'text-[var(--color-text)]'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-glass)] text-[var(--color-text-secondary)] backdrop-blur-md transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {isDesktop ? (
            <>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Download className="h-3.5 w-3.5" />}
                onClick={onResumeClick}
              >
                Resume
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleNavClick('contact')}
              >
                Let&apos;s Connect
              </Button>
            </>
          ) : (
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-glass)] text-[var(--color-text)] backdrop-blur-md transition-colors hover:border-[var(--color-border-strong)]"
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {!isDesktop && menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-nav-bg)] backdrop-blur-xl"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {PORTFOLIO_NAV_ITEMS.map((item) => {
                const isActive = item.route
                  ? location.pathname === item.route
                  : location.pathname === ROUTES.home && activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id, item.route)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] hover:text-[var(--color-text)]'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-secondary)]" />
                    )}
                  </button>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--color-border)] pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Download className="h-3.5 w-3.5" />}
                  onClick={() => {
                    setMenuOpen(false);
                    onResumeClick();
                  }}
                >
                  Resume
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleNavClick('contact')}
                >
                  Let&apos;s Connect
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
