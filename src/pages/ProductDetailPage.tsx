import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Ruler,
  X,
  ZoomIn,
} from 'lucide-react';
import { getProductBySku, getVariantStock } from '../data/products';
import { formatPkr } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { SizeCode } from '../types';
import { ProductCard } from '../components/ProductCard';

type GalleryViewIndex = 0 | 1 | 2 | 3;

export const ProductDetailPage: React.FC = () => {
  const { sku } = useParams<{ sku: string }>();
  const product = sku ? getProductBySku(sku) : undefined;
  const {
    brandInfo,
    addToBasket,
    isSaved,
    toggleSaved,
    openSizeChart,
    trackEvent,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0]?.name ?? ''
  );
  const [selectedSize, setSelectedSize] = useState<
    Exclude<SizeCode, 'Custom'> | ''
  >('');
  const [quantity, setQuantity] = useState(1);
  const [activeView, setActiveView] = useState<GalleryViewIndex>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Reset state when SKU changes & track product_view
  useEffect(() => {
    if (!product) return;
    setSelectedColor(product.colors[0]?.name ?? '');
    const firstAvailableSize = product.sizes.find(
      (sz) => getVariantStock(product, sz, product.colors[0]?.name ?? '') > 0
    );
    setSelectedSize(firstAvailableSize ?? '');
    setQuantity(1);
    setActiveView(0);
    setLightboxOpen(false);
    setJustAdded(false);
    trackEvent('product_view', { sku: product.sku, segment: 'B2C' });
  }, [product?.sku, trackEvent]);

  // Keyboard navigation for gallery / lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveView((prev) => ((prev + 1) % 4) as GalleryViewIndex);
      } else if (e.key === 'ArrowLeft') {
        setActiveView((prev) => ((prev + 3) % 4) as GalleryViewIndex);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-4xl text-[var(--ink)]">
          Garment not found
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-muted)]">
          The requested SKU could not be located in the current collection.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/men"
            className="px-5 py-2.5 bg-[var(--ink)] text-[var(--ivory)] text-xs font-medium editorial-frame"
          >
            Shop Men
          </Link>
          <Link
            to="/women"
            className="px-5 py-2.5 hairline-all bg-[var(--ivory)] text-[var(--ink)] text-xs font-medium editorial-frame"
          >
            Shop Women
          </Link>
        </div>
      </div>
    );
  }

  const subBrand =
    product.brand === 'kraftor' ? brandInfo.kraftor : brandInfo.elaf;
  const divisionPath = product.division === 'Men' ? '/men' : '/women';
  const saved = isSaved(product.sku);

  const selectedStock = selectedSize
    ? getVariantStock(product, selectedSize, selectedColor)
    : 0;
  const unavailableSizes = product.sizes.filter(
    (sz) => getVariantStock(product, sz, selectedColor) <= 0
  );
  const anyStockInColor = product.sizes.some(
    (sz) => getVariantStock(product, sz, selectedColor) > 0
  );

  const galleryViews = [
    {
      label: 'Front Hero',
      alt: `${product.name} in ${selectedColor} — front editorial presentation`,
      caption: `${product.name} in ${selectedColor}`,
    },
    {
      label: 'Fabric & Detail Macro',
      alt: `${product.name} macro texture detail — ${product.fabricComposition}`,
      caption: `Fabric & Detail Macro: ${product.fabricComposition}`,
    },
    {
      label: 'Full Styling View',
      alt: `${product.name} full silhouette styling for ${product.occasions.join(', ')}`,
      caption: `Full Styling View · Suited for ${product.occasions.join(', ')}`,
    },
    {
      label: 'Back & Construction Spec',
      alt: `${product.name} Atelier Construction Spec and back-cut architecture`,
      caption: 'Atelier Construction Spec / Placeholder',
    },
  ];

  const handleAddToBasket = () => {
    if (!selectedSize || selectedStock <= 0) return;
    addToBasket(
      {
        sku: product.sku,
        name: product.name,
        brand: product.brand,
        image: product.image,
        size: selectedSize,
        color: selectedColor,
        quantity,
        unitPricePkr: product.pricePkr,
        priceOnQuote: product.priceOnQuote,
        isCustom: false,
      },
      false
    );
    setJustAdded(true);
  };

  const relatedProducts = product.relatedSkus
    .map((s) => getProductBySku(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const matchingLooks = (product.matchingLookSkus ?? [])
    .map((s) => getProductBySku(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const renderGalleryStage = (isLightbox: boolean) => {
    const heightClass = isLightbox ? 'h-[72vh] max-h-[680px]' : 'aspect-[3/4]';
    if (activeView === 0) {
      return (
        <div className={`relative w-full ${heightClass} bg-[var(--parchment)] overflow-hidden`}>
          <img
            src={product.image}
            alt={galleryViews[0].alt}
            className={`w-full h-full ${isLightbox ? 'object-contain' : 'object-cover object-center'}`}
          />
        </div>
      );
    }

    if (activeView === 1) {
      return (
        <div className={`relative w-full ${heightClass} bg-[var(--parchment)] overflow-hidden`}>
          <img
            src={product.image}
            alt={galleryViews[1].alt}
            style={{ objectPosition: product.detailCropFocus }}
            className="w-full h-full object-cover scale-[1.85] origin-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-[var(--ink)]/82 text-[var(--ivory)] px-4 py-3 text-xs">
            <span className="font-medium">Fabric &amp; Weave Macro:</span>{' '}
            {product.fabricComposition}
          </div>
        </div>
      );
    }

    if (activeView === 2) {
      return (
        <div
          className={`relative w-full ${heightClass} bg-[var(--parchment)] overflow-hidden flex flex-col justify-between p-5 sm:p-6`}
        >
          <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden bg-[var(--ivory)] hairline-all p-3">
            <img
              src={product.image}
              alt={galleryViews[2].alt}
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="mt-4 pt-3 hairline-t flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
            <span>Silhouette: {product.silhouette}</span>
            <span>Occasions: {product.occasions.join(' · ')}</span>
          </div>
        </div>
      );
    }

    // View 3: Back & Construction Spec View
    return (
      <div
        className={`relative w-full ${heightClass} bg-[var(--ivory)] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 pb-3 hairline-b">
            <span className="text-xs font-medium text-[var(--burgundy)]">
              Atelier Construction Spec / Placeholder
            </span>
            <span className="text-xs text-[var(--ink-muted)] tabular-nums">
              {product.sku}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl text-[var(--ink)]">
            Back-Cut &amp; Garment Architecture
          </h3>
          <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">
            {product.silhouette}. {product.fitNotes}
          </p>

          <div className="mt-5 space-y-2">
            <p className="text-xs font-medium text-[var(--ink)]">
              Construction details
            </p>
            <ul className="space-y-1.5 text-xs text-[var(--ink-muted)]">
              {product.constructionNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--gold)] shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-4 hairline-t">
            <p className="text-xs font-medium text-[var(--ink)]">
              Included pieces ({product.isCompleteSet ? 'Complete Set' : 'Single Garment'})
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-[var(--ink-muted)]">
              {product.inclusions.map((piece) => (
                <li key={piece}>• {piece}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 pt-3 hairline-t text-[11px] text-[var(--ink-subtle)]">
          Photographic back-angle plates are replaced by studio photography prior to commercial launch.
        </p>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[var(--ink-muted)] mb-6">
        <Link to="/" className="hover:text-[var(--ink)]">Home</Link>
        <span className="mx-2">/</span>
        <Link to={divisionPath} className="hover:text-[var(--ink)]">
          {subBrand.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--ink)]">{product.name}</span>
      </nav>

      {/* Main 2-column PDP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: 4-View Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative hairline-all editorial-frame overflow-hidden bg-[var(--parchment)]">
            {renderGalleryStage(false)}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen gallery lightbox"
              className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--ivory)]/92 text-[var(--ink)] text-xs hairline-all editorial-frame hover:bg-[var(--ivory)]"
            >
              <ZoomIn size={14} />
              <span>Zoom</span>
            </button>
          </div>

          {/* 4 Thumbnails */}
          <div className="grid grid-cols-4 gap-3" role="tablist" aria-label="Garment gallery views">
            {galleryViews.map((view, idx) => {
              const viewIdx = idx as GalleryViewIndex;
              const active = activeView === viewIdx;
              return (
                <button
                  key={view.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveView(viewIdx)}
                  className={`text-left p-2 hairline-all editorial-frame transition-colors ${
                    active
                      ? 'border-[var(--ink)] bg-[var(--parchment)]'
                      : 'bg-[var(--ivory)] hover:bg-[var(--parchment)]/55'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[var(--parchment)] overflow-hidden mb-1.5 flex items-center justify-center">
                    {viewIdx === 3 ? (
                      <span className="text-[10px] leading-tight text-center px-1 text-[var(--ink-muted)] font-medium">
                        Construction Spec
                      </span>
                    ) : (
                      <img
                        src={product.image}
                        alt={view.label}
                        style={
                          viewIdx === 1
                            ? { objectPosition: product.detailCropFocus }
                            : undefined
                        }
                        className={`w-full h-full object-cover ${
                          viewIdx === 1 ? 'scale-[1.7]' : ''
                        }`}
                      />
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-[var(--ink)] truncate">
                    {view.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="pb-5 hairline-b">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span>{subBrand.name}</span>
              <span className="tabular-nums">SKU {product.sku}</span>
            </div>

            <h1 className="mt-2 font-display text-3xl sm:text-4xl text-[var(--ink)] leading-tight">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <p className="text-xl font-medium tabular-nums text-[var(--ink)]">
                {product.priceOnQuote
                  ? `From ${formatPkr(product.pricePkr)} · Price on Quote`
                  : formatPkr(product.pricePkr)}
              </p>
              <span className="text-xs px-2.5 py-0.5 bg-[var(--parchment)] hairline-all text-[var(--ink)]">
                {product.isCompleteSet ? 'Complete Set' : 'Single Garment'}
              </span>
              {product.isRtw ? (
                <span className="text-xs px-2.5 py-0.5 bg-[var(--olive)]/12 text-[var(--olive)] border border-[var(--olive)]/25">
                  Ready to Wear
                </span>
              ) : (
                <span className="text-xs px-2.5 py-0.5 bg-[var(--burgundy)]/10 text-[var(--burgundy)] border border-[var(--burgundy)]/25">
                  Made to Order
                </span>
              )}
            </div>

            <p className="mt-4 text-sm text-[var(--ink-muted)] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Colour Selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-[var(--ink-muted)]">Colour</span>
              <span className="font-medium text-[var(--ink)]">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colors.map((c) => {
                const active = c.name === selectedColor;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => {
                      setSelectedColor(c.name);
                      const firstValid = product.sizes.find(
                        (sz) => getVariantStock(product, sz, c.name) > 0
                      );
                      setSelectedSize(firstValid ?? '');
                      setJustAdded(false);
                    }}
                    aria-label={`Select colour ${c.name}`}
                    className={`flex items-center gap-2 px-3 py-1.5 hairline-all editorial-frame text-xs ${
                      active
                        ? 'border-[var(--ink)] bg-[var(--parchment)] font-medium'
                        : 'bg-[var(--ivory)]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-[var(--hairline-strong)]"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + View Size Chart */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs text-[var(--ink-muted)]">
                Select size (Ready to Wear)
              </span>
              <button
                type="button"
                onClick={() =>
                  openSizeChart(product.division === 'Men' ? 'men' : 'women')
                }
                className="inline-flex items-center gap-1.5 text-xs text-[var(--burgundy)] hover:underline underline-offset-2"
              >
                <Ruler size={13} />
                <span>View Size Chart</span>
              </button>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {product.sizes.map((size) => {
                const stock = getVariantStock(product, size, selectedColor);
                const disabled = stock <= 0;
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      setSelectedSize(size);
                      setJustAdded(false);
                    }}
                    className={`py-2 text-xs tabular-nums hairline-all editorial-frame transition-colors ${
                      disabled
                        ? 'bg-[var(--parchment)]/40 text-[var(--ink-subtle)] line-through cursor-not-allowed'
                        : active
                        ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)] font-medium'
                        : 'bg-[var(--ivory)] text-[var(--ink)] hover:border-[var(--ink)]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {unavailableSizes.length > 0 && (
              <p className="mt-2 text-xs text-[var(--ink-muted)]">
                Unavailable in {selectedColor}: {unavailableSizes.join(', ')} (out of ready-to-wear stock — commission any size in{' '}
                <Link
                  to={`/custom-studio?sku=${product.sku}`}
                  className="text-[var(--burgundy)] underline underline-offset-2"
                >
                  Custom Studio
                </Link>
                ).
              </p>
            )}
          </div>

          {/* Quantity + Stock / Delivery Estimate */}
          <div className="p-4 bg-[var(--parchment)]/55 hairline-all editorial-frame space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">Availability</span>
              <span className="font-medium text-[var(--ink)] tabular-nums">
                {selectedSize && selectedStock > 0
                  ? `${selectedStock} in stock (${selectedSize})`
                  : anyStockInColor
                  ? 'Select an available size'
                  : 'Made to Order only'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">Estimated delivery</span>
              <span className="text-[var(--ink)]">
                {product.isRtw && selectedStock > 0
                  ? '2–4 working days across Pakistan (estimate)'
                  : `${product.leadTimeWeeks ?? '4–6 weeks'} atelier production (estimate)`}
              </span>
            </div>
          </div>

          {/* Quantity & Primary Actions */}
          <div className="space-y-3">
            {product.isRtw && anyStockInColor && !product.priceOnQuote && (
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center hairline-all editorial-frame bg-[var(--ivory)]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[var(--ink)] hover:bg-[var(--parchment)]"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-3 text-sm tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(Math.max(1, selectedStock), q + 1)
                      )
                    }
                    className="p-2.5 text-[var(--ink)] hover:bg-[var(--parchment)]"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!selectedSize || selectedStock <= 0}
                  onClick={handleAddToBasket}
                  className="flex-1 py-3 px-5 bg-[var(--ink)] text-[var(--ivory)] text-sm font-medium editorial-frame hover:bg-[var(--burgundy)] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  Add to Basket
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaved(product.sku)}
                  aria-label={saved ? 'Remove from saved' : 'Save item'}
                  className={`p-3 hairline-all editorial-frame transition-colors ${
                    saved
                      ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                      : 'bg-[var(--ivory)] text-[var(--ink)] hover:bg-[var(--parchment)]'
                  }`}
                >
                  <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>
            )}

            <Link
              to={`/custom-studio?sku=${product.sku}`}
              className="block w-full text-center py-3 px-5 hairline-all editorial-frame bg-[var(--ivory)] text-[var(--ink)] text-sm font-medium hover:bg-[var(--parchment)] transition-colors"
            >
              Customise This Design
            </Link>

            {product.tradeEligible && (
              <Link
                to={`/trade?sku=${product.sku}`}
                className="block text-center text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] underline underline-offset-2 pt-1"
              >
                Ordering for a boutique or wedding party? Request Trade Quote
              </Link>
            )}
          </div>

          {/* Post-add feedback panel */}
          {justAdded && (
            <div
              role="status"
              className="p-4 bg-[var(--parchment)] hairline-all editorial-frame space-y-3"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                <Check size={16} className="text-[var(--olive)]" />
                <span>
                  Added {product.name} ({selectedSize}, {selectedColor}) to your basket.
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/basket"
                  className="px-4 py-2 bg-[var(--ink)] text-[var(--ivory)] text-xs font-medium editorial-frame"
                >
                  View Basket
                </Link>
                <button
                  type="button"
                  onClick={() => setJustAdded(false)}
                  className="px-4 py-2 hairline-all bg-[var(--ivory)] text-[var(--ink)] text-xs font-medium editorial-frame"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}

          {/* Garment Specifications */}
          <div className="pt-4 hairline-t space-y-4 text-sm">
            <div>
              <h2 className="font-medium text-[var(--ink)] text-xs mb-1">
                Included pieces ({product.isCompleteSet ? 'Complete Set' : 'Single Garment'})
              </h2>
              <ul className="text-xs text-[var(--ink-muted)] space-y-1">
                {product.inclusions.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 hairline-t">
              <div>
                <h2 className="font-medium text-[var(--ink)] text-xs mb-1">
                  Fabric composition
                </h2>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  {product.fabricComposition}
                </p>
              </div>
              <div>
                <h2 className="font-medium text-[var(--ink)] text-xs mb-1">
                  Silhouette &amp; fit
                </h2>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  {product.silhouette}. {product.fitNotes}
                </p>
              </div>
            </div>

            <div className="pt-2 hairline-t">
              <h2 className="font-medium text-[var(--ink)] text-xs mb-1">
                Care instructions
              </h2>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                {product.careInstructions}
              </p>
            </div>

            <div className="p-3.5 bg-[var(--parchment)]/50 hairline-all editorial-frame text-xs text-[var(--ink-muted)] leading-relaxed">
              <strong className="font-medium text-[var(--ink)]">Returns &amp; exchanges:</strong>{' '}
              Unworn standard Ready to Wear pieces may be requested for return or exchange within 14 days (proposed policy); made-to-order and custom garments are eligible for complimentary fit review.{' '}
              <Link to="/policies/returns-exchanges" className="text-[var(--burgundy)] underline underline-offset-2">
                Returns Policy
              </Link>{' '}
              ·{' '}
              <Link to="/contact" className="text-[var(--burgundy)] underline underline-offset-2">
                Sizing Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Matching Coordinated Looks */}
      {matchingLooks.length > 0 && (
        <section className="mt-16 pt-12 hairline-t">
          <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-6">
            Coordinated Wedding Looks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {matchingLooks.map((look) => (
              <ProductCard key={look.sku} product={look} />
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 pt-12 hairline-t">
          <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-6">
            Related Designs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.sku} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} gallery lightbox`}
          className="fixed inset-0 z-50 bg-[#24221F]/90 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between text-[var(--ivory)]">
            <span className="text-xs sm:text-sm">
              {galleryViews[activeView].caption} ({activeView + 1} / 4)
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="p-2 border border-[var(--ivory)]/30 hover:bg-[var(--ivory)]/10"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4">
            <button
              type="button"
              aria-label="Previous view"
              onClick={() =>
                setActiveView((prev) => ((prev + 3) % 4) as GalleryViewIndex)
              }
              className="hidden sm:flex p-3 mr-4 bg-[var(--ivory)] text-[var(--ink)] editorial-frame"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="w-full max-w-3xl bg-[var(--ivory)] editorial-frame overflow-hidden">
              {renderGalleryStage(true)}
            </div>

            <button
              type="button"
              aria-label="Next view"
              onClick={() =>
                setActiveView((prev) => ((prev + 1) % 4) as GalleryViewIndex)
              }
              className="hidden sm:flex p-3 ml-4 bg-[var(--ivory)] text-[var(--ink)] editorial-frame"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="flex justify-center gap-2">
            {galleryViews.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setActiveView(i as GalleryViewIndex)}
                className={`px-3 py-1.5 text-xs editorial-frame ${
                  activeView === i
                    ? 'bg-[var(--ivory)] text-[var(--ink)] font-medium'
                    : 'bg-transparent text-[var(--ivory)]/80 border border-[var(--ivory)]/30'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
