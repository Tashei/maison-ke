import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { Product, SizeCode } from '../types';
import { formatPkr } from '../config/brand';
import { getVariantStock } from '../data/products';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { brandInfo, isSaved, toggleSaved, addToBasket, setQuickViewSku } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? '');
  const [showQuickSizes, setShowQuickSizes] = useState(false);

  const saved = isSaved(product.sku);
  const subBrandName =
    product.brand === 'kraftor' ? brandInfo.kraftor.shortName : brandInfo.elaf.shortName;

  const handleQuickAdd = (size: Exclude<SizeCode, 'Custom'>) => {
    const stock = getVariantStock(product, size, selectedColor);
    if (stock <= 0 && !product.isMtoEligible) return;
    addToBasket({
      sku: product.sku,
      name: product.name,
      brand: product.brand,
      image: product.image,
      size,
      color: selectedColor,
      quantity: 1,
      unitPricePkr: product.pricePkr,
      priceOnQuote: product.priceOnQuote,
      isCustom: false,
    });
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setShowQuickSizes(true)}
      onMouseLeave={() => setShowQuickSizes(false)}
    >
      {/* Image frame */}
      <div className="relative aspect-[3/4] bg-[var(--parchment)] overflow-hidden editorial-frame hairline-all">
        <Link to={`/product/${product.sku}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={`${product.name} in ${selectedColor}`}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Top-left subtle badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[var(--ivory)]/92 text-[var(--ink)] text-[11px] px-2.5 py-1 border border-[var(--hairline)]">
            {product.badge}
          </span>
        )}

        {/* Top-right actions: Save & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleSaved(product.sku)}
            aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
            className={`w-8 h-8 flex items-center justify-center border border-[var(--hairline)] transition-colors ${
              saved
                ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                : 'bg-[var(--ivory)]/92 text-[var(--ink)] hover:bg-[var(--ivory)]'
            }`}
          >
            <Heart size={15} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewSku(product.sku)}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 flex items-center justify-center bg-[var(--ivory)]/92 text-[var(--ink)] border border-[var(--hairline)] hover:bg-[var(--ivory)] transition-colors"
          >
            <Eye size={15} strokeWidth={1.6} />
          </button>
        </div>

        {/* Quick-size bar for RTW items */}
        {product.isRtw && (
          <div
            className={`absolute inset-x-0 bottom-0 bg-[var(--ivory)]/95 hairline-t px-2.5 py-2 transition-opacity duration-200 ${
              showQuickSizes ? 'opacity-100' : 'opacity-0 pointer-events-none lg:group-focus-within:opacity-100 lg:group-focus-within:pointer-events-auto'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[11px] text-[var(--ink-muted)] mr-1">Quick add</span>
              <div className="flex items-center gap-1 flex-wrap">
                {product.sizes.map((size) => {
                  const stock = getVariantStock(product, size, selectedColor);
                  const disabled = stock <= 0;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleQuickAdd(size)}
                      title={disabled ? `${size} out of stock in ${selectedColor}` : `Add size ${size}`}
                      className={`text-[11px] px-1.5 py-0.5 border tabular-nums transition-colors ${
                        disabled
                          ? 'border-[var(--hairline)] text-[var(--ink-subtle)] line-through cursor-not-allowed'
                          : 'border-[var(--hairline-strong)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product meta */}
      <div className="pt-3.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>{subBrandName}</span>
          <span className="tabular-nums">{product.sku}</span>
        </div>

        <Link
          to={`/product/${product.sku}`}
          className="block font-display text-xl text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors leading-snug"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-sm font-medium tabular-nums text-[var(--ink)]">
            {product.priceOnQuote
              ? `From ${formatPkr(product.pricePkr)} · Price on Quote`
              : formatPkr(product.pricePkr)}
          </span>

          {/* Colour swatches */}
          <div className="flex items-center gap-1.5" role="group" aria-label={`Colours for ${product.name}`}>
            {product.colors.map((c) => {
              const active = c.name === selectedColor;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Select colour ${c.name}`}
                  title={c.name}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    active ? 'border-[var(--ink)] scale-110 ring-1 ring-[var(--ink)] ring-offset-1 ring-offset-[var(--ivory)]' : 'border-[var(--hairline-strong)]'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
};
