import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, ShieldAlert, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { brandInfo } = useStore();

  return (
    <div className="bg-[var(--ivory)] min-h-screen">
      {/* Header */}
      <section className="hairline-b bg-[var(--parchment)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-block border border-[var(--hairline-strong)] bg-[var(--ivory)] px-3 py-1 text-xs font-medium text-[var(--burgundy)] mb-5">
              Academic E-Commerce Concept — Student Demonstration
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[var(--ink)]">
              About {brandInfo.maisonName}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-[68ch]">
              {brandInfo.maisonName} is an academic luxury fashion storefront prototype uniting two distinct Pakistani apparel houses—{brandInfo.kraftor.name} and {brandInfo.elaf.name}—within a single editorial shopping, custom tailoring, and B2B trade experience.
            </p>
          </div>
        </div>
      </section>

      {/* Non-Affiliation / Academic Disclaimer */}
      <section className="hairline-b bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-start gap-3 text-sm text-[var(--ink-muted)]">
            <ShieldAlert className="w-5 h-5 text-[var(--burgundy)] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="max-w-[78ch]">
              <strong className="font-medium text-[var(--ink)]">Academic Independence Notice:</strong>{' '}
              This storefront is a student coursework demonstration. It does not claim or imply any official partnership, endorsement, licensing, or commercial authorization from any real-world brand. All orders, trade quotes, and payments are simulated locally.
            </p>
          </div>
        </div>
      </section>

      {/* Dual House Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
            Two Distinct Houses, One Unified Atelier
          </h2>
          <p className="mt-3 text-[var(--ink-muted)]">
            Rather than blending menswear and bridal couture into a generic catalogue, {brandInfo.maisonName} preserves clear visual, structural, and craft separation between its two divisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* KRAFTOR / Menswear Card */}
          <article className="border border-[var(--hairline)] bg-[#FBF8F3] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 hairline-b">
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ backgroundColor: brandInfo.kraftor.accentHex }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[var(--ink-subtle)]">
                  Menswear Division
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mt-5">
                {brandInfo.kraftor.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[var(--kraftor-walnut)]">
                {brandInfo.kraftor.tagline}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                {brandInfo.kraftor.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ink)] border-t border-[var(--hairline)] pt-4">
                <li>• Ceremonial Sherwanis &amp; Complete 3–4 Piece Baraat Sets</li>
                <li>• Walnut &amp; Olive Prince Jackets, Tailored Blazers &amp; Waistcoats</li>
                <li>• Everyday Trousers, Polos &amp; Expressive Statement Outerwear</li>
              </ul>
            </div>
            <div className="mt-7 pt-5 hairline-t">
              <Link
                to="/men"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors"
              >
                <span>Explore {brandInfo.kraftor.shortName}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* ELAF / Bridal & Womenswear Card */}
          <article className="border border-[var(--hairline)] bg-[#FBF8F3] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 hairline-b">
                <span
                  className="inline-block w-3 h-3 rounded-full"
                  style={{ backgroundColor: brandInfo.elaf.accentHex }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[var(--ink-subtle)]">
                  Bridal &amp; Womenswear Division
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mt-5">
                {brandInfo.elaf.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[var(--elaf-wine)]">
                {brandInfo.elaf.tagline}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                {brandInfo.elaf.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[var(--ink)] border-t border-[var(--hairline)] pt-4">
                <li>• Heirloom Zardozi Bridal Couture &amp; Crimson Lehengas</li>
                <li>• Mehndi &amp; Festive Anarkalis, Pishwas &amp; Organza Ensembles</li>
                <li>• Refined Everyday Pret &amp; Occasion Co-ords</li>
              </ul>
            </div>
            <div className="mt-7 pt-5 hairline-t">
              <Link
                to="/women"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] hover:text-[var(--burgundy)] transition-colors"
              >
                <span>Explore {brandInfo.elaf.shortName}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Service Promise & Production Approach */}
      <section className="hairline-t bg-[var(--parchment)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="border border-[var(--hairline)] bg-[var(--ivory)] p-6">
              <Layers className="w-5 h-5 text-[var(--gold)] mb-3" aria-hidden="true" />
              <h3 className="font-display text-2xl text-[var(--ink)]">
                Transparent Inclusions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                Every product card clearly separates complete stitched sets from individual pieces, listing exact fabric composition, lining, and inclusions so wedding shoppers never face surprise add-on costs.
              </p>
            </div>

            <div className="border border-[var(--hairline)] bg-[var(--ivory)] p-6">
              <Sparkles className="w-5 h-5 text-[var(--burgundy)] mb-3" aria-hidden="true" />
              <h3 className="font-display text-2xl text-[var(--ink)]">
                Hybrid RTW &amp; Made-to-Order
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                Small-batch Ready-to-Wear pieces ship in an estimated 2–4 working days, while Custom Studio commissions take an estimated 4–8 weeks—reducing deadstock while preserving bespoke fit.
              </p>
            </div>

            <div className="border border-[var(--hairline)] bg-[var(--ivory)] p-6">
              <Compass className="w-5 h-5 text-[var(--kraftor-olive)] mb-3" aria-hidden="true" />
              <h3 className="font-display text-2xl text-[var(--ink)]">
                B2C &amp; Boutique Trade
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                Alongside private wedding clients, the platform supports multi-brand boutiques with structured size-run quoting, tiered volume pricing, and sample-to-reorder workflows.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/custom-studio"
              className="bg-[var(--ink)] text-[var(--ivory)] px-6 py-3 text-sm font-medium hover:bg-[var(--burgundy)] transition-colors"
            >
              Visit Custom Studio
            </Link>
            <Link
              to="/policies/shipping-delivery"
              className="border border-[var(--ink)] text-[var(--ink)] px-6 py-3 text-sm font-medium hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
            >
              Read Atelier Policies
            </Link>
            <Link
              to="/project-insights"
              className="text-sm font-medium text-[var(--burgundy)] underline underline-offset-4 hover:text-[var(--ink)] transition-colors ml-auto"
            >
              View Academic Project Insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
