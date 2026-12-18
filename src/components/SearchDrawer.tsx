import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatPkr } from '../config/brand';

export const SearchDrawer: React.FC = () => {
  const { isSearchOpen, setSearchOpen, brandInfo } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.sku,
        p.name,
        p.category,
        p.fabricComposition,
        p.division,
        ...p.occasions,
        ...p.colors.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--ink)]/45 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalogue"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-[var(--ivory)] h-full flex flex-col hairline-l"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 hairline-b flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl text-[var(--ink)] m-0">Search {brandInfo.maisonName}</h2>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-[var(--ink)] hover:text-[var(--burgundy)]"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        {/* Search input */}
        <div className="px-6 py-4 hairline-b bg-[var(--parchment)]/50">
          <div className="relative flex items-center">
            <Search size={17} className="absolute left-3 text-[var(--ink-muted)]" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by garment, SKU (e.g. K-M01), fabric, or occasion..."
              className="w-full bg-[var(--ivory)] border border-[var(--hairline-strong)] pl-10 pr-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] rounded-[2px]"
            />
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2 text-xs text-[var(--ink-muted)]">
            <span>Suggested:</span>
            {['Sherwani', 'Bridal', 'Raw Silk', 'Mehndi', 'Blazer', 'E-W01'].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="underline underline-offset-4 hover:text-[var(--ink)]"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {results.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm text-[var(--ink-muted)] mx-auto">
                No garments matched “{query}”. Try searching by occasion (Baraat, Walima, Mehndi) or fabric (Raw Silk, Organza, Velvet).
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-sm underline underline-offset-4 text-[var(--burgundy)]"
              >
                Reset search
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--hairline)]">
              {results.map((product) => (
                <li key={product.sku} className="py-3.5">
                  <Link
                    to={`/product/${product.sku}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-4 group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-20 object-cover bg-[var(--parchment)] editorial-frame hairline-all shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[var(--ink-muted)] m-0">
                        {product.brand === 'kraftor'
                          ? brandInfo.kraftor.shortName
                          : brandInfo.elaf.shortName}{' '}
                        · {product.sku}
                      </p>
                      <p className="font-display text-lg text-[var(--ink)] group-hover:text-[var(--burgundy)] m-0 truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] m-0 truncate">
                        {product.occasions.join(', ')}
                      </p>
                    </div>
                    <span className="text-sm tabular-nums font-medium text-[var(--ink)] shrink-0">
                      {product.priceOnQuote ? 'Quote' : formatPkr(product.pricePkr)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
