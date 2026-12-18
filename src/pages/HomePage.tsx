import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { JOURNAL_ARTICLES } from '../data/journal';
import { ProductCard } from '../components/ProductCard';
import { Check, Ruler, Scissors, Sparkles } from 'lucide-react';

const OCCASION_CARDS = [
  {
    label: 'Mehndi',
    subtitle: 'Festive colour & relaxed silhouettes',
    to: '/ready-to-wear?occasion=Mehndi',
  },
  {
    label: 'Baraat',
    subtitle: 'Ceremonial sherwanis & bridal couture',
    to: '/men?occasion=Baraat',
  },
  {
    label: 'Walima',
    subtitle: 'Luminous ivory, sage & rose-gold tailoring',
    to: '/women?occasion=Walima',
  },
  {
    label: 'Formal Events',
    subtitle: 'Prince jackets, anarkalis & evening suits',
    to: '/ready-to-wear?occasion=Formal',
  },
  {
    label: 'Everyday Tailoring',
    subtitle: 'Old-money blazers, trousers & pret',
    to: '/men?occasion=Everyday',
  },
];

const STUDIO_SWATCHES = [
  { name: 'Warm Ivory Raw Silk', hex: '#EDE4D3' },
  { name: 'Walnut Wool Blend', hex: '#5C4332' },
  { name: 'Heritage Olive', hex: '#4A5240' },
  { name: 'Crimson Silk Velvet', hex: '#642B39' },
  { name: 'Rosewood Organza', hex: '#B87A7D' },
];

export const HomePage: React.FC = () => {
  const { brandInfo } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const rtwProducts = PRODUCTS.filter((p) => p.isRtw).slice(0, 8);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError('');
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setNewsletterError('Enter a valid email address (for example, guest-demo@maison-ke.example).');
      return;
    }
    if (!newsletterConsent) {
      setNewsletterError('Please tick the demo consent box before submitting.');
      return;
    }
    setNewsletterSubmitted(true);
  };

  return (
    <div>
      {/* 1. Full-width editorial hero */}
      <section className="relative w-full min-h-[72vh] lg:min-h-[82vh] flex items-end overflow-hidden bg-[var(--charcoal)]">
        <img
          src="/images/hero-wedding.jpg"
          alt="Bride and groom dressed in contemporary ivory and crimson wedding couture"
          className="absolute inset-0 w-full h-full object-cover object-[50%_22%] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#24221F]/80 via-[#24221F]/28 to-transparent"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-28 lg:pb-16 hero-reveal">
          <div className="max-w-xl text-[var(--ivory)]">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] leading-[1.04] tracking-tight">
              The Wedding Edit
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[var(--ivory)]/90 leading-relaxed">
              Contemporary menswear and bridal couture, thoughtfully tailored for your celebration.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/men"
                className="px-6 py-3 bg-[var(--ivory)] text-[var(--ink)] text-sm font-medium editorial-frame hover:bg-[var(--parchment)] transition-colors"
              >
                Shop Men
              </Link>
              <Link
                to="/women"
                className="px-6 py-3 border border-[var(--ivory)]/75 text-[var(--ivory)] text-sm font-medium editorial-frame hover:bg-[var(--ivory)]/12 transition-colors"
              >
                Shop Women
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two large collection tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* KRAFTOR Menswear */}
          <Link
            to="/men"
            className="group block border border-[var(--hairline)] editorial-frame bg-[var(--parchment)] overflow-hidden"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/images/hero-kraftor.jpg"
                alt={`${brandInfo.kraftor.name} editorial portrait`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#24221F]/72 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[var(--ivory)]">
                <h2 className="font-display text-3xl sm:text-4xl">
                  {brandInfo.kraftor.name}
                </h2>
                <p className="mt-2 text-sm text-[var(--ivory)]/88 max-w-md">
                  {brandInfo.kraftor.tagline}
                </p>
                <span className="inline-block mt-4 text-xs border-b border-[var(--ivory)]/70 pb-0.5">
                  Explore Menswear
                </span>
              </div>
            </div>
          </Link>

          {/* ELAF Bridal & Womenswear */}
          <Link
            to="/women"
            className="group block border border-[var(--hairline)] editorial-frame bg-[var(--parchment)] overflow-hidden"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/images/hero-elaf.jpg"
                alt={`${brandInfo.elaf.name} editorial portrait`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#24221F]/72 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[var(--ivory)]">
                <h2 className="font-display text-3xl sm:text-4xl">
                  {brandInfo.elaf.name}
                </h2>
                <p className="mt-2 text-sm text-[var(--ivory)]/88 max-w-md">
                  {brandInfo.elaf.tagline}
                </p>
                <span className="inline-block mt-4 text-xs border-b border-[var(--ivory)]/70 pb-0.5">
                  Explore Bridal &amp; Womenswear
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Shop by Occasion row */}
      <section className="hairline-t hairline-b bg-[var(--parchment)]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
                Shop by Occasion
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                Select a celebration to view pre-filtered silhouettes and fabrics.
              </p>
            </div>
            <Link
              to="/ready-to-wear"
              className="text-sm text-[var(--ink)] border-b border-[var(--hairline-strong)] pb-0.5 hover:border-[var(--ink)] self-start sm:self-auto"
            >
              Browse full catalogue
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {OCCASION_CARDS.map((occ) => (
              <Link
                key={occ.label}
                to={occ.to}
                className="group p-5 bg-[var(--ivory)] hairline-all editorial-frame hover:border-[var(--ink)] transition-colors flex flex-col justify-between min-h-[132px]"
              >
                <div>
                  <h3 className="font-display text-2xl text-[var(--ink)] group-hover:text-[var(--burgundy)] transition-colors">
                    {occ.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--ink-muted)] leading-relaxed">
                    {occ.subtitle}
                  </p>
                </div>
                <span className="mt-4 text-xs text-[var(--ink)] border-b border-transparent group-hover:border-[var(--ink)] self-start transition-colors">
                  View edit
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Ready to Wear product grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
              Ready to Wear
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
              In-stock tailoring and festive pret ready for immediate dispatch. Hover or tap a garment to select a size.
            </p>
          </div>
          <Link
            to="/ready-to-wear"
            className="text-sm text-[var(--ink)] border-b border-[var(--hairline-strong)] pb-0.5 hover:border-[var(--ink)] self-start sm:self-auto"
          >
            View all Ready to Wear
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {rtwProducts.map((product) => (
            <ProductCard key={product.sku} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Custom Studio feature */}
      <section className="hairline-t bg-[var(--parchment)]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] bg-[var(--ivory)] hairline-all editorial-frame overflow-hidden p-4">
                <img
                  src="/images/craft-studio.svg"
                  alt="Maison K&E Custom Studio atelier measurement and fabric specification plate"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-display text-3xl sm:text-5xl text-[var(--ink)]">
                  Custom Studio
                </h2>
                <p className="mt-3 text-base text-[var(--ink-muted)] leading-relaxed">
                  Commission made-to-order sherwanis, bridal pishwas silhouettes, and tailored suits built around your proportions, fabric preference, and ceremony date.
                </p>
              </div>

              {/* Fabric swatches preview */}
              <div className="pt-2">
                <p className="text-xs text-[var(--ink-muted)] mb-2.5">
                  Proposed atelier swatch library
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {STUDIO_SWATCHES.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[var(--ivory)] hairline-all editorial-frame"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[var(--hairline-strong)]"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="text-xs text-[var(--ink)]">{swatch.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Measurements note */}
              <div className="p-4 bg-[var(--ivory)] hairline-all editorial-frame text-sm text-[var(--ink-muted)]">
                <strong className="font-medium text-[var(--ink)]">Measurements note:</strong>{' '}
                Submit snug body dimensions in inches or centimetres—our pattern cutters apply calibrated garment ease automatically based on your chosen silhouette.
              </div>

              {/* 3-step explanation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-4 bg-[var(--ivory)] hairline-all editorial-frame">
                  <span className="text-xs text-[var(--ink-muted)] tabular-nums">01</span>
                  <h3 className="mt-1 font-display text-xl text-[var(--ink)]">Consultation</h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                    Select silhouette, fabric, embroidery tier, and submit measurements or book a fitting.
                  </p>
                </div>
                <div className="p-4 bg-[var(--ivory)] hairline-all editorial-frame">
                  <span className="text-xs text-[var(--ink-muted)] tabular-nums">02</span>
                  <h3 className="mt-1 font-display text-xl text-[var(--ink)]">Approval</h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                    Review your itemised specification, delivery estimate, and surcharge breakdown before cutting.
                  </p>
                </div>
                <div className="p-4 bg-[var(--ivory)] hairline-all editorial-frame">
                  <span className="text-xs text-[var(--ink-muted)] tabular-nums">03</span>
                  <h3 className="mt-1 font-display text-xl text-[var(--ink)]">Production</h3>
                  <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                    Estimated 4–8 weeks for hand-embroidery, assembly, and final quality review.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/custom-studio"
                  className="inline-block px-6 py-3 bg-[var(--ink)] text-[var(--ivory)] text-sm font-medium editorial-frame hover:bg-[var(--burgundy)] transition-colors"
                >
                  Start Custom Order
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Craftsmanship section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
            Proposed Atelier Craftsmanship
          </h2>
          <p className="mt-2.5 text-sm text-[var(--ink-muted)] leading-relaxed">
            Every piece in the {brandInfo.maisonName} concept is structured around three transparent production disciplines—with no unverified third-party seals or exaggerated claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <article className="border border-[var(--hairline)] editorial-frame bg-[var(--ivory)] flex flex-col">
            <div className="aspect-[4/3] bg-[var(--parchment)]/60 hairline-b p-4">
              <img
                src="/images/craft-embroidery.svg"
                alt="Hand-worked zardozi and resham embroidery atelier plate"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[var(--burgundy)]">
                <Sparkles size={14} strokeWidth={1.6} />
                <span>Hand-worked motifs</span>
              </div>
              <h3 className="font-display text-2xl text-[var(--ink)]">
                Zardozi &amp; Resham Placement
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Motifs are mapped to individual pattern panels prior to cutting so border placement aligns cleanly across collar seams and hems.
              </p>
            </div>
          </article>

          <article className="border border-[var(--hairline)] editorial-frame bg-[var(--ivory)] flex flex-col">
            <div className="aspect-[4/3] bg-[var(--parchment)]/60 hairline-b p-4">
              <img
                src="/images/craft-tailoring.svg"
                alt="Architectural shoulder and chest canvas tailoring plate"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[var(--walnut)]">
                <Scissors size={14} strokeWidth={1.6} />
                <span>Pattern architecture</span>
              </div>
              <h3 className="font-display text-2xl text-[var(--ink)]">
                Balanced Shoulder &amp; Drape
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Sherwanis and blazers use structured chest canvas and breathable cupro linings to hold crisp lines through multi-hour ceremonies.
              </p>
            </div>
          </article>

          <article className="border border-[var(--hairline)] editorial-frame bg-[var(--ivory)] flex flex-col">
            <div className="aspect-[4/3] bg-[var(--parchment)]/60 hairline-b p-4">
              <img
                src="/images/craft-studio.svg"
                alt="Made-to-order measurement and quality review plate"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[var(--olive)]">
                <Ruler size={14} strokeWidth={1.6} />
                <span>Made-to-order discipline</span>
              </div>
              <h3 className="font-display text-2xl text-[var(--ink)]">
                Small-Batch &amp; Custom Runs
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                Producing bridal couture and ceremonial sets to order limits deadstock fabric waste and preserves batch consistency for boutique partners.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 7. Trade & Boutique Orders section (dark ink/walnut editorial band) */}
      <section className="bg-[var(--ink)] text-[var(--ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <h2 className="font-display text-3xl sm:text-5xl text-[var(--ivory)]">
                Trade &amp; Boutique Orders
              </h2>
              <p className="text-base text-[var(--ivory)]/82 max-w-2xl leading-relaxed">
                Partner with {brandInfo.maisonName} for coordinated multi-unit family weddings and retail boutique stockists. Build size-breakdown runs, request sample reviews, and generate tiered B2B quotations with transparent lead times.
              </p>
              <div className="pt-2 flex flex-wrap gap-6 text-xs text-[var(--ivory)]/75">
                <span>Coordinated quantities (10+ units)</span>
                <span>Sample review workflow</span>
                <span>Instant tiered quotation</span>
              </div>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/trade"
                className="inline-block px-6 py-3.5 bg-[var(--ivory)] text-[var(--ink)] text-sm font-medium editorial-frame hover:bg-[var(--parchment)] transition-colors"
              >
                Explore Trade
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Lookbook / Journal row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mb-10">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
            From the Journal
          </h2>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
            Practical notes on wedding palette coordination, tailoring ease, and garment preservation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={`/journal/${article.slug}`}
              className="group block border border-[var(--hairline)] editorial-frame bg-[var(--ivory)] overflow-hidden"
            >
              <div className="aspect-[16/10] bg-[var(--parchment)] overflow-hidden hairline-b">
                <img
                  src={article.heroImage}
                  alt={article.heroAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-display text-2xl text-[var(--ink)] group-hover:text-[var(--burgundy)] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Clearly labelled Newsletter Demo */}
      <section className="hairline-t bg-[var(--parchment)]/65">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="p-6 sm:p-8 bg-[var(--ivory)] hairline-all editorial-frame">
            <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
              Atelier Dispatch (Newsletter Demo)
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Preview seasonal lookbook announcements and trunk show invitations. This is an academic prototype—no real email is sent or stored externally.
            </p>

            {newsletterSubmitted ? (
              <div
                role="status"
                className="mt-5 p-4 bg-[var(--parchment)] hairline-all editorial-frame flex items-start gap-3"
              >
                <Check size={18} className="text-[var(--olive)] shrink-0 mt-0.5" />
                <div className="text-sm text-[var(--ink)]">
                  <p className="font-medium">Demo subscription confirmed</p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    Recorded locally in this browser session for <span className="font-medium">{newsletterEmail}</span>. No external email or marketing list was contacted.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-5 space-y-4" noValidate>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-demo-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-demo-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="guest-demo@maison-ke.example"
                    className="flex-1 px-3.5 py-2.5 bg-[var(--ivory)] hairline-all editorial-frame text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[var(--ink)] text-[var(--ivory)] text-sm font-medium editorial-frame hover:bg-[var(--burgundy)] transition-colors"
                  >
                    Join Demo List
                  </button>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[var(--ink-muted)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 accent-[var(--burgundy)]"
                  />
                  <span>
                    I agree to receive demo updates — no real email is sent or stored externally.
                  </span>
                </label>

                {newsletterError && (
                  <p role="alert" className="text-xs text-[var(--burgundy)] font-medium">
                    {newsletterError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
