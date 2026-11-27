import { useState } from 'react';
import {
  Banknote,
  FileText,
  QrCode,
  Receipt,
  TrendingUp,
  X,
} from 'lucide-react';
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

import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import {
  Card,
  Pill,
  SectionTitle,
  StatCard,
  secondaryButtonClass,
} from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import {
  KPI_SETS,
  SERIES_BY_TIMEFRAME,
  TELEMETRY_KPIS,
} from '../data/untungkuMockData';
import type { Timeframe } from '../types';
import { cn, formatNumber, formatPct, formatRM } from '../utils/format';

const timeframes: Timeframe[] = ['Daily', 'Weekly', 'Monthly'];

export function AnalyticsReportPage() {
  const { state, notify } = useUntungKu();
  const [timeframe, setTimeframe] = useState<Timeframe>('Weekly');
  const [showPdf, setShowPdf] = useState(true);

  const kpi = KPI_SETS[timeframe];
  const series = SERIES_BY_TIMEFRAME[timeframe];

  return (
    <AppShell activeScreen={5} showBottomNav>
      <div className="mx-auto w-full max-w-6xl px-4 py-4 lg:px-8 lg:py-6">
        <PageHeader
          title="Financial Statements"
          subtitle={`${state.profile.businessName} · SSM ${state.profile.ssmNumber}`}
          actions={
            <>
              <div className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {timeframes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTimeframe(item)}
                    className={cn(
                      'min-h-[36px] rounded-lg px-3 text-[11px] font-bold transition',
                      timeframe === item
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800',
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  notify(
                    `PDF export queued — WeasyPrint would render the ${timeframe.toLowerCase()} statement for ${state.profile.businessName}.`,
                    'info',
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-3.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-slate-800"
              >
                <FileText className="h-4 w-4" />
                Export Bank-Ready PDF
              </button>
            </>
          }
        />

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Gross sales"
                value={formatRM(kpi.grossSales)}
                delta={kpi.deltas.gross}
                sub={timeframe === 'Weekly' ? 'Mon–Sun' : timeframe === 'Daily' ? 'Today' : '4 weeks'}
                icon={<Banknote className="h-4 w-4" />}
              />
              <StatCard
                label="Net profit"
                value={formatRM(kpi.netProfit)}
                delta={kpi.deltas.net}
                sub={`${formatPct(kpi.margin)} margin`}
                icon={<TrendingUp className="h-4 w-4" />}
              />
              <StatCard
                label="QR digital share"
                value={formatPct(kpi.qrShare)}
                delta={kpi.deltas.qr}
                sub={formatRM(kpi.digitalSales)}
                icon={<QrCode className="h-4 w-4" />}
              />
              <StatCard
                label="Total expenses"
                value={formatRM(kpi.expenses)}
                delta={kpi.deltas.expenses}
                sub="Cash-out"
                icon={<Receipt className="h-4 w-4" />}
              />
            </div>

            <div className="mt-3 grid gap-3 xl:grid-cols-[1.35fr_1fr] xl:items-start">
              <div className="space-y-3">
                <Card>
                  <SectionTitle
                    icon={<TrendingUp className="h-4 w-4" />}
                    title={`${timeframe} revenue vs expenses`}
                    subtitle="All amounts in Ringgit Malaysia · tooltips are live"
                  />
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={series} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis
                          dataKey="label"
                          tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fontSize: 9, fill: '#94a3b8' }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(value: number) => formatNumber(value)}
                        />
                        <Tooltip
                          cursor={{ fill: '#f1f5f9' }}
                          formatter={(value: unknown, name: unknown) => [
                            formatRM(Number(value)),
                            String(name),
                          ]}
                          labelStyle={{ fontSize: 11, fontWeight: 700 }}
                          contentStyle={{
                            borderRadius: 12,
                            border: '1px solid #e2e8f0',
                            fontSize: 11,
                            boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
                          }}
                        />
                        <Bar
                          dataKey="revenue"
                          name="Revenue"
                          fill="#047857"
                          radius={[6, 6, 0, 0]}
                          maxBarSize={26}
                        />
                        {timeframe === 'Daily' ? (
                          <Bar
                            dataKey="digital"
                            name="QR digital"
                            fill="#2563EB"
                            radius={[6, 6, 0, 0]}
                            maxBarSize={26}
                          />
                        ) : (
                          <Bar
                            dataKey="expenses"
                            name="Expenses"
                            fill="#E11D48"
                            radius={[6, 6, 0, 0]}
                            maxBarSize={26}
                          />
                        )}
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card>
                  <SectionTitle
                    title="Physical cash vs QR digital"
                    subtitle={`${formatRM(kpi.cashSales)} cash · ${formatRM(kpi.digitalSales)} digital`}
                  />
                  <div className="grid items-center gap-3 sm:grid-cols-[180px_1fr]">
                    <div className="relative h-[170px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Physical cash', value: kpi.cashSales },
                              { name: 'QR digital', value: kpi.digitalSales },
                            ]}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={52}
                            outerRadius={74}
                            paddingAngle={3}
                            strokeWidth={0}
                          >
                            <Cell fill="#047857" />
                            <Cell fill="#2563EB" />
                          </Pie>
                          <Tooltip
                            formatter={(value: unknown) => formatRM(Number(value))}
                            contentStyle={{
                              borderRadius: 12,
                              border: '1px solid #e2e8f0',
                              fontSize: 11,
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                        <p className="font-mono text-sm font-bold tabular-nums text-slate-900">
                          {formatPct(kpi.qrShare)}
                        </p>
                        <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-slate-400">
                          digital
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {[
                        {
                          label: 'Physical cash',
                          value: kpi.cashSales,
                          share: 100 - kpi.qrShare,
                          color: 'bg-emerald-700',
                        },
                        {
                          label: 'QR digital',
                          value: kpi.digitalSales,
                          share: kpi.qrShare,
                          color: 'bg-blue-600',
                        },
                      ].map((item) => (
                        <li key={item.label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-slate-700">
                              <span className={cn('h-2 w-2 rounded-full', item.color)} />
                              {item.label}
                            </span>
                            <span className="font-mono text-[10px] font-bold tabular-nums text-slate-900">
                              {formatRM(item.value)}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                            <div
                              className={cn('h-full rounded-full', item.color)}
                              style={{ width: `${item.share}%` }}
                            />
                          </div>
                          <p className="mt-1 text-[9px] font-semibold text-slate-400">
                            {formatPct(item.share)} of gross inflow
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Pill tone="slate" dot>A4 preview</Pill>
                    <Pill tone="emerald">{timeframe}</Pill>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPdf((current) => !current)}
                    className={cn(secondaryButtonClass, 'min-h-[34px] px-2.5 text-[10px]')}
                  >
                    {showPdf ? <X className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                    {showPdf ? 'Hide preview' : 'Show preview'}
                  </button>
                </div>

                {showPdf ? (
                  <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white p-5 shadow-md">
                    <div className="border-b-2 border-slate-900 pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-700">
                            UntungKu · Verified statement
                          </p>
                          <h2 className="mt-1 text-sm font-extrabold uppercase leading-tight text-slate-900">
                            {state.profile.businessName}
                          </h2>
                          <p className="mt-0.5 font-mono text-[8px] font-semibold text-slate-500">
                            SSM: {state.profile.ssmNumber}
                          </p>
                          <p className="mt-0.5 text-[8px] font-medium leading-snug text-slate-500">
                            {state.profile.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-slate-400">
                            Period
                          </p>
                          <p className="font-mono text-[9px] font-bold text-slate-800">
                            {timeframe === 'Daily'
                              ? '27 Nov 2026'
                              : timeframe === 'Weekly'
                                ? '23 – 29 Nov 2026'
                                : 'Nov 2026'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <table className="mt-3 w-full border-collapse text-[9px]">
                      <thead>
                        <tr className="border-b border-slate-300 text-left">
                          <th className="py-1.5 font-bold uppercase tracking-[0.1em] text-slate-500">
                            Cash flow item
                          </th>
                          <th className="py-1.5 text-right font-bold uppercase tracking-[0.1em] text-slate-500">
                            Amount (RM)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="font-mono tabular-nums text-slate-700">
                        <tr className="border-b border-slate-100">
                          <td className="py-1.5 font-sans font-semibold">Opening balance</td>
                          <td className="py-1.5 text-right">{formatRM(state.openingFloat)}</td>
                        </tr>
                        <tr className="border-b border-slate-100">
                          <td className="py-1.5 font-sans font-semibold">Gross inflow</td>
                          <td className="py-1.5 text-right">{formatRM(kpi.grossSales)}</td>
                        </tr>
                        <tr className="border-b border-slate-100">
                          <td className="py-1.5 font-sans font-semibold">
                            Verified digital (PaddleOCR)
                          </td>
                          <td className="py-1.5 text-right">{formatRM(kpi.digitalSales)}</td>
                        </tr>
                        <tr className="border-b border-slate-100">
                          <td className="py-1.5 font-sans font-semibold">Operating expenses</td>
                          <td className="py-1.5 text-right text-rose-700">
                            −{formatRM(kpi.expenses)}
                          </td>
                        </tr>
                        <tr className="border-b-2 border-slate-900 bg-emerald-50">
                          <td className="py-2 font-sans font-extrabold text-emerald-900">
                            Verified net operating profit
                          </td>
                          <td className="py-2 text-right font-extrabold text-emerald-900">
                            {formatRM(kpi.netProfit)}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-[8px]">
                      <div className="rounded-lg border border-slate-200 p-2">
                        <p className="font-bold uppercase tracking-[0.1em] text-slate-400">
                          Verification
                        </p>
                        <p className="mt-0.5 font-semibold text-slate-700">
                          OCR auto-accept {formatPct(TELEMETRY_KPIS.autoAcceptRate)}
                        </p>
                        <p className="font-mono text-slate-500">SHA-256 chain verified</p>
                      </div>
                      <div className="rounded-lg border border-slate-200 p-2">
                        <p className="font-bold uppercase tracking-[0.1em] text-slate-400">
                          Integrity
                        </p>
                        <p className="mt-0.5 font-semibold text-slate-700">
                          Locked snapshot · append-only
                        </p>
                        <p className="font-mono text-slate-500">AUDIT_LOGS #{state.audit.length}</p>
                      </div>
                    </div>

                    <p className="mt-3 border-t border-slate-200 pt-2 text-[7px] font-medium leading-relaxed text-slate-400">
                      Generated by WeasyPrint for UntungKu. Suitable for TEKUN Nasional / Amanah
                      Ikhtiar Malaysia micro-financing assessment. Figures derive from locked daily
                      closings and deduplicated PaddleOCR receipts.
                    </p>
                  </div>
                ) : (
                  <Card className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                    <FileText className="h-6 w-6 text-slate-300" />
                    <p className="text-[11px] font-semibold text-slate-500">
                      Statement preview hidden
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowPdf(true)}
                      className={cn(secondaryButtonClass, 'min-h-[36px] px-3 text-[10px]')}
                    >
                      Show A4 preview
                    </button>
                  </Card>
                )}
              </div>
            </div>
      </div>
    </AppShell>
  );
}
