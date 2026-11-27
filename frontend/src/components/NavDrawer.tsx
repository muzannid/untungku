import { useEffect } from 'react';
import {
  BarChart3,
  Camera,
  ChevronRight,
  Cloud,
  CloudOff,
  Landmark,
  Lock,
  RotateCcw,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useUntungKu } from '../context/UntungKuContext';
import { cn } from '../utils/format';
import { Pill } from './ui';

const links = [
  { label: 'Cash Flow', path: '/preview/2', icon: Wallet },
  { label: 'Receipts', path: '/preview/3', icon: Camera },
  { label: 'Close Day', path: '/preview/4', icon: Lock },
  { label: 'Reports', path: '/preview/5', icon: BarChart3 },
  { label: 'Business Profile', path: '/preview/1', icon: User },
  { label: 'Admin Console', path: '/preview/6', icon: Landmark },
];

const dayLabel = { not_started: 'Not started', open: 'Open', closed: 'Closed' } as const;

export function NavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    state,
    pendingCount,
    toggleOnline,
    notify,
    resetDemo,
    signOut,
  } = useUntungKu();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90]">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
      />
      <aside className="absolute inset-y-0 right-0 flex w-[320px] max-w-[88vw] flex-col overflow-y-auto bg-white shadow-2xl">
        <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 px-4 pb-5 pt-4 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-sm font-black ring-1 ring-white/25">
                {state.profile.initials}
              </span>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-200">
                  UntungKu
                </p>
                <p className="truncate text-xs font-extrabold">{state.profile.businessName}</p>
                <p className="truncate text-[10px] font-medium text-emerald-100/80">
                  {state.profile.email}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-emerald-100 transition hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-1.5">
            <Pill tone="white" dot>
              {dayLabel[state.dayStatus]}
            </Pill>
            <Pill tone="white">{state.profile.ownerName}</Pill>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {links.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;
            return (
              <button
                key={link.path}
                type="button"
                onClick={() => go(link.path)}
                className={cn(
                  'flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3 text-left text-xs font-bold transition',
                  active
                    ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100'
                    : 'text-slate-600 hover:bg-slate-50',
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="flex-1">{link.label}</span>
                <ChevronRight className="h-3.5 w-3.5 opacity-40" />
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-200 p-3">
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
            className="flex min-h-[46px] w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 text-left text-[11px] font-bold text-slate-700"
          >
            {state.online ? (
              <Cloud className="h-4 w-4 text-emerald-600" />
            ) : (
              <CloudOff className="h-4 w-4 text-amber-600" />
            )}
            <span className="flex-1">{state.online ? 'Online — synced' : 'Offline — queued'}</span>
            <span className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
              Toggle
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              resetDemo();
              navigate('/preview/1');
              onClose();
            }}
            className="flex min-h-[46px] w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 text-left text-[11px] font-bold text-slate-600"
          >
            <RotateCcw className="h-4 w-4" />
            Reset demo data
          </button>

          <button
            type="button"
            onClick={() => {
              signOut();
              navigate('/preview/1');
              onClose();
            }}
            className="flex min-h-[46px] w-full items-center gap-2.5 rounded-xl px-3 text-left text-[11px] font-bold text-rose-600"
          >
            <User className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>
    </div>
  );
}
