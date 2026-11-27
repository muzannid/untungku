import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { cn } from '../utils/format';

export interface SidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export function DesktopSidebar({
  items,
  active,
  onSelect,
  tone = 'light',
  brand,
  brandSub,
}: {
  items: SidebarItem[];
  active: string;
  onSelect: (id: string) => void;
  tone?: 'light' | 'dark';
  brand: string;
  brandSub?: string;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const dark = tone === 'dark';

  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen shrink-0 flex-col border-r transition-all duration-300',
        collapsed ? 'w-[76px]' : 'w-[248px]',
        dark ? 'border-slate-800 bg-slate-950 text-slate-200' : 'border-slate-200 bg-white text-slate-700',
      )}
    >
      <div className={cn('flex items-center gap-3 px-4 py-5', collapsed && 'justify-center px-2')}>
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white shadow-sm',
            dark ? 'bg-gradient-to-br from-emerald-500 to-teal-400' : 'bg-gradient-to-br from-emerald-700 to-teal-600',
          )}
        >
          U
        </span>
        {!collapsed ? (
          <div className="min-w-0">
            <p className={cn('truncate text-sm font-extrabold tracking-tight', dark ? 'text-white' : 'text-slate-900')}>
              {brand}
            </p>
            {brandSub ? (
              <p className={cn('truncate text-[10px] font-semibold uppercase tracking-[0.12em]', dark ? 'text-slate-500' : 'text-slate-400')}>
                {brandSub}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <nav className="flex-1 space-y-1 px-2.5 py-2">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition',
                collapsed && 'justify-center px-2',
                selected
                  ? dark
                    ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
                    : 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100'
                  : dark
                    ? 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900',
              )}
              title={collapsed ? item.label : undefined}
              aria-current={selected ? 'page' : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed ? <span className="flex-1 truncate">{item.label}</span> : null}
              {!collapsed && item.badge ? (
                <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] font-black text-white">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => setCollapsed((current) => !current)}
        className={cn(
          'm-2.5 flex min-h-[40px] items-center justify-center gap-2 rounded-xl border text-[11px] font-bold transition',
          dark
            ? 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-100'
            : 'border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-800',
        )}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        {!collapsed ? 'Collapse' : null}
      </button>
    </aside>
  );
}
