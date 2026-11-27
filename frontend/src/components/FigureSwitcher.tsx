import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, RotateCcw, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { useUntungKu } from '../context/UntungKuContext';
import type { ScreenId } from '../types';
import { cn } from '../utils/format';

const screens: ScreenId[] = [1, 2, 3, 4, 5, 6];

export function FigureSwitcher({
  activeScreen,
  hasBottomNav = false,
}: {
  activeScreen: ScreenId;
  hasBottomNav?: boolean;
}) {
  const navigate = useNavigate();
  const { resetDemo } = useUntungKu();
  const [hidden, setHidden] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === 'h') {
        event.preventDefault();
        setHidden((current) => !current);
        return;
      }
      if (key === 'r') {
        event.preventDefault();
        resetDemo();
        navigate('/preview/1');
        return;
      }
      const numeric = Number.parseInt(key, 10);
      if (numeric >= 1 && numeric <= 6) {
        event.preventDefault();
        navigate(`/preview/${numeric}`);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, resetDemo]);

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className={cn(
          'fixed right-3 z-[60] flex h-9 items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-3 text-[10px] font-bold text-slate-200 shadow-lg opacity-30 transition hover:opacity-100',
          hasBottomNav ? 'bottom-[88px] lg:bottom-4' : 'bottom-4',
        )}
        aria-label="Show figure switcher (H)"
      >
        <Eye className="h-3.5 w-3.5" />
        Show bar
      </button>
    );
  }

  return (
    <>
      {!expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={cn(
            'fixed right-3 z-[60] flex h-9 items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/95 px-3 text-[10px] font-extrabold text-white shadow-lg lg:hidden',
            hasBottomNav ? 'bottom-[88px]' : 'bottom-4',
          )}
          aria-label="Expand figure switcher"
        >
          Fig 6.{activeScreen}
          <ChevronUp className="h-3 w-3" />
        </button>
      ) : null}

      <div
        className={cn(
          'fixed left-1/2 z-[60] -translate-x-1/2 rounded-2xl border border-slate-700 bg-slate-900/95 px-1.5 py-1.5 shadow-2xl backdrop-blur lg:right-4 lg:left-auto lg:bottom-4 lg:flex lg:translate-x-0',
          hasBottomNav ? 'bottom-[88px] lg:bottom-4' : 'bottom-4',
          !expanded && 'hidden',
        )}
      >
        <div className="flex items-center gap-0.5">
        {screens.map((screen) => (
          <button
            key={screen}
            type="button"
            onClick={() => navigate(`/preview/${screen}`)}
            className={cn(
              'rounded-xl px-2 py-1.5 text-[10px] font-extrabold tabular-nums transition',
              activeScreen === screen
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:bg-slate-800',
            )}
            aria-current={activeScreen === screen ? 'page' : undefined}
          >
            6.{screen}
          </button>
        ))}

        <span className="mx-1 h-4 w-px bg-slate-700" />

        <button
          type="button"
          onClick={() => {
            resetDemo();
            navigate('/preview/1');
          }}
          className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-amber-300"
          title="Reset demo data (R)"
          aria-label="Reset demo data"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setHidden(true)}
          className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          title="Hide bar (H)"
          aria-label="Hide figure switcher"
        >
          <X className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white lg:hidden"
          title="Collapse"
          aria-label="Collapse figure switcher"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
    </>
  );
}
