import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/men', label: 'Men' },
  { to: '/women', label: 'Women' },
  { to: '/ready-to-wear', label: 'Ready to Wear' },
  { to: '/custom-studio', label: 'Custom Studio' },
  { to: '/trade', label: 'Trade Orders' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const {
    brandInfo,
    basketCount,
    savedSkus,
    setSearchOpen,
    setSavedOpen,
    setBasketOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--ivory)]/95 backdrop-blur-sm hairline-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 -ml-2 text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>

        {/* Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-2xl sm:text-[26px] tracking-tight text-[var(--ink)] hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          {brandInfo.maisonName}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[14px] py-1 transition-colors border-b ${
                  isActive
                    ? 'text-[var(--burgundy)] border-[var(--burgundy)] font-medium'
                    : 'text-[var(--ink)]/85 border-transparent hover:text-[var(--ink)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Utility actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="p-2 text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors flex items-center gap-1.5 text-sm"
            aria-label="Open search"
          >
            <Search size={18} strokeWidth={1.6} />
            <span className="hidden xl:inline text-[13px]">Search</span>
          </button>

          <button
            type="button"
            onClick={() => setSavedOpen(true)}
            className="relative p-2 text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors flex items-center gap-1.5 text-sm"
            aria-label={`Saved items (${savedSkus.length})`}
          >
            <Heart size={18} strokeWidth={1.6} />
            {savedSkus.length > 0 && (
              <span className="tabular-nums text-[11px] font-medium bg-[var(--parchment)] text-[var(--ink)] px-1.5 py-0.5 rounded-sm border border-[var(--hairline)]">
                {savedSkus.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setBasketOpen(true)}
            className="relative p-2 text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors flex items-center gap-1.5 text-sm"
            aria-label={`Shopping basket (${basketCount} items)`}
          >
            <ShoppingBag size={18} strokeWidth={1.6} />
            <span className="tabular-nums text-[12px] font-medium">
              {basketCount > 0 ? `(${basketCount})` : ''}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[var(--ivory)] hairline-t px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-2 text-base hairline-b last:border-b-0 ${
                  isActive
                    ? 'text-[var(--burgundy)] font-medium'
                    : 'text-[var(--ink)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/project-insights"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-3 px-2 text-sm text-[var(--ink-muted)]"
          >
            Project Insights (Academic Hub)
          </Link>
        </nav>
      )}
    </header>
  );
};
