import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const POLICY_LINKS = [
  { slug: 'shipping-delivery', label: 'Shipping & Delivery' },
  { slug: 'returns-exchanges', label: 'Returns & Exchanges' },
  { slug: 'custom-order-policy', label: 'Custom Order Policy' },
  { slug: 'privacy-notice', label: 'Privacy Notice' },
  { slug: 'terms-of-service', label: 'Terms of Service (Draft)' },
  { slug: 'payment-information', label: 'Payment Information' },
  { slug: 'accessibility', label: 'Accessibility' },
  { slug: 'sustainability', label: 'Sustainability' },
];

export const Footer: React.FC = () => {
  const { brandMode, setBrandMode, brandInfo } = useStore();

  return (
    <footer className="bg-[var(--parchment)] text-[var(--ink)] hairline-t mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 hairline-b">
          {/* Brand summary & Sub-brand switcher */}
          <div className="space-y-4">
            <Link to="/" className="font-display text-3xl tracking-tight text-[var(--ink)] block">
              {brandInfo.maisonName}
            </Link>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Uniting {brandInfo.kraftor.name} and {brandInfo.elaf.name} under one Pakistani editorial couture house.
            </p>
            <div className="pt-2">
              <label htmlFor="brand-mode-select" className="block text-xs text-[var(--ink-muted)] mb-1.5">
                Sub-brand presentation
              </label>
              <select
                id="brand-mode-select"
                value={brandMode}
                onChange={(e) => setBrandMode(e.target.value as 'kraftor-elaf' | 'white-label')}
                className="w-full max-w-xs bg-[var(--ivory)] border border-[var(--hairline-strong)] px-3 py-2 text-xs text-[var(--ink)] rounded-[2px]"
              >
                <option value="kraftor-elaf">KRAFTOR &amp; ELAF (Brief Demo)</option>
                <option value="white-label">ATELIER ZAYN &amp; NOORANI (White-Label)</option>
              </select>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-display text-lg mb-4 text-[var(--ink)]">Collections</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/men" className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                  {brandInfo.kraftor.name}
                </Link>
              </li>
              <li>
                <Link to="/women" className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                  {brandInfo.elaf.name}
                </Link>
              </li>
              <li>
                <Link to="/ready-to-wear" className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                  Ready to Wear
                </Link>
              </li>
              <li>
                <Link to="/custom-studio" className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                  Custom Studio (Made to Order)
                </Link>
              </li>
              <li>
                <Link to="/trade" className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                  Trade &amp; Boutique Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care & Policies */}
          <div>
            <h3 className="font-display text-lg mb-4 text-[var(--ink)]">Policies &amp; Care</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors">
                  About Us
                </Link>
              </li>
              {POLICY_LINKS.map((policy) => (
                <li key={policy.slug}>
                  <Link
                    to={`/policies/${policy.slug}`}
                    className="text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                  >
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Academic Project */}
          <div className="space-y-4">
            <h3 className="font-display text-lg text-[var(--ink)]">Atelier &amp; Academic Hub</h3>
            <div className="text-sm text-[var(--ink-muted)] space-y-1.5">
              <p>Lahore Design Atelier (Demo Location)</p>
              <p>atelier@maisonke-demo.example</p>
              <p className="tabular-nums">Mon–Sat, 10:00–19:00 PKT</p>
            </div>
            <div className="pt-2 space-y-2">
              <Link
                to="/contact"
                className="block text-sm underline underline-offset-4 text-[var(--ink)] hover:text-[var(--burgundy)]"
              >
                Contact &amp; FAQs
              </Link>
              <Link
                to="/project-insights"
                className="block text-sm underline underline-offset-4 text-[var(--burgundy)] font-medium"
              >
                Project Insights &amp; Analytics
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom disclosure */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <p className="m-0">
            Student Demo — Academic e-commerce prototype for {brandInfo.maisonName}. No real payments, personal data, or commercial transactions are processed.
          </p>
          <p className="m-0 tabular-nums whitespace-nowrap">
            Currency: PKR · Pakistan Delivery (Demo)
          </p>
        </div>
      </div>
    </footer>
  );
};
