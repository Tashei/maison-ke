import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPkr } from '../config/brand';

export const BasketPage: React.FC = () => {
  const {
    basket,
    basketCount,
    basketSubtotalPkr,
    shippingPkr,
    basketTotalPkr,
    updateQuantity,
    removeFromBasket,
    clearBasket,
    brandInfo,
  } = useStore();

  const hasCustomItems = basket.some((item) => item.isCustom);
  const hasQuoteItems = basket.some((item) => item.priceOnQuote);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="pb-8 hairline-b flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[var(--burgundy)] m-0">Your Selection</p>
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-2 mb-0">
            Shopping Basket ({basketCount})
          </h1>
        </div>
        {basket.length > 0 && (
          <button
            type="button"
            onClick={clearBasket}
            className="text-xs text-[var(--ink-muted)] hover:text-[var(--burgundy)] underline underline-offset-4"
          >
            Clear Basket
          </button>
        )}
      </header>

      {basket.length === 0 ? (
        <section
          aria-label="Empty basket"
          className="py-16 text-center max-w-xl mx-auto space-y-6"
        >
          <div className="space-y-2">
            <h2 className="font-display text-3xl text-[var(--ink)] m-0">
              Your basket is empty
            </h2>
            <p className="text-sm text-[var(--ink-muted)] mx-auto">
              Explore Ready to Wear ensembles or commission a made-to-order piece in Custom
              Studio.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/men"
              className="px-5 py-2.5 text-xs border border-[var(--hairline-strong)] text-[var(--ink)] hover:bg-[var(--parchment)]"
            >
              Shop Menswear
            </Link>
            <Link
              to="/women"
              className="px-5 py-2.5 text-xs border border-[var(--hairline-strong)] text-[var(--ink)] hover:bg-[var(--parchment)]"
            >
              Shop Womenswear
            </Link>
            <Link
              to="/ready-to-wear"
              className="px-5 py-2.5 text-xs bg-[var(--ink)] text-[var(--ivory)]"
            >
              Ready to Wear
            </Link>
            <Link
              to="/custom-studio"
              className="px-5 py-2.5 text-xs bg-[var(--burgundy)] text-[var(--ivory)]"
            >
              Open Custom Studio
            </Link>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Line Items */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[var(--hairline)] m-0 p-0 list-none border-t border-b border-[var(--hairline)]">
              {basket.map((item) => {
                const brandLabel =
                  item.brand === 'kraftor'
                    ? brandInfo.kraftor.shortName
                    : brandInfo.elaf.shortName;
                const spec = item.customSpec;
                const measurementEntries = spec
                  ? Object.entries(spec.measurements)
                  : [];

                return (
                  <li key={item.id} className="py-6 flex flex-col sm:flex-row gap-5">
                    <Link
                      to={`/product/${item.sku}`}
                      className="w-24 h-32 shrink-0 bg-[var(--parchment)] editorial-frame hairline-all overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] tabular-nums text-[var(--ink-muted)] m-0">
                            {brandLabel} · {item.sku}
                          </p>
                          <Link
                            to={`/product/${item.sku}`}
                            className="font-display text-2xl text-[var(--ink)] hover:text-[var(--burgundy)] leading-snug"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromBasket(item.id)}
                          aria-label={`Remove ${item.name} from basket`}
                          className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--burgundy)]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <p className="text-xs text-[var(--ink-muted)] m-0">
                        Colour: <strong className="font-medium text-[var(--ink)]">{item.color}</strong>{' '}
                        · Size: <strong className="font-medium text-[var(--ink)]">{item.size}</strong>
                      </p>

                      {item.isCustom && spec && (
                        <div className="p-3 bg-[var(--parchment)] border border-[var(--hairline)] text-xs space-y-1">
                          <p className="font-medium text-[var(--burgundy)] m-0">
                            Custom Studio Specification
                          </p>
                          <p className="text-[var(--ink)] m-0">
                            {spec.garmentType} · Fabric: {spec.fabricOption}
                            {spec.fabricSurchargePkr > 0 &&
                              ` (+${formatPkr(spec.fabricSurchargePkr)})`}
                            {' · '}Embroidery: {spec.embroideryTier}
                            {spec.embroiderySurchargePkr > 0 &&
                              ` (+${formatPkr(spec.embroiderySurchargePkr)})`}
                          </p>
                          {measurementEntries.length > 0 && (
                            <p className="text-[var(--ink-muted)] m-0 tabular-nums">
                              Measurements ({spec.unit}):{' '}
                              {measurementEntries
                                .map(([k, v]) => `${k} ${v}${spec.unit}`)
                                .join(' · ')}
                            </p>
                          )}
                          {spec.eventDate && (
                            <p className="text-[var(--ink-muted)] m-0 tabular-nums">
                              Target Event Date: {spec.eventDate}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="inline-flex items-center border border-[var(--hairline-strong)]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="p-2 text-[var(--ink)] hover:bg-[var(--parchment)]"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 text-xs tabular-nums font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="p-2 text-[var(--ink)] hover:bg-[var(--parchment)]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <p className="text-[11px] text-[var(--ink-muted)] m-0">
                            {item.priceOnQuote
                              ? 'Price on quote'
                              : `${formatPkr(item.unitPricePkr)} each`}
                          </p>
                          <p className="text-sm font-medium text-[var(--ink)] m-0">
                            {item.priceOnQuote
                              ? 'To be confirmed'
                              : formatPkr(item.unitPricePkr * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="pt-6 flex flex-wrap gap-4 text-xs">
              <Link
                to="/ready-to-wear"
                className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--burgundy)]"
              >
                Continue shopping Ready to Wear
              </Link>
              <Link
                to="/custom-studio"
                className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--burgundy)]"
              >
                Add another Custom Studio piece
              </Link>
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="border border-[var(--hairline)] bg-[var(--parchment)] p-6 space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                Order Summary
              </h2>

              <dl className="space-y-2.5 text-xs m-0 tabular-nums">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">Subtotal</dt>
                  <dd className="m-0 font-medium text-[var(--ink)]">
                    {formatPkr(basketSubtotalPkr)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--ink-muted)]">
                    {hasCustomItems
                      ? 'Demo Shipping (Proposed Custom/RTW Rate)'
                      : 'Demo Shipping (Pakistan RTW)'}
                  </dt>
                  <dd className="m-0 text-[var(--ink)]">{formatPkr(shippingPkr)}</dd>
                </div>
                <div className="flex justify-between gap-2 pt-3 hairline-t text-base font-medium">
                  <dt>Final Total</dt>
                  <dd className="m-0 text-[var(--burgundy)]">
                    {hasQuoteItems
                      ? `${formatPkr(basketTotalPkr)} + Quote`
                      : formatPkr(basketTotalPkr)}
                  </dd>
                </div>
              </dl>

              <p className="text-[11px] text-[var(--ink-muted)] m-0 leading-relaxed">
                Prices are illustrative demo figures; applicable taxes would be confirmed at
                real launch.
              </p>

              <Link
                to="/checkout"
                className="block w-full text-center py-3 text-xs font-medium bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-95"
              >
                Proceed to Demo Checkout
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default BasketPage;
