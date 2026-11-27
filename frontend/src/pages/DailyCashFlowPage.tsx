import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Camera,
  CheckCircle2,
  Cloud,
  CloudOff,
  Package,
  Play,
  Plus,
  Receipt,
  ShoppingBasket,
  Trash2,
  Upload,
  Wallet,
  Zap,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import {
  Card,
  Pill,
  SectionTitle,
  inputClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
} from '../components/ui';
import { useUntungKu } from '../context/UntungKuContext';
import { DEMO_DATE, EXPENSE_CATEGORIES } from '../data/untungkuMockData';
import type { ExpenseCategory } from '../types';
import { cn, formatRM, parseAmount } from '../utils/format';

const categoryMeta: Record<
  ExpenseCategory,
  { icon: typeof ShoppingBasket; tone: string; ring: string }
> = {
  'Raw Ingredients': {
    icon: ShoppingBasket,
    tone: 'bg-emerald-50 text-emerald-700',
    ring: 'border-emerald-200 bg-emerald-50/60',
  },
  Packaging: {
    icon: Package,
    tone: 'bg-blue-50 text-blue-700',
    ring: 'border-blue-200 bg-blue-50/60',
  },
  Utilities: {
    icon: Zap,
    tone: 'bg-amber-50 text-amber-700',
    ring: 'border-amber-200 bg-amber-50/60',
  },
  Miscellaneous: {
    icon: Receipt,
    tone: 'bg-slate-100 text-slate-700',
    ring: 'border-slate-300 bg-slate-100/70',
  },
};

const steps = ['Morning Float', 'Shift Expenses', 'OCR & Close'] as const;

export function DailyCashFlowPage() {
  const {
    state,
    totalExpenses,
    netProfit,
    pendingCount,
    startDay,
    setOpeningFloat,
    toggleOnline,
    addExpense,
    deleteExpense,
    notify,
  } = useUntungKu();
  const navigate = useNavigate();

  const closed = state.dayStatus === 'closed';
  const notStarted = state.dayStatus === 'not_started';
  const activeStep = notStarted ? 0 : closed ? 2 : 1;

  const [floatInput, setFloatInput] = useState(
    (state.openingFloat || 150).toFixed(2),
  );
  const [category, setCategory] = useState<ExpenseCategory>('Raw Ingredients');
  const [note, setNote] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSaveFloat = () => {
    if (closed) {
      notify('Day is closed — reopen it before changing the float.', 'danger');
      return;
    }
    const value = parseAmount(floatInput);
    setOpeningFloat(value);
    notify(`Morning float saved at ${formatRM(value)}.`);
  };

  const handleStartDay = () => {
    const value = parseAmount(floatInput);
    if (value <= 0) {
      notify('Enter an opening float greater than RM 0.00.', 'danger');
      return;
    }
    startDay(value);
    notify(`Day opened with ${formatRM(value)} in the cash drawer.`);
  };

  const handleAddExpense = (event: FormEvent) => {
    event.preventDefault();
    if (closed) {
      notify('This day is closed. Reopen it to record more expenses.', 'danger');
      return;
    }
    const value = parseAmount(amount);
    if (!note.trim()) {
      setError('Describe the expense item.');
      return;
    }
    if (value <= 0) {
      setError('Enter an amount greater than RM 0.00.');
      return;
    }
    setError(null);
    addExpense(note.trim(), category, value);
    notify(
      state.online
        ? `${formatRM(value)} recorded and synced to PostgreSQL.`
        : `${formatRM(value)} queued in IndexedDB — pending sync.`,
      state.online ? 'success' : 'warning',
    );
    setNote('');
    setAmount('');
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
    <AppShell activeScreen={2} showBottomNav>
      <div className="mx-auto w-full max-w-6xl px-4 py-4 lg:px-8 lg:py-6">
        <PageHeader
          title="Daily Cash Flow"
          subtitle={`${DEMO_DATE} · ${state.profile.businessName}`}
          actions={
            <>
              {statusPill}
              <button
                type="button"
                onClick={() => navigate('/preview/upload')}
                className={cn(secondaryButtonClass, 'min-h-[40px] px-3 text-[11px]')}
              >
                <Upload className="h-3.5 w-3.5" />
                Upload receipts
              </button>
            </>
          }
        />

        {notStarted ? (
          <Card className="overflow-hidden p-0">
            <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 px-5 py-6 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">
                Start the shift
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">
                Open the cash drawer
              </h2>
              <p className="mt-1 max-w-[420px] text-[11px] font-medium leading-relaxed text-emerald-100/85">
                Count the cash you are starting with. This becomes your opening float for the day
                and is subtracted from the evening drawer count.
              </p>
            </div>

            <div className="grid gap-4 p-4 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div>
                <label className={labelClass} htmlFor="opening-float">
                  Opening float
                </label>
                <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3">
                  <span className="font-mono text-xs font-bold text-slate-400">RM</span>
                  <input
                    id="opening-float"
                    value={floatInput}
                    onChange={(event) => setFloatInput(event.target.value)}
                    inputMode="decimal"
                    className="min-h-[60px] w-full bg-transparent font-mono text-2xl font-bold tabular-nums text-slate-900 outline-none"
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[100, 150, 200].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setFloatInput(preset.toFixed(2))}
                      className={cn(
                        'min-h-[38px] rounded-full border px-3 text-[11px] font-bold tabular-nums transition',
                        parseAmount(floatInput) === preset
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-600',
                      )}
                    >
                      RM {preset}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartDay}
                className={cn(primaryButtonClass, 'w-full lg:min-h-[64px]')}
              >
                <Play className="h-4 w-4" />
                Start Day &amp; Open Drawer
              </button>
            </div>
          </Card>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
            <div className="space-y-4">
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  {steps.map((step, index) => (
                    <div key={step} className="flex-1">
                      <div
                        className={cn(
                          'h-1 rounded-full',
                          index < activeStep
                            ? 'bg-emerald-500'
                            : index === activeStep
                              ? 'bg-emerald-400'
                              : 'bg-slate-200',
                        )}
                      />
                      <p
                        className={cn(
                          'mt-1.5 text-[9px] font-bold leading-tight',
                          index === activeStep
                            ? 'text-emerald-800'
                            : index < activeStep
                              ? 'text-slate-500'
                              : 'text-slate-400',
                        )}
                      >
                        {index + 1}. {step}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <button
                type="button"
                onClick={() => {
                  toggleOnline();
                  notify(
                    state.online
                      ? `Offline mode — ${pendingCount} ledger item${pendingCount === 1 ? '' : 's'} queued in IndexedDB.`
                      : 'Online — Workbox queue flushed to PostgreSQL.',
                    state.online ? 'warning' : 'success',
                  );
                }}
                className={cn(
                  'flex min-h-[52px] w-full items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left shadow-sm transition',
                  state.online
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900',
                )}
              >
                <span
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-xl',
                    state.online ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
                  )}
                >
                  {state.online ? <Cloud className="h-4 w-4" /> : <CloudOff className="h-4 w-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[11px] font-extrabold">
                    {state.online ? 'Online — Synced to PostgreSQL' : 'Offline Mode'}
                    {!state.online ? (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-[10px] font-medium leading-snug opacity-80">
                    {state.online
                      ? 'All entries acknowledged by the API. Tap to simulate losing signal.'
                      : `${pendingCount} items queued in IndexedDB · Workbox active. Tap to reconnect.`}
                  </span>
                </span>
              </button>

              <Card>
                <SectionTitle
                  icon={<Wallet className="h-4 w-4" />}
                  title="Morning opening float"
                  subtitle={
                    state.dayOpenedAt
                      ? `Drawer opened at ${state.dayOpenedAt}`
                      : 'Cash placed in the drawer before the first customer.'
                  }
                />
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3">
                  <span className="font-mono text-xs font-bold text-slate-400">RM</span>
                  <input
                    value={floatInput}
                    onChange={(event) => setFloatInput(event.target.value)}
                    disabled={closed}
                    inputMode="decimal"
                    className="min-h-[56px] w-full bg-transparent font-mono text-xl font-bold tabular-nums text-slate-900 outline-none disabled:text-slate-400"
                    aria-label="Opening float amount"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {[100, 150, 200].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      disabled={closed}
                      onClick={() => setFloatInput(preset.toFixed(2))}
                      className={cn(
                        'min-h-[38px] rounded-full border px-3 text-[11px] font-bold tabular-nums transition disabled:opacity-50',
                        parseAmount(floatInput) === preset
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
                      )}
                    >
                      RM {preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleSaveFloat}
                    disabled={closed}
                    className={cn(primaryButtonClass, 'ml-auto min-h-[38px] px-3 text-[11px]')}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Save float
                  </button>
                </div>
              </Card>

              <Card className="border-emerald-200 bg-emerald-50/50">
                <SectionTitle
                  icon={<Camera className="h-4 w-4" />}
                  title="Attach payment screenshots"
                  subtitle="Camera-first capture for DuitNow, Touch 'n Go, MAE and GrabPay."
                  action={
                    <Pill tone="emerald">{state.uploads.length} in batch</Pill>
                  }
                />
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('/preview/upload')}
                    className={cn(primaryButtonClass, 'w-full')}
                  >
                    <Camera className="h-4 w-4" />
                    Take Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/preview/upload')}
                    className={cn(secondaryButtonClass, 'w-full')}
                  >
                    <Upload className="h-4 w-4" />
                    Choose Files
                  </button>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <SectionTitle
                  icon={<Receipt className="h-4 w-4" />}
                  title="Shift cash-out expenses"
                  subtitle="Record ingredient, packaging, utility and misc spending."
                />

                <form onSubmit={handleAddExpense} className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    {EXPENSE_CATEGORIES.map((item) => {
                      const meta = categoryMeta[item];
                      const Icon = meta.icon;
                      const active = category === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          disabled={closed}
                          onClick={() => setCategory(item)}
                          className={cn(
                            'flex min-h-[64px] items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition disabled:opacity-50',
                            active
                              ? cn(meta.ring, 'ring-1 ring-emerald-400/40')
                              : 'border-slate-200 bg-white hover:border-slate-300',
                          )}
                        >
                          <span
                            className={cn(
                              'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                              meta.tone,
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[10px] font-extrabold leading-tight text-slate-700">
                            {item}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="expense-note">
                      Item description
                    </label>
                    <input
                      id="expense-note"
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      disabled={closed}
                      className={cn(inputClass, 'mt-1.5')}
                      placeholder="e.g. Telur Gred B (1 papan)"
                    />
                  </div>

                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className={labelClass} htmlFor="expense-amount">
                        Amount
                      </label>
                      <div className="relative mt-1.5">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-[11px] font-bold text-slate-400">
                          RM
                        </span>
                        <input
                          id="expense-amount"
                          value={amount}
                          onChange={(event) => setAmount(event.target.value)}
                          disabled={closed}
                          className={cn(inputClass, 'pl-10 font-mono tabular-nums')}
                          placeholder="0.00"
                          inputMode="decimal"
                        />
                      </div>
                    </div>
                    <div className="flex items-end">
                      <button
                        type="submit"
                        disabled={closed}
                        className={cn(primaryButtonClass, 'px-4')}
                      >
                        <Plus className="h-4 w-4" />
                        Record
                      </button>
                    </div>
                  </div>

                  {error ? <p className="text-[10px] font-semibold text-rose-600">{error}</p> : null}
                  {closed ? (
                    <p className="text-[10px] font-semibold text-slate-400">
                      Day is closed — reopen it to add more expenses.
                    </p>
                  ) : null}
                </form>
              </Card>

              <Card>
                <SectionTitle
                  title="Today's expense ledger"
                  subtitle={`${state.expenses.length} entries · ${state.online ? 'all synced' : `${pendingCount} pending sync`}`}
                  action={
                    <span className="font-mono text-sm font-bold tabular-nums text-rose-600">
                      −{formatRM(totalExpenses)}
                    </span>
                  }
                />

                <ul className="space-y-2">
                  {state.expenses.map((expense) => {
                    const meta = categoryMeta[expense.category];
                    const Icon = meta.icon;
                    return (
                      <li
                        key={expense.id}
                        className="group flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/50 p-2.5"
                      >
                        <span
                          className={cn(
                            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                            meta.tone,
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-extrabold text-slate-800">
                            {expense.item}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-1">
                            <Pill tone="slate" className="px-1.5 py-0.5 text-[9px]">
                              {expense.category}
                            </Pill>
                            <span className="text-[9px] font-semibold text-slate-400">
                              {expense.time}
                            </span>
                            {expense.synced ? (
                              <Pill tone="emerald" className="px-1.5 py-0.5 text-[9px]" dot>
                                Synced
                              </Pill>
                            ) : (
                              <Pill tone="amber" className="px-1.5 py-0.5 text-[9px]" dot>
                                Pending Sync
                              </Pill>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <p className="font-mono text-xs font-bold tabular-nums text-slate-900">
                            {formatRM(expense.amount)}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              if (closed) {
                                notify('Day is closed — reopen it to edit the ledger.', 'danger');
                                return;
                              }
                              deleteExpense(expense.id);
                              notify(`Removed "${expense.item}" from the ledger.`, 'info');
                            }}
                            className="rounded-md p-1 text-slate-300 transition hover:bg-rose-50 hover:text-rose-600"
                            aria-label={`Delete ${expense.item}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                  {state.expenses.length === 0 ? (
                    <li className="rounded-xl border border-dashed border-slate-200 px-3 py-6 text-center text-[11px] font-semibold text-slate-400">
                      No expenses recorded yet today.
                    </li>
                  ) : null}
                </ul>

                <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-900 px-3 py-2.5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-300">
                    Running total
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums">
                    −{formatRM(totalExpenses)}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-800">
                    Projected net profit
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums text-emerald-900">
                    {formatRM(netProfit)}
                  </span>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
