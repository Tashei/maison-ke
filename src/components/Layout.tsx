import React from 'react';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchDrawer } from './SearchDrawer';
import { SavedDrawer } from './SavedDrawer';
import { BasketDrawer } from './BasketDrawer';
import { QuickViewModal } from './QuickViewModal';
import { SizeChartModal } from './SizeChartModal';
import { useStore } from '../context/StoreContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toastMessage } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ivory)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[var(--burgundy)] focus:text-[var(--ivory)] focus:px-4 focus:py-2 focus:text-xs"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      {/* Global Drawers & Modals */}
      <SearchDrawer />
      <SavedDrawer />
      <BasketDrawer />
      <QuickViewModal />
      <SizeChartModal />

      {/* Subtle live toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[var(--ink)] text-[var(--ivory)] px-4 py-3 text-xs border border-white/15 max-w-xs"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};
