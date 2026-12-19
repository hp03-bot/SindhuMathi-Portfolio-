import { type FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Archive,
  CheckCheck,
  Eye,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Badge, Button, GlassCard } from '@/components/ui';
import {
  CHART_COLORS,
  CHART_PIE_PALETTE,
  CHART_TOOLTIP_STYLE,
} from '@/features/analytics-lab/chartTheme';

type InquiryStatus = 'new' | 'read' | 'replied' | 'archived';

interface InquiryRecord {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
}

interface AnalyticsData {
  total: number;
  thisMonth: number;
  unread: number;
  read: number;
  replied: number;
  archived: number;
  statusDistribution: Array<{ status: string; count: number }>;
  monthlyTrend: Array<{ month: string; count: number }>;
}

const STATUS_BADGE: Record<InquiryStatus, 'primary' | 'secondary' | 'neutral'> = {
  new: 'secondary',
  read: 'neutral',
  replied: 'primary',
  archived: 'neutral',
};

export function AdminPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginPending, setLoginPending] = useState(false);

  // Dashboard state
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [selected, setSelected] = useState<InquiryRecord | null>(null);
  const [dataError, setDataError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const loadDashboard = useCallback(async () => {
    setDataError('');
    try {
      const params = new URLSearchParams({
        search,
        status: statusFilter,
        sort: sortOrder,
      });
      const [inqRes, anaRes] = await Promise.all([
        fetch(`/api/admin/inquiries?${params.toString()}`, {
          credentials: 'include',
        }),
        fetch('/api/admin/analytics', { credentials: 'include' }),
      ]);

      if (inqRes.status === 401 || anaRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (!inqRes.ok || !anaRes.ok) {
        setDataError('Failed to load dashboard data from the server.');
        return;
      }

      const inqJson = await inqRes.json();
      const anaJson = await anaRes.json();
      setInquiries(inqJson.inquiries ?? []);
      setAnalytics(anaJson);
    } catch {
      setDataError('Could not connect to backend API (`npm run server`).');
    }
  }, [search, sortOrder, statusFilter]);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/me', { credentials: 'include' })
      .then(async (res) => {
        if (!active) return;
        if (res.ok) {
          const data = await res.json();
          setAuthenticated(true);
          setAdminEmail(data?.admin?.email ?? '');
        }
      })
      .catch(() => {
        if (active) setAuthenticated(false);
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadDashboard();
    }
  }, [authenticated, loadDashboard]);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setLoginError('');
    setLoginPending(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoginError(data?.error || 'Login failed.');
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data?.admin?.email ?? loginEmail);
      setLoginPassword('');
    } catch {
      setLoginError('Backend server unreachable. Run `npm run server` first.');
    } finally {
      setLoginPending(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
      credentials: 'include',
    }).catch(() => {});
    setAuthenticated(false);
    setAdminEmail('');
    setSelected(null);
    setInquiries([]);
    setAnalytics(null);
  };

  const handleUpdateStatus = async (id: number, status: InquiryStatus) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      if (selected?.id === id) setSelected(data.inquiry);
      loadDashboard();
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      if (selected?.id === id) setSelected(null);
      setConfirmDeleteId(null);
      loadDashboard();
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-5">
        <p className="font-mono text-sm text-[var(--color-muted)]">
          Checking admin session…
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center px-5 py-16">
        <GlassCard sheen glow="primary" className="w-full max-w-md space-y-6 p-7">
          <div className="space-y-2 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-primary-bright)]/35 bg-[var(--color-primary-soft)] text-[var(--color-primary-bright)]">
              <Lock className="h-5 w-5" />
            </span>
            <h1 className="font-display text-2xl font-semibold text-[var(--color-text)]">
              Admin Sign In
            </h1>
            <p className="text-xs leading-relaxed text-[var(--color-muted)]">
              Protected dashboard. Credentials are verified strictly on the
              server using scrypt hashing and HttpOnly session cookies.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 text-sm text-[var(--color-text)] focus:border-[var(--color-primary-bright)] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block font-mono text-[11px] text-[var(--color-muted)] uppercase"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-4 text-sm text-[var(--color-text)] focus:border-[var(--color-primary-bright)] focus:outline-none"
              />
            </div>

            {loginError && (
              <p role="alert" className="text-xs text-[#FF8066]">
                {loginError}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loginPending}
              className="w-full"
            >
              Sign In
            </Button>
          </form>
        </GlassCard>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[var(--color-lime)]" />
              <span className="font-mono text-xs text-[var(--color-secondary)] uppercase">
                Protected Admin Dashboard
              </span>
            </div>
            <h1 className="font-display text-3xl font-semibold text-[var(--color-text)]">
              Inquiry Management
            </h1>
            {adminEmail && (
              <p className="font-mono text-xs text-[var(--color-muted)]">
                Signed in as {adminEmail}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={loadDashboard}
            >
              Refresh
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<LogOut className="h-3.5 w-3.5" />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>

        {dataError && (
          <div
            role="alert"
            className="rounded-xl border border-[#FF8066]/40 bg-[#FF8066]/10 px-4 py-3 text-xs text-[#FF8066]"
          >
            {dataError}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Total Inquiries', value: analytics?.total ?? 0, color: 'var(--color-text)' },
            { label: 'This Month', value: analytics?.thisMonth ?? 0, color: 'var(--color-secondary)' },
            { label: 'Unread (New)', value: analytics?.unread ?? 0, color: 'var(--color-gold)' },
            { label: 'Replied', value: analytics?.replied ?? 0, color: 'var(--color-primary-bright)' },
          ].map((kpi) => (
            <GlassCard key={kpi.label} className="p-5">
              <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--color-muted)] uppercase">
                {kpi.label}
              </p>
              <p
                className="mt-2 font-display text-3xl font-semibold"
                style={{ color: kpi.color }}
              >
                {kpi.value}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* Real DB Analytics Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard className="space-y-4 p-5">
            <h2 className="font-display text-base font-semibold text-[var(--color-text)]">
              Inquiry Trend (Monthly)
            </h2>
            <div className="h-56 w-full">
              {analytics && analytics.monthlyTrend.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.monthlyTrend}>
                    <CartesianGrid stroke={CHART_COLORS.grid} strokeDasharray="3 3" />
                    <XAxis dataKey="month" stroke={CHART_COLORS.muted} fontSize={11} />
                    <YAxis allowDecimals={false} stroke={CHART_COLORS.muted} fontSize={11} />
                    <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                    <Bar dataKey="count" fill={CHART_COLORS.primary} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-[var(--color-muted)]">
                  No stored inquiries yet.
                </div>
              )}
            </div>
          </GlassCard>

          <GlassCard className="space-y-4 p-5">
            <h2 className="font-display text-base font-semibold text-[var(--color-text)]">
              Status Distribution
            </h2>
            <div className="h-56 w-full">
              {analytics && analytics.statusDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.statusDistribution}
                      dataKey="count"
                      nameKey="status"
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={80}
                    >
                      {analytics.statusDistribution.map((item, idx) => (
                        <Cell
                          key={item.status}
                          fill={CHART_PIE_PALETTE[idx % CHART_PIE_PALETTE.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-[var(--color-muted)]">
                  No status records yet.
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Filters + Table + Detail Panel */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <GlassCard className="space-y-4 overflow-hidden p-0 xl:col-span-8">
            <div className="flex flex-col gap-3 border-b border-[var(--color-border)] p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
                <input
                  type="search"
                  placeholder="Search name, email, or subject…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-9 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] pr-3 pl-9 text-xs text-[var(--color-text)]"
                />
              </div>

              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)]"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>

              <select
                aria-label="Sort inquiries"
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value === 'oldest' ? 'oldest' : 'newest')
                }
                className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-xs text-[var(--color-text)]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]/60 font-mono text-[10px] text-[var(--color-muted)] uppercase">
                    <th className="px-4 py-3">Visitor</th>
                    <th className="px-4 py-3">Subject</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-10 text-center text-[var(--color-muted)]"
                      >
                        No inquiries match the current filter.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => setSelected(item)}
                        className="cursor-pointer border-b border-[var(--color-border)] transition-colors last:border-b-0 hover:bg-white/[0.03]"
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-[var(--color-text)]">
                            {item.name}
                          </p>
                          <p className="font-mono text-[10px] text-[var(--color-muted)]">
                            {item.email}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                          {item.subject}
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone={STATUS_BADGE[item.status]}>
                            {item.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap text-[var(--color-muted)]">
                          {item.created_at}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>

          <GlassCard className="space-y-4 p-5 xl:col-span-4">
            {selected ? (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge tone={STATUS_BADGE[selected.status]}>
                      {selected.status}
                    </Badge>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[var(--color-text)]">
                      {selected.subject}
                    </h3>
                    <p className="text-xs text-[var(--color-muted)]">
                      {selected.name} · {selected.email}
                      {selected.phone ? ` · ${selected.phone}` : ''}
                    </p>
                  </div>
                </div>

                <p className="whitespace-pre-wrap rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/70 p-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {selected.message}
                </p>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Eye className="h-3.5 w-3.5" />}
                    onClick={() => handleUpdateStatus(selected.id, 'read')}
                  >
                    Mark Read
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<CheckCheck className="h-3.5 w-3.5" />}
                    onClick={() => handleUpdateStatus(selected.id, 'replied')}
                  >
                    Mark Replied
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<Archive className="h-3.5 w-3.5" />}
                    onClick={() => handleUpdateStatus(selected.id, 'archived')}
                  >
                    Archive
                  </Button>
                </div>

                <div className="border-t border-[var(--color-border)] pt-4">
                  {confirmDeleteId === selected.id ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-[#FF8066]">
                        Delete permanently?
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-[#FF8066]/50 text-[#FF8066]"
                          onClick={() => handleDelete(selected.id)}
                        >
                          Confirm
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                      className="text-[#FF8066]"
                      onClick={() => setConfirmDeleteId(selected.id)}
                    >
                      Delete Inquiry
                    </Button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex min-h-[240px] items-center justify-center text-center text-sm text-[var(--color-muted)]">
                Select an inquiry from the table to view its full message and
                manage its status.
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
