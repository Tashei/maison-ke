import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPkr } from '../config/brand';
import { Product, SizeCode, TradeQuote, TradeQuoteLine } from '../types';

type StdSize = Exclude<SizeCode, 'Custom'>;
const STD_SIZES: StdSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const EMPTY_SIZES: Record<StdSize, number> = {
  XS: 0,
  S: 0,
  M: 0,
  L: 0,
  XL: 0,
  XXL: 0,
};

function getTierDiscountPercent(units: number): number {
  if (units >= 20) return 20;
  if (units >= 10) return 15;
  if (units >= 5) return 10;
  return 0;
}

function makeDefaultLine(product: Product): TradeQuoteLine {
  return {
    sku: product.sku,
    name: product.name,
    color: product.colors[0]?.name ?? 'Standard',
    sizeBreakdown: { ...EMPTY_SIZES, M: 3, L: 2 },
    totalUnits: 5,
    unitBasePricePkr: product.pricePkr,
  };
}

export const TradeOrdersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { submitTradeQuote, getTradeQuoteByRef, tradeQuotes, showToast } = useStore();

  const tradeProducts = useMemo(
    () => PRODUCTS.filter((p) => p.tradeEligible),
    []
  );

  const initialSku = searchParams.get('sku');
  const [lines, setLines] = useState<TradeQuoteLine[]>(() => {
    if (initialSku) {
      const found = tradeProducts.find(
        (p) => p.sku.toLowerCase() === initialSku.toLowerCase()
      );
      if (found) return [makeDefaultLine(found)];
    }
    return [makeDefaultLine(tradeProducts[0])];
  });

  const [addSku, setAddSku] = useState<string>(tradeProducts[1]?.sku ?? tradeProducts[0].sku);

  // Sample Reorder state
  const [reorderInput, setReorderInput] = useState<string>('MKE-TRD-2026-014');
  const [reorderError, setReorderError] = useState<string>('');
  const [loadedFromRef, setLoadedFromRef] = useState<string | null>(null);

  // Business Quote Request Form state
  const [businessName, setBusinessName] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [contactRole, setContactRole] = useState<string>('Head Buyer');
  const [email, setEmail] = useState<string>('');
  const [city, setCity] = useState<string>('Lahore');
  const [preferredContact, setPreferredContact] = useState<'Email' | 'Phone' | 'Atelier Call'>(
    'Email'
  );
  const [desiredDate, setDesiredDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedQuote, setSubmittedQuote] = useState<TradeQuote | null>(null);

  const lineCalculations = useMemo(() => {
    return lines.map((line) => {
      const totalUnits = STD_SIZES.reduce(
        (sum, sz) => sum + (line.sizeBreakdown[sz] || 0),
        0
      );
      const discountPercent = getTierDiscountPercent(totalUnits);
      const grossPkr = totalUnits * line.unitBasePricePkr;
      const discountPkr = Math.round((grossPkr * discountPercent) / 100);
      const netPkr = grossPkr - discountPkr;
      const meetsMoq = totalUnits >= 5;
      return {
        line: { ...line, totalUnits },
        totalUnits,
        discountPercent,
        grossPkr,
        discountPkr,
        netPkr,
        meetsMoq,
      };
    });
  }, [lines]);

  const totals = useMemo(() => {
    return lineCalculations.reduce(
      (acc, item) => ({
        totalUnits: acc.totalUnits + item.totalUnits,
        grossTotalPkr: acc.grossTotalPkr + item.grossPkr,
        discountAmountPkr: acc.discountAmountPkr + item.discountPkr,
        netTotalPkr: acc.netTotalPkr + item.netPkr,
      }),
      { totalUnits: 0, grossTotalPkr: 0, discountAmountPkr: 0, netTotalPkr: 0 }
    );
  }, [lineCalculations]);

  const effectiveDiscountPercent =
    totals.grossTotalPkr > 0
      ? Math.round((totals.discountAmountPkr / totals.grossTotalPkr) * 100)
      : 0;

  const handleAddStyle = () => {
    const prod = tradeProducts.find((p) => p.sku === addSku);
    if (!prod) return;
    if (lines.some((l) => l.sku === prod.sku)) {
      showToast(`${prod.name} is already in the builder`);
      return;
    }
    setLines((prev) => [...prev, makeDefaultLine(prod)]);
    setSubmittedQuote(null);
  };

  const handleRemoveLine = (sku: string) => {
    setLines((prev) => prev.filter((l) => l.sku !== sku));
    setSubmittedQuote(null);
  };

  const handleSizeQtyChange = (sku: string, size: StdSize, rawVal: string) => {
    const parsed = Math.max(0, Math.min(500, parseInt(rawVal || '0', 10) || 0));
    setLines((prev) =>
      prev.map((l) => {
        if (l.sku !== sku) return l;
        const nextBreakdown = { ...l.sizeBreakdown, [size]: parsed };
        const totalUnits = STD_SIZES.reduce((sum, s) => sum + nextBreakdown[s], 0);
        return { ...l, sizeBreakdown: nextBreakdown, totalUnits };
      })
    );
    setSubmittedQuote(null);
  };

  const handleColorChange = (sku: string, color: string) => {
    setLines((prev) =>
      prev.map((l) => (l.sku === sku ? { ...l, color } : l))
    );
  };

  const handleLoadReorder = (refToLoad?: string) => {
    const targetRef = (refToLoad ?? reorderInput).trim();
    if (!targetRef) {
      setReorderError('Enter a trade reference such as MKE-TRD-2026-014.');
      return;
    }
    const found = getTradeQuoteByRef(targetRef);
    if (!found) {
      setReorderError(`No demo trade quote found for "${targetRef}".`);
      return;
    }
    setReorderError('');
    setLines(
      found.lines.map((l) => ({
        ...l,
        sizeBreakdown: { ...l.sizeBreakdown },
      }))
    );
    setBusinessName(found.businessName);
    setContactName(found.contactName);
    setEmail(found.email);
    setCity(found.city);
    setLoadedFromRef(found.ref);
    setSubmittedQuote(null);
    showToast(`Loaded styles & size breakdown from ${found.ref}`);
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0 || totals.totalUnits === 0) {
      setFormError('Add at least one style with unit quantities before submitting.');
      return;
    }
    if (lineCalculations.some((c) => c.totalUnits > 0 && !c.meetsMoq)) {
      setFormError(
        'Each selected design must meet the minimum order quantity (MOQ) of 5 units.'
      );
      return;
    }
    if (!businessName.trim() || !contactName.trim() || !email.trim()) {
      setFormError('Please enter fictional business name, contact person, and email.');
      return;
    }

    setFormError('');
    const created = submitTradeQuote({
      businessName: businessName.trim(),
      contactName: `${contactName.trim()} (${contactRole.trim() || 'Buyer'})`,
      email: email.trim(),
      city: city.trim() || 'Lahore',
      lines: lineCalculations.map((c) => c.line),
      totalUnits: totals.totalUnits,
      discountPercent: effectiveDiscountPercent,
      grossTotalPkr: totals.grossTotalPkr,
      discountAmountPkr: totals.discountAmountPkr,
      netTotalPkr: totals.netTotalPkr,
      notes: [
        `Preferred contact: ${preferredContact}`,
        desiredDate ? `Desired delivery: ${desiredDate}` : '',
        loadedFromRef ? `Repeat reorder from ${loadedFromRef}` : '',
        notes.trim(),
      ]
        .filter(Boolean)
        .join(' · '),
    });
    setSubmittedQuote(created);
    showToast(`Trade quote ${created.ref} submitted (demo)`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <header className="pb-8 hairline-b">
        <p className="text-xs text-[var(--burgundy)] m-0">
          B2B Wholesale &amp; Boutique Partnerships
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-2 mb-3">
          Trade &amp; Wholesale Hub
        </h1>
        <p className="text-sm text-[var(--ink-muted)] m-0 max-w-2xl">
          Dedicated wholesale ordering for stockists, multi-brand boutiques, and bridal
          concierges. All figures, approvals, and references on this page are student demo
          simulations—no real commercial account or contract is created.
        </p>
      </header>

      {/* Tiered Pricing & Commercial Terms Overview */}
      <section aria-label="Wholesale terms and pricing tiers" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 border border-[var(--hairline)] bg-[var(--parchment)] space-y-2">
          <h2 className="font-display text-xl text-[var(--ink)] m-0">
            MOQ &amp; Per-Design Tiers
          </h2>
          <p className="text-xs text-[var(--ink-muted)] m-0">
            Minimum order quantity is <strong>5 units per eligible design</strong>. Discounts
            apply per design and do not stack across separate SKUs:
          </p>
          <ul className="text-xs text-[var(--ink)] space-y-1 pl-4 m-0 tabular-nums">
            <li>5–9 units: 10% off base price</li>
            <li>10–19 units: 15% off base price</li>
            <li>20+ units: 20% off base price</li>
            <li>Large bespoke orders: Custom quote</li>
          </ul>
        </div>

        <div className="p-5 border border-[var(--hairline)] bg-[var(--ivory)] space-y-2">
          <h2 className="font-display text-xl text-[var(--ink)] m-0">
            Samples &amp; Lead Times
          </h2>
          <p className="text-xs text-[var(--ink-muted)] m-0">
            Eligible Ready-to-Wear and festive ensembles ship in <strong>3–5 weeks</strong>{' '}
            following sample sign-off. Bridal Couture SKUs are excluded from standard wholesale
            and quoted individually.
          </p>
          <p className="text-xs text-[var(--ink-muted)] m-0">
            Proposed terms: 50% illustrative deposit upon PO approval, 50% balance prior to
            dispatch (subject to credit review).
          </p>
        </div>

        <div className="p-5 border border-[var(--hairline)] bg-[var(--ivory)] space-y-3">
          <h2 className="font-display text-xl text-[var(--ink)] m-0">
            Approval Workflow
          </h2>
          <ol className="text-xs text-[var(--ink)] space-y-1.5 pl-4 m-0">
            <li>
              <strong>1. Buyer</strong> submits style &amp; size breakdown
            </li>
            <li>
              <strong>2. Finance</strong> reviews proposed deposit &amp; terms
            </li>
            <li>
              <strong>3. Production Coordinator</strong> confirms loom &amp; dispatch window
            </li>
          </ol>
        </div>
      </section>

      {/* Sample Reorder Flow */}
      <section
        aria-labelledby="reorder-heading"
        className="p-5 border border-[var(--hairline-strong)] bg-[var(--parchment)] flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <h2 id="reorder-heading" className="font-display text-xl text-[var(--ink)] m-0">
            Sample Reorder Flow
          </h2>
          <p className="text-xs text-[var(--ink-muted)] m-0">
            Load a previous trade order’s styles and size breakdown directly into the builder.
            Try pre-seeded reference{' '}
            <button
              type="button"
              onClick={() => {
                setReorderInput('MKE-TRD-2026-014');
                handleLoadReorder('MKE-TRD-2026-014');
              }}
              className="underline underline-offset-2 text-[var(--burgundy)] font-medium tabular-nums"
            >
              MKE-TRD-2026-014
            </button>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={reorderInput}
            onChange={(e) => setReorderInput(e.target.value)}
            aria-label="Past trade quote reference"
            placeholder="MKE-TRD-2026-014"
            className="px-3 py-2 text-xs tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)] w-48"
          />
          <button
            type="button"
            onClick={() => handleLoadReorder()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs bg-[var(--ink)] text-[var(--ivory)] hover:opacity-90"
          >
            <RotateCcw size={13} />
            Load Past Order
          </button>
        </div>
      </section>
      {reorderError && (
        <p className="text-xs text-[var(--burgundy)] -mt-6 m-0">{reorderError}</p>
      )}

      {/* Main Builder + Quote Submission */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Interactive Trade Order Builder */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl text-[var(--ink)] m-0">
              Interactive Trade Order Builder
            </h2>
            <div className="flex items-center gap-2">
              <select
                value={addSku}
                onChange={(e) => setAddSku(e.target.value)}
                aria-label="Select eligible design to add"
                className="px-3 py-2 text-xs bg-[var(--ivory)] border border-[var(--hairline-strong)]"
              >
                {tradeProducts.map((p) => (
                  <option key={p.sku} value={p.sku}>
                    {p.sku} · {p.name} ({formatPkr(p.pricePkr)})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddStyle}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs bg-[var(--burgundy)] text-[var(--ivory)]"
              >
                <Plus size={14} />
                Add Style
              </button>
            </div>
          </div>

          {lines.length === 0 ? (
            <div className="p-8 border border-[var(--hairline)] text-center text-xs text-[var(--ink-muted)]">
              No styles selected. Choose an eligible design above to begin building your
              wholesale order.
            </div>
          ) : (
            <div className="space-y-4">
              {lineCalculations.map(({ line, totalUnits, discountPercent, netPkr, meetsMoq }) => {
                const product = tradeProducts.find((p) => p.sku === line.sku);
                return (
                  <div
                    key={line.sku}
                    className="border border-[var(--hairline)] bg-[var(--ivory)] p-4 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-3 hairline-b">
                      <div className="flex gap-3 items-center">
                        {product && (
                          <img
                            src={product.image}
                            alt={line.name}
                            className="w-12 h-14 object-cover hairline-all"
                          />
                        )}
                        <div>
                          <p className="text-[11px] tabular-nums text-[var(--ink-muted)] m-0">
                            {line.sku} · Base {formatPkr(line.unitBasePricePkr)} / unit
                          </p>
                          <p className="font-display text-xl text-[var(--ink)] m-0">
                            {line.name}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {product && (
                          <select
                            value={line.color}
                            onChange={(e) => handleColorChange(line.sku, e.target.value)}
                            aria-label={`Colour for ${line.name}`}
                            className="px-2.5 py-1.5 text-xs bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                          >
                            {product.colors.map((c) => (
                              <option key={c.name} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveLine(line.sku)}
                          aria-label={`Remove ${line.name}`}
                          className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--burgundy)]"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>

                    {/* Size breakdown inputs */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {STD_SIZES.map((sz) => (
                        <div key={sz} className="space-y-1">
                          <label
                            htmlFor={`trade-${line.sku}-${sz}`}
                            className="block text-[11px] font-medium text-[var(--ink-muted)]"
                          >
                            {sz}
                          </label>
                          <input
                            id={`trade-${line.sku}-${sz}`}
                            type="number"
                            min={0}
                            max={500}
                            value={line.sizeBreakdown[sz]}
                            onChange={(e) =>
                              handleSizeQtyChange(line.sku, sz, e.target.value)
                            }
                            className="w-full px-2.5 py-1.5 text-xs tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Line subtotal & tier feedback */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 hairline-t text-xs tabular-nums">
                      <div>
                        <span className="text-[var(--ink-muted)]">Units: </span>
                        <strong className="text-[var(--ink)]">{totalUnits}</strong>
                        {!meetsMoq ? (
                          <span className="ml-2 text-[var(--burgundy)]">
                            (Below MOQ of 5 units)
                          </span>
                        ) : (
                          <span className="ml-2 text-[var(--ink-muted)]">
                            · Tier Discount: {discountPercent}% off
                          </span>
                        )}
                      </div>
                      <div className="font-medium text-[var(--ink)]">
                        Line Total: {formatPkr(netPkr)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Summary & Business Quote Request Form */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-[var(--hairline)] bg-[var(--parchment)] p-5 space-y-3">
            <h3 className="font-display text-xl text-[var(--ink)] m-0">
              Trade Estimate Summary
            </h3>
            <dl className="space-y-2 text-xs m-0 tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[var(--ink-muted)]">Total Units</dt>
                <dd className="m-0 font-medium">{totals.totalUnits}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--ink-muted)]">Gross Total</dt>
                <dd className="m-0">{formatPkr(totals.grossTotalPkr)}</dd>
              </div>
              <div className="flex justify-between text-[var(--burgundy)]">
                <dt>Tier Discounts ({effectiveDiscountPercent}% avg)</dt>
                <dd className="m-0">−{formatPkr(totals.discountAmountPkr)}</dd>
              </div>
              <div className="flex justify-between pt-2 hairline-t text-sm font-medium">
                <dt>Estimated Net Total</dt>
                <dd className="m-0">{formatPkr(totals.netTotalPkr)}</dd>
              </div>
              <div className="flex justify-between text-[11px] text-[var(--ink-muted)]">
                <dt>Proposed 50% Deposit</dt>
                <dd className="m-0">{formatPkr(Math.round(totals.netTotalPkr * 0.5))}</dd>
              </div>
            </dl>
          </div>

          {/* Quote Form */}
          <form
            onSubmit={handleSubmitQuote}
            className="border border-[var(--hairline)] bg-[var(--ivory)] p-5 space-y-4"
          >
            <div className="flex items-start gap-2">
              <Building2 size={16} className="text-[var(--burgundy)] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-xl text-[var(--ink)] m-0">
                  Business Quote Request
                </h3>
                <p className="text-[11px] text-[var(--ink-muted)] m-0 mt-0.5">
                  Student demo only — enter fictional business details.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label htmlFor="trade-biz" className="block font-medium mb-1">
                  Fictional Business Name
                </label>
                <input
                  id="trade-biz"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Noor Boutique Demo"
                  className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="trade-contact" className="block font-medium mb-1">
                    Contact Person
                  </label>
                  <input
                    id="trade-contact"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                </div>
                <div>
                  <label htmlFor="trade-role" className="block font-medium mb-1">
                    Role
                  </label>
                  <input
                    id="trade-role"
                    type="text"
                    value={contactRole}
                    onChange={(e) => setContactRole(e.target.value)}
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="trade-email" className="block font-medium mb-1">
                    Demo Email
                  </label>
                  <input
                    id="trade-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@example.com"
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                </div>
                <div>
                  <label htmlFor="trade-city" className="block font-medium mb-1">
                    City
                  </label>
                  <input
                    id="trade-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="trade-pref" className="block font-medium mb-1">
                    Preferred Contact
                  </label>
                  <select
                    id="trade-pref"
                    value={preferredContact}
                    onChange={(e) =>
                      setPreferredContact(
                        e.target.value as 'Email' | 'Phone' | 'Atelier Call'
                      )
                    }
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  >
                    <option value="Email">Email</option>
                    <option value="Phone">Phone</option>
                    <option value="Atelier Call">Atelier Call</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="trade-date" className="block font-medium mb-1">
                    Desired Delivery
                  </label>
                  <input
                    id="trade-date"
                    type="date"
                    value={desiredDate}
                    onChange={(e) => setDesiredDate(e.target.value)}
                    className="w-full px-3 py-2 tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="trade-notes" className="block font-medium mb-1">
                  Notes
                </label>
                <textarea
                  id="trade-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Sample fabric request or packaging notes..."
                  className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs text-[var(--burgundy)] m-0">{formError}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 text-xs font-medium bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-95"
            >
              Submit Trade Quote Request
            </button>
          </form>

          {submittedQuote && (
            <div className="p-4 border border-[var(--burgundy)] bg-[var(--parchment)] space-y-2 text-xs">
              <p className="font-medium text-[var(--burgundy)] flex items-center gap-1.5 m-0">
                <Check size={15} />
                Quote Submitted (Demo)
              </p>
              <p className="font-display text-lg text-[var(--ink)] m-0 tabular-nums">
                {submittedQuote.ref}
              </p>
              <p className="text-[var(--ink-muted)] m-0">
                {submittedQuote.totalUnits} units · Net{' '}
                {formatPkr(submittedQuote.netTotalPkr)}. Status: {submittedQuote.status}.
              </p>
            </div>
          )}

          {tradeQuotes.length > 0 && (
            <div className="border border-[var(--hairline)] p-4 space-y-2">
              <p className="text-xs font-medium text-[var(--ink)] m-0">
                Recent Demo Trade Quotes
              </p>
              <ul className="space-y-1.5 m-0 p-0 list-none text-xs">
                {tradeQuotes.slice(0, 4).map((q) => (
                  <li key={q.ref} className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setReorderInput(q.ref);
                        handleLoadReorder(q.ref);
                      }}
                      className="text-[var(--burgundy)] underline underline-offset-2 tabular-nums text-left"
                    >
                      {q.ref}
                    </button>
                    <span className="text-[var(--ink-muted)] tabular-nums">
                      {q.totalUnits} units
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default TradeOrdersPage;
