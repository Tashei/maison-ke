import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductBySku } from '../data/products';
import { formatPkr } from '../config/brand';

export const SavedDrawer: React.FC = () => {
  const { isSavedOpen, setSavedOpen, savedSkus, toggleSaved, brandInfo, setQuickViewSku } =
    useStore();

  useEffect(() => {
    if (!isSavedOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSavedOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSavedOpen, setSavedOpen]);

  if (!isSavedOpen) return null;

  const savedProducts = savedSkus
    .map((sku) => getProductBySku(sku))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--ink)]/45 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved items"
      onClick={() => setSavedOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[var(--ivory)] h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 hairline-b flex items-center justify-between">
          <h2 className="font-display text-2xl text-[var(--ink)] m-0">
            Saved Items ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={() => setSavedOpen(false)}
            aria-label="Close saved items"
            className="p-1.5 text-[var(--ink)] hover:text-[var(--burgundy)]"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-sm text-[var(--ink-muted)] mx-auto">
                Your shortlist is empty. Save garments from KRAFTOR or ELAF to compare silhouettes and fabrics.
              </p>
              <div className="flex justify-center gap-3">
                <Link
                  to="/men"
                  onClick={() => setSavedOpen(false)}
                  className="px-4 py-2 text-xs border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
                >
                  Shop Men
                </Link>
                <Link
                  to="/women"
                  onClick={() => setSavedOpen(false)}
                  className="px-4 py-2 text-xs border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
                >
                  Shop Women
                </Link>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--hairline)]">
              {savedProducts.map((product) => (
                <li key={product.sku} className="py-4 flex gap-4">
                  <Link
                    to={`/product/${product.sku}`}
                    onClick={() => setSavedOpen(false)}
                    className="shrink-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-24 object-cover bg-[var(--parchment)] editorial-frame hairline-all"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[var(--ink-muted)] m-0">
                        {product.brand === 'kraftor'
                          ? brandInfo.kraftor.shortName
                          : brandInfo.elaf.shortName}{' '}
                        · {product.sku}
                      </p>
                      <Link
                        to={`/product/${product.sku}`}
                        onClick={() => setSavedOpen(false)}
                        className="font-display text-lg text-[var(--ink)] hover:text-[var(--burgundy)] block truncate"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm tabular-nums text-[var(--ink)] m-0 mt-0.5">
                        {product.priceOnQuote ? 'Price on Quote' : formatPkr(product.pricePkr)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSavedOpen(false);
                          setQuickViewSku(product.sku);
                        }}
                        className="text-xs underline underline-offset-4 text-[var(--burgundy)]"
                      >
                        Select size
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaved(product.sku)}
                        aria-label={`Remove ${product.name} from saved items`}
                        className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center gap-1"
                      >
                        <Trash2 size={13} />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
