import type { ReactNode } from 'react';

import type { ScreenId } from '../types';
import { FigureSwitcher } from './FigureSwitcher';
import { TopNav } from './TopNav';
import { VendorBottomNav } from './VendorBottomNav';

export function AppShell({
  children,
  activeScreen,
  nav = 'vendor',
  minimalNav = false,
  showBottomNav = false,
}: {
  children: ReactNode;
  activeScreen: ScreenId;
  nav?: 'vendor' | 'none';
  minimalNav?: boolean;
  showBottomNav?: boolean;
}) {
  return (
    <div className="min-h-screen bg-canvas">
      {nav === 'vendor' ? <TopNav minimal={minimalNav} /> : null}

      <main
        className={
          showBottomNav ? 'pb-32 lg:pb-12' : nav === 'vendor' ? 'pb-16 lg:pb-12' : ''
        }
      >
        {children}
      </main>

      {showBottomNav ? <VendorBottomNav activeScreen={activeScreen} /> : null}
      <FigureSwitcher activeScreen={activeScreen} hasBottomNav={showBottomNav} />
    </div>
  );
}
