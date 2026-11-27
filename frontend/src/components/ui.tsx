import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';

import { useUntungKu } from '../context/UntungKuContext';
import type { ToastTone } from '../types';
import { cn } from '../utils/format';

export const inputClass =
  'min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-800 placeholder:text-slate-400 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400';

export const primaryButtonClass =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 px-4 text-sm font-bold text-white shadow-sm transition hover:from-emerald-800 hover:to-teal-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50';

export const secondaryButtonClass =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50';

export const labelClass = 'text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500';

type PillTone = 'emerald' | 'amber' | 'rose' | 'blue' | 'slate' | 'white';

const pillTones: Record<PillTone, string> = {
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  white: 'bg-white/15 text-white border-white/25',
};

export function Pill({
  children,
  tone = 'slate',
  className,
  dot = false,
}: {
  children: ReactNode;
  tone?: PillTone;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-none whitespace-nowrap',
        pillTones[tone],
        className,
      )}
    >
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section
      className={cn(
        'rounded-2xl border border-slate-200/80 bg-white shadow-sm',
        padded && 'p-4',
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionTitle({
  icon,
  title,
  subtitle,
  action,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-start justify-between gap-3">
      <div className="flex items-start gap-2.5">
        {icon ? (
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            {icon}
          </span>
        ) : null}
        <div>
          <h2 className="text-sm font-extrabold tracking-tight text-slate-900">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{subtitle}</p> : null}
        </div>
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  delta,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  delta?: number;
  icon?: ReactNode;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
        {icon ? (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-emerald-700">
            {icon}
          </span>
        ) : null}
      </div>
      <p className="mt-2.5 font-mono text-xl font-bold tabular-nums tracking-tight text-slate-900">
        {value}
      </p>
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        {delta !== undefined ? (
          <span
            className={cn(
              'rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums',
              positive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700',
            )}
          >
            {positive ? '+' : ''}
            {delta.toFixed(1)}%
          </span>
        ) : null}
        {sub ? <span className="text-[11px] font-medium text-slate-500">{sub}</span> : null}
      </div>
    </Card>
  );
}

export function ProgressBar({
  value,
  tone = 'emerald',
}: {
  value: number;
  tone?: 'emerald' | 'amber' | 'rose';
}) {
  const colors = {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
  };
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
      <div
        className={cn('h-full rounded-full transition-all duration-500', colors[tone])}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      className={cn(
        'inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold transition',
        checked
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-slate-200 bg-white text-slate-600',
      )}
    >
      <span
        className={cn(
          'relative h-4 w-7 rounded-full transition',
          checked ? 'bg-emerald-600' : 'bg-slate-300',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all',
            checked ? 'left-3.5' : 'left-0.5',
          )}
        />
      </span>
      {label}
    </button>
  );
}

const toastTone: Record<ToastTone, { box: string; icon: ReactNode }> = {
  success: {
    box: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
  },
  warning: {
    box: 'border-amber-200 bg-amber-50 text-amber-900',
    icon: <AlertTriangle className="h-4 w-4 text-amber-600" />,
  },
  danger: {
    box: 'border-rose-200 bg-rose-50 text-rose-900',
    icon: <XCircle className="h-4 w-4 text-rose-600" />,
  },
  info: {
    box: 'border-blue-200 bg-blue-50 text-blue-900',
    icon: <Info className="h-4 w-4 text-blue-600" />,
  },
};

export function Toaster() {
  const { toast, dismissToast } = useUntungKu();
  if (!toast) return null;
  const tone = toastTone[toast.tone];
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-24 z-[70] flex justify-center lg:bottom-6 lg:justify-end">
      <div
        className={cn(
          'pointer-events-auto flex w-full max-w-sm items-start gap-2.5 rounded-xl border px-3.5 py-3 shadow-lg',
          tone.box,
        )}
        role="status"
      >
        <span className="mt-0.5">{tone.icon}</span>
        <p className="flex-1 text-xs font-semibold leading-relaxed">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          className="-mr-1 rounded-md p-1 opacity-60 transition hover:opacity-100"
          aria-label="Dismiss notification"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
