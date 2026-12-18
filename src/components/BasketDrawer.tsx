import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPkr } from '../config/brand';

export const BasketDrawer: React.FC = () => {
  const {
    isBasketOpen,
    setBasketOpen,
    basket,
    basketCount,
    basketSubtotalPkr,
    shippingPkr,
    basketTotalPkr,
    updateQuantity,
    removeFromBasket,
    brandInfo,
  } = useStore();

  useEffect(() => {
    if (!isBasketOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBasketOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBasketOpen, setBasketOpen]);

  if (!isBasketOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--ink)]/45 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping basket"
      onClick={() => setBasketOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[var(--ivory)] h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 hairline-b flex items-center justify-between">
          <h2 className="font-display text-2xl text-[var(--ink)] m-0">
            Basket ({basketCount})
          </h2>
          <button
            type="button"
            onClick={() => setBasketOpen(false)}
            aria-label="Close basket"
            className="p-1.5 text-[var(--ink)] hover:text-[var(--burgundy)]"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {basket.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-sm text-[var(--ink-muted)] mx-auto">
                Your basket is currently empty. Explore Ready to Wear or commission a piece in Custom Studio.
              </p>
              <Link
                to="/ready-to-wear"
                onClick={() => setBasketOpen(false)}
                className="inline-block px-5 py-2.5 text-xs bg-[var(--burgundy)] text-[var(--ivory)]"
              >
                Explore Ready to Wear
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--hairline)]">
              {basket.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-[var(--parchment)] editorial-frame hairline-all shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.sku}`}
                        onClick={() => setBasketOpen(false)}
                        className="font-display text-lg text-[var(--ink)] hover:text-[var(--burgundy)] leading-snug"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromBasket(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[var(--ink-muted)] hover:text-[var(--ink)] p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] m-0 mt-0.5">
                      {item.brand === 'kraftor'
                        ? brandInfo.kraftor.shortName
                        : brandInfo.elaf.shortName}{' '}
                      · {item.color} · Size {item.size}
                    </p>
                    {item.isCustom && item.customSpec && (
                      <p className="text-[11px] text-[var(--burgundy)] m-0 mt-1">
                        Custom Studio · {item.customSpec.fabricOption} · {item.customSpec.embroideryTier}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[var(--hairline-strong)]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[var(--ink)] hover:bg-[var(--parchment)]"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-3 text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 text-[var(--ink)] hover:bg-[var(--parchment)]"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="text-sm tabular-nums font-medium text-[var(--ink)]">
                        {item.priceOnQuote
                          ? 'Quote Pending'
                          : formatPkr(item.unitPricePkr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {basket.length > 0 && (
          <div className="px-6 py-5 hairline-t bg-[var(--parchment)]/60 space-y-3">
            <div className="flex justify-between text-sm text-[var(--ink-muted)]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[var(--ink)]">
                {formatPkr(basketSubtotalPkr)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-[var(--ink-muted)]">
              <span>Pakistan Standard Delivery</span>
              <span className="tabular-nums text-[var(--ink)]">
                {formatPkr(shippingPkr)}
              </span>
            </div>
            <div className="flex justify-between text-base font-medium text-[var(--ink)] pt-2 hairline-t">
              <span>Estimated Total</span>
              <span className="tabular-nums">{formatPkr(basketTotalPkr)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link
                to="/basket"
                onClick={() => setBasketOpen(false)}
                className="text-center py-2.5 px-4 text-xs border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
              >
                View Basket
              </Link>
              <Link
                to="/checkout"
                onClick={() => setBasketOpen(false)}
                className="text-center py-2.5 px-4 text-xs bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-90 transition-opacity"
              >
                Checkout (Demo)
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
