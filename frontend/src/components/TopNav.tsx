import { useState } from 'react';
import { Cloud, CloudOff, ChevronRight, Menu, Upload } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useUntungKu } from '../context/UntungKuContext';
import { cn } from '../utils/format';
import { NavDrawer } from './NavDrawer';

const navLinks = [
  { label: 'Cash Flow', path: '/preview/2', wideOnly: false },
  { label: 'Receipts', path: '/preview/3', wideOnly: false },
  { label: 'Close Day', path: '/preview/4', wideOnly: false },
  { label: 'Reports', path: '/preview/5', wideOnly: false },
  { label: 'Profile', path: '/preview/1', wideOnly: true },
];

const statusStyles = {
  not_started: 'border-amber-300/40 bg-amber-400/15 text-amber-100',
  open: 'border-emerald-300/40 bg-emerald-400/15 text-emerald-100',
  closed: 'border-slate-300/30 bg-slate-900/40 text-slate-200',
} as const;

const statusLabel = {
  not_started: 'Not started',
  open: 'Open',
  closed: 'Closed',
} as const;

export function TopNav({ minimal = false }: { minimal?: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, notify, toggleOnline, pendingCount } = useUntungKu();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-emerald-950/20 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-800 shadow-sm">
        <div className="mx-auto flex h-14 w-full max-w-[1400px] items-center gap-2 px-4 lg:h-16 lg:gap-4 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/preview/1')}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xs font-black text-white ring-1 ring-white/25">
              {state.profile.initials}
            </span>
            <span className="min-w-0">
              <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-emerald-200/90">
                UntungKu
              </span>
              <span className="block truncate text-[11px] font-extrabold leading-tight text-white sm:text-xs">
                {state.profile.businessName}
              </span>
            </span>
          </button>

          {minimal ? (
            <div className="ml-auto flex items-center gap-1.5">
              <span className="hidden rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-100 sm:inline">
                Preview mode
              </span>
              <button
                type="button"
                onClick={() => navigate('/preview/2')}
                className="flex h-9 items-center gap-1 rounded-xl bg-white px-2.5 text-[11px] font-extrabold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
              >
                Continue
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <>
              <nav aria-label="Primary" className="ml-4 hidden items-center gap-0.5 lg:flex">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => navigate(link.path)}
                    className={cn(
                      'min-h-[36px] rounded-lg px-3 text-[11px] font-bold transition',
                      link.wideOnly && 'hidden xl:block',
                      location.pathname === link.path
                        ? 'bg-white/15 text-white shadow-sm'
                        : 'text-emerald-100/80 hover:bg-white/10 hover:text-white',
                    )}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="ml-auto flex items-center gap-1.5 lg:gap-2">
                <span
                  className={cn(
                    'hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide sm:inline-flex',
                    statusStyles[state.dayStatus],
                  )}
                  title={`Day status: ${statusLabel[state.dayStatus]}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {statusLabel[state.dayStatus]}
                </span>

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
                    'flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[10px] font-bold transition',
                    state.online
                      ? 'border-emerald-300/30 bg-emerald-400/15 text-emerald-100'
                      : 'border-amber-300/30 bg-amber-400/15 text-amber-100',
                  )}
                  aria-label={state.online ? 'Switch to offline mode' : 'Reconnect'}
                >
                  {state.online ? <Cloud className="h-3.5 w-3.5" /> : <CloudOff className="h-3.5 w-3.5" />}
                  <span className="hidden md:inline">{state.online ? 'Online' : 'Offline'}</span>
                </button>

                <span className="hidden rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-white md:inline">
                  Owner
                </span>

                <button
                  type="button"
                  onClick={() => navigate('/preview/upload')}
                  className={cn(
                    'flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-[11px] font-extrabold shadow-sm transition',
                    location.pathname === '/preview/upload'
                      ? 'bg-emerald-400 text-emerald-950'
                      : 'bg-white text-emerald-800 hover:bg-emerald-50',
                  )}
                >
                  <Upload className="h-4 w-4" />
                  <span className="hidden sm:inline">Upload</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="flex h-9 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-1.5 pr-2 text-white transition hover:bg-white/15"
                  aria-label="Open menu"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/15 text-[9px] font-black">
                    {state.profile.initials}
                  </span>
                  <Menu className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
