import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Badge, Button, GlassCard } from '@/components/ui';
import { ROUTES } from '@/lib/constants';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5 py-16">
      <GlassCard className="max-w-md space-y-5 text-center">
        <Badge tone="primary">404 · Route Not Found</Badge>
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold text-[var(--color-text)]">
            Signal Lost
          </h1>
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            The requested route does not exist on this portfolio.
          </p>
        </div>
        <div className="pt-1">
          <Link to={ROUTES.home}>
            <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Return Home
            </Button>
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
