import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { Product, SizeCode } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, X } from 'lucide-react';

interface CollectionPageProps {
  mode: 'men' | 'women' | 'rtw';
}

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';
type PriceBucket = 'all' | 'under-25k' | '25k-60k' | 'over-60k';
type AvailabilityFilter = 'all' | 'in-stock' | 'mto';

interface TilePreset {
  id: string;
  label: string;
  description: string;
  match: (p: Product) => boolean;
}

const MEN_TILES: TilePreset[] = [
  {
    id: 'old-money',
    label: 'Old Money',
    description: 'Blazers, pleated trousers & knit polos',
    match: (p) =>
      p.category === 'Tailored Blazers & Suits' || p.category === 'Trousers & Polos',
  },
  {
    id: 'wedding-groom',
    label: 'Wedding & Groom',
    description: 'Baraat & Walima ceremonial tailoring',
    match: (p) => p.occasions.includes('Baraat') || p.occasions.includes('Walima'),
  },
  {
    id: 'sherwanis',
    label: 'Sherwanis',
    description: 'Handloom raw silk & jamawar',
    match: (p) => p.category === 'Sherwanis',
  },
  {
    id: 'waistcoats',
    label: 'Waistcoats',
    description: 'Layered festive & Mehndi sets',
    match: (p) => p.category === 'Waistcoat Sets',
  },
  {
    id: 'tailored-suits',
    label: 'Tailored Suits',
    description: 'Prince jackets & structured suiting',
    match: (p) =>
      p.category === 'Tailored Blazers & Suits' || p.category === 'Prince Jackets & Coats',
  },
  {
    id: 'funky-editions',
    label: 'Funky Editions',
    description: 'Expressive Mehndi & evening cuts',
    match: (p) => p.category === 'Expressive / Funky',
  },
  {
    id: 'rtw',
    label: 'Ready to Wear',
    description: 'In-stock sizes for immediate dispatch',
    match: (p) => p.isRtw,
  },
];

const WOMEN_TILES: TilePreset[] = [
  {
    id: 'bridal-couture',
    label: 'Bridal Couture',
    description: 'Zardozi pishwas & heirloom lehengas',
    match: (p) => p.category === 'Bridal Couture',
  },
  {
    id: 'wedding-formals',
    label: 'Wedding Formals',
    description: 'Anarkalis, gowns & reception sets',
    match: (p) =>
      p.category === 'Formal Anarkalis & Suits' || p.category === 'Occasion Co-ords & Gowns',
  },
  {
    id: 'mehndi',
    label: 'Mehndi',
    description: 'Marigold, emerald & festive silhouettes',
    match: (p) => p.occasions.includes('Mehndi'),
  },
  {
    id: 'walima',
    label: 'Walima',
    description: 'Rose-gold, pearl & champagne tones',
    match: (p) => p.occasions.includes('Walima'),
  },
  {
    id: 'festive-pret',
    label: 'Festive Pret',
    description: 'Lightweight silk & organza suits',
    match: (p) => p.category === 'Mehndi & Festive' || p.category === 'Everyday Pret',
  },
  {
    id: 'rtw',
    label: 'Ready to Wear',
    description: 'In-stock sizes for immediate dispatch',
    match: (p) => p.isRtw,
  },
  {
    id: 'custom-bridal',
    label: 'Custom Bridal',
    description: 'Made-to-order couture commissions',
    match: (p) => p.isMtoEligible && p.category === 'Bridal Couture',
  },
];

const FABRIC_KEYWORDS = [
  'Raw Silk',
  'Jamawar',
  'Velvet',
  'Organza',
  'Wool',
  'Linen',
  'Cotton',
  'Chiffon',
  'Tulle',
];

function extractFabricLabel(composition: string): string {
  for (const kw of FABRIC_KEYWORDS) {
    if (composition.toLowerCase().includes(kw.toLowerCase())) {
      return kw;
    }
  }
  return 'Other Weaves';
}

export const CollectionPage: React.FC<CollectionPageProps> = ({ mode }) => {
  const { brandInfo } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Read URL query params
  const tileParam = searchParams.get('tile') ?? '';
  const categoryParam = searchParams.get('category') ?? 'all';
  const occasionParam = searchParams.get('occasion') ?? 'all';
  const sizeParam = searchParams.get('size') ?? 'all';
  const colorParam = searchParams.get('color') ?? 'all';
  const fabricParam = searchParams.get('fabric') ?? 'all';
  const priceParam = (searchParams.get('price') as PriceBucket) || 'all';
  const availabilityParam = (searchParams.get('availability') as AvailabilityFilter) || 'all';
  const divisionParam = searchParams.get('division') ?? 'all';
  const sortParam = (searchParams.get('sort') as SortOption) || 'featured';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  // Base division products (strict separation between Men & Women)
  const baseProducts = useMemo(() => {
    if (mode === 'men') return PRODUCTS.filter((p) => p.division === 'Men');
    if (mode === 'women') return PRODUCTS.filter((p) => p.division === 'Women');
    return PRODUCTS.filter((p) => p.isRtw);
  }, [mode]);

  const tiles = mode === 'men' ? MEN_TILES : mode === 'women' ? WOMEN_TILES : [];
  const activeTile = tiles.find((t) => t.id === tileParam);

  // Dynamic filter options from baseProducts
  const categories = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.category))),
    [baseProducts]
  );
  const occasions = useMemo(
    () => Array.from(new Set(baseProducts.flatMap((p) => p.occasions))),
    [baseProducts]
  );
  const sizes: Exclude<SizeCode, 'Custom'>[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const colors = useMemo(
    () => Array.from(new Set(baseProducts.flatMap((p) => p.colors.map((c) => c.name)))),
    [baseProducts]
  );
  const fabrics = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => extractFabricLabel(p.fabricComposition)))),
    [baseProducts]
  );

  // Apply filters
  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter((p) => {
      if (mode === 'rtw' && divisionParam !== 'all' && p.division !== divisionParam) {
        return false;
      }
      if (activeTile && !activeTile.match(p)) {
        return false;
      }
      if (categoryParam !== 'all' && p.category !== categoryParam) {
        return false;
      }
      if (occasionParam !== 'all' && !p.occasions.includes(occasionParam as never)) {
        return false;
      }
      if (sizeParam !== 'all') {
        const hasSizeInStock = p.variants.some(
          (v) => v.size === sizeParam && v.stock > 0
        );
        if (!hasSizeInStock && !p.isMtoEligible) return false;
      }
      if (colorParam !== 'all' && !p.colors.some((c) => c.name === colorParam)) {
        return false;
      }
      if (fabricParam !== 'all' && extractFabricLabel(p.fabricComposition) !== fabricParam) {
        return false;
      }
      if (priceParam === 'under-25k' && p.pricePkr >= 25000) return false;
      if (priceParam === '25k-60k' && (p.pricePkr < 25000 || p.pricePkr > 60000)) return false;
      if (priceParam === 'over-60k' && p.pricePkr <= 60000) return false;

      if (availabilityParam === 'in-stock') {
        const anyStock = p.variants.some((v) => v.stock > 0);
        if (!anyStock) return false;
      }
      if (availabilityParam === 'mto' && !p.isMtoEligible) {
        return false;
      }
      return true;
    });

    if (sortParam === 'price-asc') {
      return [...list].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortParam === 'price-desc') {
      return [...list].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    if (sortParam === 'newest') {
      return [...list].reverse();
    }
    return list;
  }, [
    baseProducts,
    mode,
    divisionParam,
    activeTile,
    categoryParam,
    occasionParam,
    sizeParam,
    colorParam,
    fabricParam,
    priceParam,
    availabilityParam,
    sortParam,
  ]);

  // Active filter chips
  const activeChips: { key: string; label: string }[] = [];
  if (activeTile) activeChips.push({ key: 'tile', label: activeTile.label });
  if (mode === 'rtw' && divisionParam !== 'all') {
    activeChips.push({ key: 'division', label: `Division: ${divisionParam}` });
  }
  if (categoryParam !== 'all') activeChips.push({ key: 'category', label: categoryParam });
  if (occasionParam !== 'all') activeChips.push({ key: 'occasion', label: occasionParam });
  if (sizeParam !== 'all') activeChips.push({ key: 'size', label: `Size ${sizeParam}` });
  if (colorParam !== 'all') activeChips.push({ key: 'color', label: colorParam });
  if (fabricParam !== 'all') activeChips.push({ key: 'fabric', label: fabricParam });
  if (priceParam !== 'all') {
    const priceLabels: Record<PriceBucket, string> = {
      all: '',
      'under-25k': 'Under PKR 25,000',
      '25k-60k': 'PKR 25,000 – 60,000',
      'over-60k': 'Above PKR 60,000',
    };
    activeChips.push({ key: 'price', label: priceLabels[priceParam] });
  }
  if (availabilityParam !== 'all') {
    activeChips.push({
      key: 'availability',
      label: availabilityParam === 'in-stock' ? 'In Stock' : 'Made to Order',
    });
  }

  // Coordinated Wedding Looks cross-link strip (opposite division)
  const coordinatedLooks = useMemo(() => {
    if (mode === 'men') {
      return PRODUCTS.filter((p) => p.division === 'Women' && p.occasions.includes('Baraat')).slice(0, 3);
    }
    if (mode === 'women') {
      return PRODUCTS.filter((p) => p.division === 'Men' && p.occasions.includes('Baraat')).slice(0, 3);
    }
    return [];
  }, [mode]);

  const pageTitle =
    mode === 'men'
      ? brandInfo.kraftor.name
      : mode === 'women'
      ? brandInfo.elaf.name
      : 'Ready to Wear';

  const pageIntro =
    mode === 'men'
      ? brandInfo.kraftor.description
      : mode === 'women'
      ? brandInfo.elaf.description
      : `In-stock ${brandInfo.kraftor.shortName} menswear and ${brandInfo.elaf.shortName} womenswear silhouettes prepared for immediate dispatch across Pakistan.`;

  return (
    <div>
      {/* Editorial Hero */}
      {mode === 'men' && (
        <section className="relative bg-[var(--charcoal)] text-[var(--ivory)] overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[340px]">
            <div className="lg:col-span-7 px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col justify-between">
              <nav aria-label="Breadcrumb" className="text-xs text-[var(--ivory)]/70">
                <Link to="/" className="hover:text-[var(--ivory)]">Home</Link>
                <span className="mx-2">/</span>
                <span>{brandInfo.kraftor.shortName}</span>
              </nav>
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--walnut)] border border-[var(--ivory)]/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--olive)] border border-[var(--ivory)]/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--charcoal)] border border-[var(--ivory)]/50" />
                </div>
                <h1 className="font-display text-4xl sm:text-5xl text-[var(--ivory)]">
                  {pageTitle}
                </h1>
                <p className="text-sm sm:text-base text-[var(--ivory)]/82 max-w-xl leading-relaxed">
                  {pageIntro}
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full">
              <img
                src="/images/hero-kraftor.jpg"
                alt={`${brandInfo.kraftor.name} tailoring editorial`}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </section>
      )}

      {mode === 'women' && (
        <section className="relative bg-[var(--wine)] text-[var(--ivory)] overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[340px]">
            <div className="lg:col-span-7 px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col justify-between">
              <nav aria-label="Breadcrumb" className="text-xs text-[var(--ivory)]/70">
                <Link to="/" className="hover:text-[var(--ivory)]">Home</Link>
                <span className="mx-2">/</span>
                <span>{brandInfo.elaf.shortName}</span>
              </nav>
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--wine)] border border-[var(--ivory)]/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--rose)] border border-[var(--ivory)]/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--muted-gold)] border border-[var(--ivory)]/30" />
                </div>
                <h1 className="font-display text-4xl sm:text-5xl text-[var(--ivory)]">
                  {pageTitle}
                </h1>
                <p className="text-sm sm:text-base text-[var(--ivory)]/84 max-w-xl leading-relaxed">
                  {pageIntro}
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full">
              <img
                src="/images/hero-elaf.jpg"
                alt={`${brandInfo.elaf.name} bridal editorial`}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </section>
      )}

      {mode === 'rtw' && (
        <section className="bg-[var(--parchment)]/65 hairline-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
            <nav aria-label="Breadcrumb" className="text-xs text-[var(--ink-muted)]">
              <Link to="/" className="hover:text-[var(--ink)]">Home</Link>
              <span className="mx-2">/</span>
              <span>Ready to Wear</span>
            </nav>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl text-[var(--ink)]">
              {pageTitle}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl leading-relaxed">
              {pageIntro}
            </p>
          </div>
        </section>
      )}

      {/* Category Tiles for Men / Women */}
      {tiles.length > 0 && (
        <section className="hairline-b bg-[var(--ivory)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {tiles.map((tile) => {
                const isActive = tileParam === tile.id;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => updateParam('tile', isActive ? 'all' : tile.id)}
                    className={`text-left p-3.5 hairline-all editorial-frame transition-colors ${
                      isActive
                        ? mode === 'men'
                          ? 'bg-[var(--walnut)] text-[var(--ivory)] border-[var(--walnut)]'
                          : 'bg-[var(--wine)] text-[var(--ivory)] border-[var(--wine)]'
                        : 'bg-[var(--parchment)]/45 text-[var(--ink)] hover:bg-[var(--parchment)]'
                    }`}
                  >
                    <p className="font-display text-lg leading-tight">{tile.label}</p>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        isActive ? 'text-[var(--ivory)]/80' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {tile.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Main Filter Bar + Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Top controls bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 hairline-b">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 hairline-all editorial-frame text-xs font-medium bg-[var(--ivory)]"
            >
              <SlidersHorizontal size={14} />
              <span>{mobileFiltersOpen ? 'Hide filters' : 'Filters'}</span>
            </button>
            <p className="text-sm text-[var(--ink-muted)] tabular-nums">
              Showing <span className="font-medium text-[var(--ink)]">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'garment' : 'garments'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="collection-sort" className="text-xs text-[var(--ink-muted)]">
              Sort
            </label>
            <select
              id="collection-sort"
              value={sortParam}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="px-3 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs text-[var(--ink)]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filter select row */}
        <div
          className={`py-5 hairline-b grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 ${
            mobileFiltersOpen ? 'grid' : 'hidden lg:grid'
          }`}
        >
          {mode === 'rtw' && (
            <div>
              <label htmlFor="filter-division" className="block text-[11px] text-[var(--ink-muted)] mb-1">
                Division
              </label>
              <select
                id="filter-division"
                value={divisionParam}
                onChange={(e) => updateParam('division', e.target.value)}
                className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
              >
                <option value="all">All Divisions</option>
                <option value="Men">{brandInfo.kraftor.shortName} (Men)</option>
                <option value="Women">{brandInfo.elaf.shortName} (Women)</option>
              </select>
            </div>
          )}

          <div>
            <label htmlFor="filter-category" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Category
            </label>
            <select
              id="filter-category"
              value={categoryParam}
              onChange={(e) => updateParam('category', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-occasion" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Occasion
            </label>
            <select
              id="filter-occasion"
              value={occasionParam}
              onChange={(e) => updateParam('occasion', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Occasions</option>
              {occasions.map((occ) => (
                <option key={occ} value={occ}>
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-size" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Size
            </label>
            <select
              id="filter-size"
              value={sizeParam}
              onChange={(e) => updateParam('size', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Sizes</option>
              {sizes.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-color" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Colour
            </label>
            <select
              id="filter-color"
              value={colorParam}
              onChange={(e) => updateParam('color', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Colours</option>
              {colors.map((col) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-fabric" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Fabric
            </label>
            <select
              id="filter-fabric"
              value={fabricParam}
              onChange={(e) => updateParam('fabric', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Fabrics</option>
              {fabrics.map((fab) => (
                <option key={fab} value={fab}>
                  {fab}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-price" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Price Range
            </label>
            <select
              id="filter-price"
              value={priceParam}
              onChange={(e) => updateParam('price', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Prices</option>
              <option value="under-25k">Under PKR 25,000</option>
              <option value="25k-60k">PKR 25,000 – 60,000</option>
              <option value="over-60k">Above PKR 60,000</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-availability" className="block text-[11px] text-[var(--ink-muted)] mb-1">
              Availability
            </label>
            <select
              id="filter-availability"
              value={availabilityParam}
              onChange={(e) => updateParam('availability', e.target.value)}
              className="w-full px-2.5 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame text-xs"
            >
              <option value="all">All Availability</option>
              <option value="in-stock">In Stock (RTW)</option>
              <option value="mto">Made to Order</option>
            </select>
          </div>
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="pt-4 flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => updateParam(chip.key, 'all')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--parchment)] hairline-all editorial-frame text-xs text-[var(--ink)] hover:border-[var(--ink)]"
              >
                <span>{chip.label}</span>
                <X size={12} />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs text-[var(--burgundy)] underline underline-offset-2 ml-1"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Product Grid or Informative Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="my-12 p-10 bg-[var(--parchment)]/55 hairline-all editorial-frame text-center max-w-xl mx-auto">
            <h2 className="font-display text-2xl text-[var(--ink)]">
              No garments match these filters
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Try removing one or more filters—such as colour, fabric, or price range—or commission a bespoke piece in Custom Studio.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-5 py-2.5 bg-[var(--ink)] text-[var(--ivory)] text-xs font-medium editorial-frame"
              >
                Clear all filters
              </button>
              <Link
                to="/custom-studio"
                className="px-5 py-2.5 hairline-all bg-[var(--ivory)] text-[var(--ink)] text-xs font-medium editorial-frame"
              >
                Open Custom Studio
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Coordinated Wedding Looks cross-link strip (strictly below main grid) */}
      {coordinatedLooks.length > 0 && (
        <section className="hairline-t bg-[var(--parchment)]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                  Coordinated Wedding Looks
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  {mode === 'men'
                    ? `Pair ${brandInfo.kraftor.shortName} tailoring with complementary ${brandInfo.elaf.shortName} bridal silhouettes.`
                    : `Pair ${brandInfo.elaf.shortName} bridal couture with complementary ${brandInfo.kraftor.shortName} groom tailoring.`}
                </p>
              </div>
              <Link
                to={mode === 'men' ? '/women' : '/men'}
                className="text-sm text-[var(--ink)] border-b border-[var(--hairline-strong)] pb-0.5 hover:border-[var(--ink)] self-start sm:self-auto"
              >
                {mode === 'men'
                  ? `Explore ${brandInfo.elaf.name}`
                  : `Explore ${brandInfo.kraftor.name}`}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {coordinatedLooks.map((look) => (
                <ProductCard key={look.sku} product={look} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
