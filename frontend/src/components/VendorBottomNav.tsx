import { BarChart3, Camera, Lock, Plus, Wallet } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useUntungKu } from '../context/UntungKuContext';
import type { ScreenId } from '../types';
import { cn } from '../utils/format';

const items: Array<{
  id: string;
  screen: ScreenId;
  label: string;
  icon: typeof Wallet;
  path: string;
}> = [
  { id: 'cashflow', screen: 2, label: 'Cash Flow', icon: Wallet, path: '/preview/2' },
  { id: 'receipts', screen: 3, label: 'Receipts', icon: Camera, path: '/preview/3' },
  { id: 'close', screen: 4, label: 'Close Day', icon: Lock, path: '/preview/4' },
  { id: 'reports', screen: 5, label: 'Reports', icon: BarChart3, path: '/preview/5' },
];

export function VendorBottomNav({ activeScreen }: { activeScreen: ScreenId }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { queuedUploads } = useUntungKu();

  const renderItem = (item: (typeof items)[number]) => {
    const Icon = item.icon;
    const active = location.pathname === item.path || activeScreen === item.screen;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => navigate(item.path)}
        className={cn(
          'flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[9px] font-bold transition',
          active ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:text-slate-700',
        )}
        aria-current={active ? 'page' : undefined}
      >
        <Icon className={cn('h-5 w-5', active ? 'text-emerald-700' : 'text-slate-400')} />
        {item.label}
      </button>
    );
  };

  return (
    <nav
      aria-label="Vendor navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto grid w-full max-w-[480px] grid-cols-5 items-end px-2 pb-1 pt-1">
        {renderItem(items[0])}
        {renderItem(items[1])}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/preview/upload')}
            className={cn(
              'relative -mt-6 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-white transition active:scale-95',
              location.pathname === '/preview/upload'
                ? 'bg-emerald-800'
                : 'bg-gradient-to-br from-emerald-600 to-teal-600',
            )}
            aria-label="Upload receipts"
          >
            <Plus className="h-6 w-6" />
            {queuedUploads > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-black text-white ring-2 ring-white">
                {queuedUploads}
              </span>
            ) : null}
          </button>
        </div>

        {renderItem(items[2])}
        {renderItem(items[3])}
      </div>
    </nav>
  );
}
