import { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  Clock,
  LifeBuoy,
  ScanLine,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { AppShell } from '../components/AppShell';
import { DesktopSidebar } from '../components/DesktopSidebar';
import { Card, Pill, SectionTitle, StatCard } from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import { ACCURACY_TREND, LATENCY_TREND, TELEMETRY_KPIS } from '../data/untungkuMockData';
import type { TicketStatus } from '../types';
import { cn, formatNumber, formatPct } from '../utils/format';

type AdminTab = 'telemetry' | 'tickets' | 'accounts';
type TicketFilter = 'ALL' | TicketStatus;

const statusTone: Record<TicketStatus, 'emerald' | 'blue' | 'amber'> = {
  resolved: 'emerald',
  in_progress: 'blue',
  new: 'amber',
};

const statusLabel: Record<TicketStatus, string> = {
  resolved: 'resolved',
  in_progress: 'in progress',
  new: 'new',
};

export function AdminTelemetryPage() {
  const { state, advanceTicket, toggleVendor, notify } = useUntungKu();
  const [tab, setTab] = useState<AdminTab>('telemetry');
  const [filter, setFilter] = useState<TicketFilter>('ALL');

  const activeVendors = state.vendors.filter((vendor) => vendor.active).length;
  const disabledVendors = state.vendors.length - activeVendors;
  const newTickets = state.tickets.filter((ticket) => ticket.status === 'new').length;

  const filteredTickets =
    filter === 'ALL' ? state.tickets : state.tickets.filter((ticket) => ticket.status === filter);

  const sidebarItems = [
    { id: 'telemetry', label: 'System Telemetry', icon: Activity },
    { id: 'tickets', label: 'Support Tickets', icon: LifeBuoy, badge: newTickets > 0 ? String(newTickets) : undefined },
    { id: 'accounts', label: 'Vendor Accounts', icon: Users },
  ];

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'telemetry', label: 'Telemetry' },
    { id: 'tickets', label: 'Tickets' },
    { id: 'accounts', label: 'Accounts' },
  ];

  return (
    <AppShell activeScreen={6} nav="none">
      <div className="flex min-h-screen bg-slate-100">
        <div className="hidden lg:block">
          <DesktopSidebar
            tone="dark"
            items={sidebarItems}
            active={tab}
            onSelect={(id) => setTab(id as AdminTab)}
            brand="UntungKu Admin"
            brandSub="System console"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="sticky top-0 z-40 flex items-center justify-between gap-2 bg-slate-950 px-4 py-3 text-white lg:hidden">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-400 text-[11px] font-black">
                U
              </span>
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                  UntungKu Admin
                </p>
                <p className="text-xs font-extrabold">System Console</p>
              </div>
            </div>
            <Pill tone="white">Admin</Pill>
          </div>

          <div className="mx-auto w-full max-w-6xl px-4 py-4 lg:px-8 lg:py-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900 lg:text-2xl">
                  System Console
                </h1>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Telemetry, support queue and vendor account governance
                </p>
              </div>
              <Pill tone="slate" dot>
                Admin JWT · Role: Admin
              </Pill>
            </div>

            <div className="mt-4 lg:hidden">
              <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {tabs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={cn(
                      'min-h-[38px] flex-1 rounded-lg text-[11px] font-bold transition',
                      tab === item.id
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-500 hover:text-slate-800',
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl bg-slate-950 text-white shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-3 p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-emerald-300">
                      Strict privacy enforcement active
                    </p>
                    <p className="mt-1 max-w-[620px] text-[11px] font-medium leading-relaxed text-slate-300">
                      Individual vendor financial ledgers are masked. Direct ledger endpoints return{' '}
                      <span className="font-mono font-bold text-white">HTTP 403 Forbidden</span> to
                      administrators — only aggregated telemetry is exposed.
                    </p>
                  </div>
                </div>
                <Pill tone="white">Privacy guard</Pill>
              </div>
              <div className="grid grid-cols-2 gap-px bg-slate-800 text-[10px] md:grid-cols-4">
                {[
                  { label: 'Scope', value: 'Aggregated only' },
                  { label: 'Ledger access', value: '403 blocked' },
                  { label: 'Audit trail', value: 'Append-only' },
                  { label: 'PII masking', value: 'Vendor #V-xxx' },
                ].map((item) => (
                  <div key={item.label} className="bg-slate-950 px-4 py-2.5">
                    <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] font-bold text-slate-200">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {tab === 'telemetry' ? (
              <>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    label="Avg API latency"
                    value={`${TELEMETRY_KPIS.latencyMs} ms`}
                    sub="p95 268 ms · SLA 400 ms"
                    icon={<Clock className="h-4 w-4" />}
                  />
                  <StatCard
                    label="Total OCR uploads"
                    value={formatNumber(TELEMETRY_KPIS.uploads)}
                    sub={`${formatPct(TELEMETRY_KPIS.errorRate)} error rate`}
                    icon={<ScanLine className="h-4 w-4" />}
                  />
                  <StatCard
                    label="OCR auto-accept rate"
                    value={formatPct(TELEMETRY_KPIS.autoAcceptRate)}
                    sub={`FCR ${formatPct(TELEMETRY_KPIS.correctionRate)} · target ≤ 10%`}
                    icon={<CheckCircle2 className="h-4 w-4" />}
                  />
                  <StatCard
                    label="Registered vendors"
                    value={String(state.vendors.length)}
                    sub={`${activeVendors} active · ${disabledVendors} disabled`}
                    icon={<Users className="h-4 w-4" />}
                  />
                </div>

                <div className="mt-3 grid gap-3 xl:grid-cols-[1.2fr_1fr]">
                  <Card>
                    <SectionTitle
                      icon={<Activity className="h-4 w-4" />}
                      title="OCR accuracy trend"
                      subtitle="Auto-accept + manual corrections across 7 days"
                      action={<Pill tone="emerald" dot>92.4% today</Pill>}
                    />
                    <div className="h-[230px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={ACCURACY_TREND} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                          <XAxis
                            dataKey="label"
                            tick={{ fontSize: 9, fontWeight: 700, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            domain={[85, 95]}
                            ticks={[85, 88, 91, 94]}
                            tick={{ fontSize: 9, fill: '#94a3b8' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value: number) => `${value}%`}
                          />
                          <Tooltip
                            formatter={(value: unknown) => [`${Number(value).toFixed(1)}%`, 'Accuracy']}
                            contentStyle={{
                              borderRadius: 12,
                              border: '1px solid #e2e8f0',
                              fontSize: 11,
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#047857"
                            strokeWidth={2.5}
                            dot={{ r: 3, fill: '#047857', strokeWidth: 0 }}
                            activeDot={{ r: 5 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>

                  <Card>
                    <SectionTitle
                      icon={<Clock className="h-4 w-4" />}
                      title="API latency"
                      subtitle="Rolling 2-hour average · milliseconds"
                      action={<Pill tone="blue">p95 268 ms</Pill>}
                    />
                    <div className="h-[230px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={LATENCY_TREND} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                          <defs>
                            <linearGradient id="latencyFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#2563EB" stopOpacity={0.28} />
                              <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                          <XAxis
                            dataKey="label"
                            tick={{ fontSize: 9, fontWeight: 700, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            domain={[100, 200]}
                            tick={{ fontSize: 9, fill: '#94a3b8' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            formatter={(value: unknown) => [`${Number(value)} ms`, 'Latency']}
                            contentStyle={{
                              borderRadius: 12,
                              border: '1px solid #e2e8f0',
                              fontSize: 11,
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#2563EB"
                            strokeWidth={2.5}
                            fill="url(#latencyFill)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </div>
              </>
            ) : null}

            {tab === 'tickets' ? (
              <Card className="mt-4">
                <SectionTitle
                  icon={<LifeBuoy className="h-4 w-4" />}
                  title="Support ticket queue"
                  subtitle={`${state.tickets.length} tickets · ${newTickets} awaiting triage`}
                />

                <div className="flex flex-wrap gap-1.5">
                  {(['ALL', 'new', 'in_progress', 'resolved'] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFilter(item)}
                      className={cn(
                        'min-h-[34px] rounded-full border px-3 text-[10px] font-bold transition',
                        filter === item
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300',
                      )}
                    >
                      {item === 'ALL' ? 'ALL' : statusLabel[item]}
                      <span className="ml-1.5 tabular-nums opacity-70">
                        {item === 'ALL'
                          ? state.tickets.length
                          : state.tickets.filter((ticket) => ticket.status === item).length}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-[9px] uppercase tracking-[0.1em] text-slate-400">
                        <th className="py-2 pr-2 font-bold">Ticket</th>
                        <th className="py-2 pr-2 font-bold">Vendor</th>
                        <th className="py-2 pr-2 font-bold">Issue</th>
                        <th className="py-2 pr-2 font-bold">Date</th>
                        <th className="py-2 pr-2 font-bold">Status</th>
                        <th className="py-2 text-right font-bold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTickets.map((ticket) => (
                        <tr key={ticket.id} className="border-b border-slate-100 last:border-0">
                          <td className="py-2.5 pr-2 font-mono text-[10px] font-bold text-slate-700">
                            {ticket.id}
                          </td>
                          <td className="py-2.5 pr-2 font-mono text-[10px] font-semibold text-slate-500">
                            #{ticket.vendorId}
                          </td>
                          <td className="py-2.5 pr-2 text-[11px] font-semibold text-slate-800">
                            {ticket.subject}
                          </td>
                          <td className="py-2.5 pr-2 font-mono text-[9px] font-semibold text-slate-400">
                            {ticket.date}
                          </td>
                          <td className="py-2.5 pr-2">
                            <Pill tone={statusTone[ticket.status]} dot>
                              {statusLabel[ticket.status]}
                            </Pill>
                          </td>
                          <td className="py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                advanceTicket(ticket.id);
                                notify(
                                  `${ticket.id} advanced to the next status.`,
                                  'info',
                                );
                              }}
                              className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[9px] font-bold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                            >
                              Advance
                              <ChevronRight className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredTickets.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-6 text-center text-[11px] font-semibold text-slate-400">
                            No tickets match this filter.
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </Card>
            ) : null}

            {tab === 'accounts' ? (
              <Card className="mt-4">
                <SectionTitle
                  icon={<Users className="h-4 w-4" />}
                  title="Vendor account status"
                  subtitle="Activation only — no financial columns are exposed to admin."
                  action={
                    <Pill tone="slate">
                      {activeVendors} active · {disabledVendors} disabled
                    </Pill>
                  }
                />

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-[9px] uppercase tracking-[0.1em] text-slate-400">
                        <th className="py-2 pr-2 font-bold">Vendor ID</th>
                        <th className="py-2 pr-2 font-bold">Stall</th>
                        <th className="py-2 pr-2 font-bold">Owner</th>
                        <th className="py-2 pr-2 font-bold">District</th>
                        <th className="py-2 pr-2 font-bold">Joined</th>
                        <th className="py-2 pr-2 font-bold">Status</th>
                        <th className="py-2 text-right font-bold">Toggle</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.vendors.map((vendor) => (
                        <tr key={vendor.id} className="border-b border-slate-100 last:border-0">
                          <td className="py-2.5 pr-2 font-mono text-[10px] font-bold text-slate-700">
                            {vendor.id}
                          </td>
                          <td className="py-2.5 pr-2 text-[11px] font-extrabold text-slate-800">
                            {vendor.name}
                          </td>
                          <td className="py-2.5 pr-2 text-[10px] font-semibold text-slate-500">
                            {vendor.owner}
                          </td>
                          <td className="py-2.5 pr-2 text-[10px] font-semibold text-slate-500">
                            {vendor.district}
                          </td>
                          <td className="py-2.5 pr-2 font-mono text-[9px] font-semibold text-slate-400">
                            {vendor.joined}
                          </td>
                          <td className="py-2.5 pr-2">
                            <Pill tone={vendor.active ? 'emerald' : 'rose'} dot>
                              {vendor.active ? 'Active' : 'Disabled'}
                            </Pill>
                          </td>
                          <td className="py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                toggleVendor(vendor.id);
                                notify(
                                  `${vendor.name} ${vendor.active ? 'disabled' : 'reactivated'}.`,
                                  vendor.active ? 'warning' : 'success',
                                );
                              }}
                              className={cn(
                                'relative inline-flex h-6 w-11 items-center rounded-full border transition',
                                vendor.active
                                  ? 'border-emerald-300 bg-emerald-500'
                                  : 'border-slate-300 bg-slate-300',
                              )}
                              aria-label={`Toggle ${vendor.name}`}
                              aria-pressed={vendor.active}
                            >
                              <span
                                className={cn(
                                  'absolute h-4 w-4 rounded-full bg-white shadow transition-all',
                                  vendor.active ? 'left-6' : 'left-1',
                                )}
                              />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[9px] font-semibold leading-relaxed text-slate-500">
                  <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                  Financial ledgers, receipts and profit figures are intentionally absent from this
                  console. The API rejects ledger requests from admin tokens with 403 Forbidden.
                </p>
              </Card>
            ) : null}

            {tab === 'telemetry' ? (
              <p className="mt-3 flex items-center gap-1.5 text-[9px] font-semibold text-slate-400">
                <ShieldCheck className="h-3 w-3 text-emerald-600" />
                Aggregated telemetry only · generated every 60s from the FastAPI metrics endpoint.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
