import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ruler, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductBySku, getVariantStock } from '../data/products';
import { formatPkr } from '../config/brand';
import { SizeCode } from '../types';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewSku,
    setQuickViewSku,
    addToBasket,
    openSizeChart,
    brandInfo,
  } = useStore();

  const product = quickViewSku ? getProductBySku(quickViewSku) : undefined;
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState<Exclude<SizeCode, 'Custom'>>('M');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name ?? '');
      // Pick first in-stock size if available
      const firstAvailable = product.sizes.find(
        (s) => getVariantStock(product, s, product.colors[0]?.name ?? '') > 0
      );
      setSelectedSize(firstAvailable ?? 'M');
    }
  }, [product]);

  useEffect(() => {
    if (!quickViewSku) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewSku(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewSku, setQuickViewSku]);

  if (!quickViewSku || !product) return null;

  const stock = getVariantStock(product, selectedSize, selectedColor);
  const canAddRtw = product.isRtw && stock > 0;
  const subBrandName =
    product.brand === 'kraftor' ? brandInfo.kraftor.name : brandInfo.elaf.name;

  const handleAdd = () => {
    if (!canAddRtw) return;
    addToBasket({
      sku: product.sku,
      name: product.name,
      brand: product.brand,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
      unitPricePkr: product.pricePkr,
      priceOnQuote: product.priceOnQuote,
      isCustom: false,
    });
    setQuickViewSku(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--ink)]/55 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={() => setQuickViewSku(null)}
    >
      <div
        className="bg-[var(--ivory)] w-full max-w-3xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 hairline-all"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[var(--parchment)] aspect-[3/4] md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--ink-muted)] m-0">
                  {subBrandName} · {product.sku}
                </p>
                <h2 className="font-display text-3xl text-[var(--ink)] m-0 mt-1">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewSku(null)}
                aria-label="Close quick view"
                className="p-1 text-[var(--ink)] hover:text-[var(--burgundy)]"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>

            <p className="text-base font-medium tabular-nums text-[var(--ink)] m-0">
              {product.priceOnQuote
                ? `From ${formatPkr(product.pricePkr)} · Price to be confirmed`
                : formatPkr(product.pricePkr)}
            </p>

            <p className="text-sm text-[var(--ink-muted)] leading-relaxed m-0">
              {product.description}
            </p>

            {/* Inclusions */}
            <div className="pt-1">
              <p className="text-xs font-medium text-[var(--ink)] m-0 mb-1">
                {product.isCompleteSet ? 'Complete set includes:' : 'Single garment:'}
              </p>
              <ul className="text-xs text-[var(--ink-muted)] list-disc list-inside space-y-0.5">
                {product.inclusions.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>
            </div>

            {/* Colour selection */}
            <div className="pt-2">
              <p className="text-xs text-[var(--ink-muted)] m-0 mb-2">
                Colour: <span className="text-[var(--ink)] font-medium">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={`Select ${c.name}`}
                    className={`w-6 h-6 rounded-full border ${
                      c.name === selectedColor
                        ? 'border-[var(--ink)] ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--ivory)]'
                        : 'border-[var(--hairline-strong)]'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selection */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[var(--ink-muted)]">
                  Size: <span className="text-[var(--ink)] font-medium">{selectedSize}</span>
                  {product.isRtw && (
                    <span className="ml-2">
                      {stock > 0 ? `(${stock} in stock)` : '(Out of stock)'}
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openSizeChart(product.division === 'Men' ? 'men' : 'women')
                  }
                  className="text-xs underline underline-offset-4 text-[var(--burgundy)] inline-flex items-center gap-1"
                >
                  <Ruler size={12} />
                  Size Chart
                </button>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {product.sizes.map((size) => {
                  const variantStock = getVariantStock(product, size, selectedColor);
                  const outOfStock = product.isRtw && variantStock <= 0;
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 text-xs tabular-nums border transition-colors ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)]'
                          : outOfStock
                          ? 'border-[var(--hairline)] text-[var(--ink-subtle)] line-through'
                          : 'border-[var(--hairline-strong)] text-[var(--ink)] hover:border-[var(--ink)]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 hairline-t">
            {product.isRtw ? (
              <button
                type="button"
                disabled={!canAddRtw}
                onClick={handleAdd}
                className={`w-full py-3 px-4 text-xs font-medium transition-opacity ${
                  canAddRtw
                    ? 'bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-90'
                    : 'bg-[var(--parchment)] text-[var(--ink-subtle)] cursor-not-allowed'
                }`}
              >
                {canAddRtw ? 'Add to Basket' : 'Out of Stock in Selected Size'}
              </button>
            ) : (
              <Link
                to={`/custom-studio?sku=${product.sku}`}
                onClick={() => setQuickViewSku(null)}
                className="block w-full text-center py-3 px-4 text-xs font-medium bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-90"
              >
                Customise in Custom Studio
              </Link>
            )}

            <Link
              to={`/product/${product.sku}`}
              onClick={() => setQuickViewSku(null)}
              className="block w-full text-center py-2.5 px-4 text-xs border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
