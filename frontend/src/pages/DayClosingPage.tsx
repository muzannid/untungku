import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  Camera,
  CheckCircle2,
  Landmark,
  Lock,
  LockOpen,
  Receipt,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { ReceiptUploader } from '../components/ReceiptUploader';
import {
  Card,
  Pill,
  SectionTitle,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
} from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import { DEMO_DATE } from '../data/untungkuMockData';
import { cn, formatRM, parseAmount } from '../utils/format';

export function DayClosingPage() {
  const {
    state,
    totalExpenses,
    netCashSales,
    netProfit,
    setCountedCash,
    closeDay,
    reopenDay,
    startNewDay,
    addProofs,
    removeProof,
    notify,
  } = useUntungKu();
  const navigate = useNavigate();

  const closed = state.dayStatus === 'closed';
  const notStarted = state.dayStatus === 'not_started';
  const proofCount = state.paymentProofs.filter((item) => item.status !== 'duplicate').length;

  const [cashInput, setCashInput] = useState(state.countedCash.toFixed(2));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reason, setReason] = useState(
    'Missed RM 12.00 cash purchase for extra daun pisang at 11:30 AM.',
  );
  const [reasonError, setReasonError] = useState<string | null>(null);
  const [closeError, setCloseError] = useState<string | null>(null);

  const updateCash = (value: string) => {
    setCashInput(value);
    setCountedCash(parseAmount(value));
    setCloseError(null);
  };

  const handleClose = () => {
    if (closed) return;
    const counted = parseAmount(cashInput);
    if (counted <= 0) {
      setCloseError('Enter the evening counted cash before locking the day.');
      notify('Counted cash is required before locking.', 'danger');
      return;
    }
    if (proofCount === 0) {
      setCloseError('Attach at least one payment screenshot before locking the day.');
      notify('Attach a payment screenshot to close the day.', 'danger');
      return;
    }
    setCloseError(null);
    closeDay('Evening drawer count reconciled with verified payment screenshots.');
    notify('Day closed and locked. Direct edits now return HTTP 409.', 'success');
  };

  const handleUnlock = () => {
    if (reason.trim().length < 10) {
      setReasonError('Provide at least 10 characters of justification.');
      return;
    }
    setReasonError(null);
    reopenDay(reason.trim());
    setDrawerOpen(false);
    notify('Day reopened — append-only entry written to AUDIT_LOGS.', 'warning');
  };

  const statusPill = (
    <Pill
      tone={closed ? 'slate' : notStarted ? 'amber' : 'emerald'}
      dot
      className="uppercase"
    >
      {closed ? 'Closed · Immutable' : notStarted ? 'Not started' : 'Open session'}
    </Pill>
  );

  return (
    <AppShell activeScreen={4} showBottomNav>
      <div className="mx-auto w-full max-w-6xl px-4 py-4 lg:px-8 lg:py-6">
        <PageHeader
          title="Close the Day"
          subtitle={`${DEMO_DATE} · count the drawer and attach payment proof`}
          actions={statusPill}
        />

        {notStarted ? (
          <Card className="py-10 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Banknote className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-base font-extrabold text-slate-900">The day has not started</h2>
            <p className="mx-auto mt-1 max-w-sm text-[11px] font-medium leading-relaxed text-slate-500">
              Open the cash drawer with an opening float first. Closing needs the evening count and
              at least one payment screenshot.
            </p>
            <button
              type="button"
              onClick={() => navigate('/preview/2')}
              className={cn(primaryButtonClass, 'mx-auto mt-4 px-4')}
            >
              Go to Cash Flow
            </button>
          </Card>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
            <div className="space-y-4">
              <Card>
                <SectionTitle
                  icon={<Banknote className="h-4 w-4" />}
                  title="Evening counted cash"
                  subtitle="Physical notes and coins counted at the stall."
                />
                <div
                  className={cn(
                    'flex items-center gap-2 rounded-xl border px-3',
                    closed
                      ? 'border-slate-200 bg-slate-100 text-slate-400'
                      : 'border-slate-200 bg-slate-50/70',
                  )}
                >
                  <span className="font-mono text-xs font-bold text-slate-400">RM</span>
                  <input
                    value={cashInput}
                    onChange={(event) => updateCash(event.target.value)}
                    disabled={closed}
                    inputMode="decimal"
                    className="min-h-[58px] w-full bg-transparent font-mono text-2xl font-bold tabular-nums text-slate-900 outline-none disabled:text-slate-400"
                    aria-label="Evening counted cash"
                  />
                  {closed ? <Lock className="h-4 w-4 shrink-0 text-slate-400" /> : null}
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-[10px] font-medium leading-snug text-slate-500">
                    {closed
                      ? 'Locked snapshots reject writes with HTTP 409 Conflict.'
                      : 'Updates the profit waterfall as you type.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => notify(`Drawer count saved at ${formatRM(state.countedCash)}.`)}
                    disabled={closed}
                    className={cn(secondaryButtonClass, 'min-h-[36px] shrink-0 px-3 text-[11px]')}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Save count
                  </button>
                </div>
              </Card>

              <Card className="overflow-hidden p-0">
                <div className="border-b border-dashed border-slate-200 bg-slate-50/70 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Receipt className="h-4 w-4 text-emerald-700" />
                      <p className="text-xs font-extrabold text-slate-900">Profit waterfall</p>
                    </div>
                    <Pill tone="slate">{state.paymentProofs.length} proof</Pill>
                  </div>
                  <p className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    Receipt #UNT-20261127 · {DEMO_DATE}
                  </p>
                </div>

                <div className="space-y-2.5 px-4 py-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-600">
                      Evening counted cash
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-slate-900">
                      {formatRM(state.countedCash)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                      <ArrowDownRight className="h-3 w-3 text-rose-500" />
                      Less: opening float
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-rose-600">
                      −{formatRM(state.openingFloat)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-2">
                    <span className="text-[11px] font-extrabold text-slate-800">Net cash sales</span>
                    <span className="font-mono text-xs font-bold tabular-nums text-slate-900">
                      {formatRM(netCashSales)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                      <ArrowUpRight className="h-3 w-3 text-emerald-600" />
                      Plus: verified OCR digital sales
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-emerald-700">
                      +{formatRM(state.digitalSales)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                      <ArrowDownRight className="h-3 w-3 text-rose-500" />
                      Less: total cash-out expenses
                    </span>
                    <span className="font-mono text-xs font-bold tabular-nums text-rose-600">
                      −{formatRM(totalExpenses)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Gross inflow
                    </span>
                    <span className="font-mono text-[10px] font-bold tabular-nums text-slate-500">
                      {formatRM(netCashSales + state.digitalSales)}
                    </span>
                  </div>
                </div>

                <div className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 px-4 py-4 text-white">
                  <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-emerald-300/20 blur-2xl" />
                  <div className="relative">
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-200">
                      Daily net profit
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tabular-nums tracking-tight">
                      {formatRM(netProfit)}
                    </p>
                    <p className="mt-0.5 text-[9px] font-semibold text-emerald-100/80">
                      Net cash sales + digital sales − expenses
                    </p>
                  </div>
                </div>
              </Card>

              {closeError ? (
                <p className="flex items-start gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[10px] font-bold text-rose-700">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {closeError}
                </p>
              ) : null}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {closed ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className={cn(
                        secondaryButtonClass,
                        'w-full border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100',
                      )}
                    >
                      <LockOpen className="h-4 w-4" />
                      Reopen Day
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        startNewDay();
                        notify('New day ready — open the drawer from Cash Flow.', 'info');
                        navigate('/preview/2');
                      }}
                      className={cn(primaryButtonClass, 'w-full')}
                    >
                      <Banknote className="h-4 w-4" />
                      Start New Day
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleClose}
                      className={cn(primaryButtonClass, 'w-full')}
                    >
                      <Lock className="h-4 w-4" />
                      Close &amp; Lock Day
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      disabled
                      className={cn(secondaryButtonClass, 'w-full opacity-50')}
                    >
                      <LockOpen className="h-4 w-4" />
                      Reopen Day
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <SectionTitle
                  icon={<Camera className="h-4 w-4" />}
                  title="Payment screenshots"
                  subtitle="Attach DuitNow, Touch 'n Go, MAE or GrabPay proof for this closing."
                  action={
                    <Pill tone={proofCount > 0 ? 'emerald' : 'amber'}>
                      {proofCount} attached
                    </Pill>
                  }
                />
                <ReceiptUploader
                  compact
                  showChannel
                  items={state.paymentProofs}
                  onAdd={addProofs}
                  onRemove={removeProof}
                  hint="Camera-first proof capture · required before locking the day"
                />
                {proofCount === 0 ? (
                  <p className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-amber-700">
                    <AlertTriangle className="h-3 w-3" />
                    At least one payment screenshot is required to close the day.
                  </p>
                ) : (
                  <p className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    {proofCount} proof attached — ready to lock.
                  </p>
                )}
              </Card>

              {closed ? (
                <Card className="border-amber-200 bg-amber-50/40">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                        <ShieldAlert className="h-4 w-4" />
                      </span>
                      <div>
                        <h2 className="text-sm font-extrabold text-slate-900">Reopen Locked Day</h2>
                        <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                          Append-only audit trail · HTTP 409 guard
                        </p>
                      </div>
                    </div>
                    {drawerOpen ? (
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-700"
                        aria-label="Close reopen drawer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>

                  {drawerOpen ? (
                    <>
                      <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5">
                        <p className="text-[10px] font-extrabold text-rose-800">
                          Direct edits return HTTP 409 Conflict
                        </p>
                        <p className="mt-0.5 text-[10px] leading-relaxed text-rose-700">
                          Reopening writes an immutable snapshot to{' '}
                          <span className="font-mono font-bold">AUDIT_LOGS</span> with your identity,
                          timestamp and justification.
                        </p>
                      </div>

                      <div className="mt-3">
                        <label className={labelClass} htmlFor="reopen-reason">
                          Mandatory justification
                        </label>
                        <textarea
                          id="reopen-reason"
                          value={reason}
                          onChange={(event) => setReason(event.target.value)}
                          rows={3}
                          maxLength={200}
                          className={cn(
                            'mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[11px] font-medium leading-relaxed text-slate-800 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20',
                            reasonError && 'border-rose-300',
                          )}
                        />
                        <div className="mt-1 flex items-center justify-between gap-2">
                          {reasonError ? (
                            <p className="text-[10px] font-semibold text-rose-600">{reasonError}</p>
                          ) : (
                            <p className="text-[9px] font-medium text-slate-400">
                              Minimum 10 characters · stored forever
                            </p>
                          )}
                          <span className="font-mono text-[9px] font-semibold text-slate-400">
                            {reason.trim().length}/200
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={handleUnlock}
                          className={cn(
                            primaryButtonClass,
                            'flex-1 from-amber-600 to-amber-500 text-white hover:from-amber-700 hover:to-amber-600',
                          )}
                        >
                          <LockOpen className="h-4 w-4" />
                          Log Reason &amp; Unlock
                        </button>
                        <button
                          type="button"
                          onClick={() => setDrawerOpen(false)}
                          className={cn(secondaryButtonClass, 'px-3')}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className={cn(secondaryButtonClass, 'mt-3 w-full')}
                    >
                      <LockOpen className="h-4 w-4" />
                      Open audit drawer
                    </button>
                  )}
                </Card>
              ) : (
                <Card className="border-emerald-200 bg-emerald-50/40">
                  <div className="flex items-start gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Lock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-extrabold text-slate-900">Session is open</p>
                      <p className="mt-0.5 text-[10px] font-medium leading-relaxed text-slate-500">
                        Lock the day once the drawer is counted and the payment screenshot is
                        attached. Reopening afterwards requires a written reason.
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              <Card>
                <SectionTitle
                  icon={<Landmark className="h-4 w-4" />}
                  title="Audit history"
                  subtitle="Append-only snapshot written on every open, lock or reopen."
                  action={<Pill tone="slate">{state.audit.length} events</Pill>}
                />
                <ol className="space-y-2">
                  {state.audit.slice(0, 6).map((entry) => (
                    <li key={entry.id} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                          entry.action === 'LOCK'
                            ? 'bg-slate-900 text-white'
                            : entry.action === 'REOPEN'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-emerald-50 text-emerald-700',
                        )}
                      >
                        {entry.action === 'LOCK' ? (
                          <Lock className="h-3.5 w-3.5" />
                        ) : entry.action === 'REOPEN' ? (
                          <LockOpen className="h-3.5 w-3.5" />
                        ) : (
                          <Banknote className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-[10px] font-extrabold text-slate-800">
                            {entry.action === 'LOCK'
                              ? 'Day locked'
                              : entry.action === 'REOPEN'
                                ? 'Day reopened'
                                : 'Day opened'}
                          </p>
                          <span className="font-mono text-[9px] font-semibold text-slate-400">
                            {entry.timestamp}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] leading-snug text-slate-500">
                          {entry.reason}
                        </p>
                        <p className="mt-0.5 text-[9px] font-semibold text-slate-400">
                          by {entry.actor}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
