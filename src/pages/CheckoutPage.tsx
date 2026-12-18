import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import { useStore, RTW_SHIPPING_PKR } from '../context/StoreContext';
import { formatPkr } from '../config/brand';
import { DemoOrder, OrderSegment } from '../types';

type DeliveryMethod = DemoOrder['deliveryMethod'];
type PaymentMethod =
  | 'Illustrative Card (No Card Input)'
  | 'Cash on Delivery (Demo)'
  | 'Custom Deposit & Balance (50% Proposed)';

const CHECKOUT_STEPS = [
  { num: 1, title: 'Basket' },
  { num: 2, title: 'Details' },
  { num: 3, title: 'Delivery' },
  { num: 4, title: 'Payment' },
  { num: 5, title: 'Review' },
  { num: 6, title: 'Place Order' },
] as const;

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    basket,
    basketSubtotalPkr,
    placeDemoOrder,
    trackEvent,
    showToast,
  } = useStore();

  const [step, setStep] = useState<number>(1);

  // Step 2: Order Type & Fictional Details
  const [segment, setSegment] = useState<OrderSegment>('B2C');
  const [customerName, setCustomerName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [city, setCity] = useState<string>('Lahore');
  const [address, setAddress] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [contactRole, setContactRole] = useState<string>('');
  const [quoteRef, setQuoteRef] = useState<string>('');
  const [step2Errors, setStep2Errors] = useState<Record<string, string>>({});

  // Step 3: Delivery
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(
    'Standard Pakistan Delivery'
  );

  // Step 4: Demo Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    'Cash on Delivery (Demo)'
  );

  // Step 5: Policy Acknowledgement
  const [policyAccepted, setPolicyAccepted] = useState<boolean>(false);
  const [step5Error, setStep5Error] = useState<string>('');

  // Track checkout_start once on mount
  useEffect(() => {
    trackEvent('checkout_start', {
      valuePkr: basketSubtotalPkr,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasCustomItems = basket.some((item) => item.isCustom);
  const hasQuoteItems = basket.some((item) => item.priceOnQuote);
  const shippingPkr =
    deliveryMethod === 'Atelier Pickup (Lahore)' ? 0 : RTW_SHIPPING_PKR;
  const totalPkr = basketSubtotalPkr + shippingPkr;

  const fillFictionalSample = () => {
    setCustomerName('Zainab Tariq (Demo)');
    setEmail('zainab.demo@example.com');
    setPhone('0300-0000000');
    setCity('Lahore');
    setAddress('14-B Gulberg III (Fictional Demo Address)');
    if (segment === 'B2B') {
      setCompanyName('Noor Heritage Boutique (Demo)');
      setContactRole('Buying Director');
    }
    setStep2Errors({});
    showToast('Fictional demo details populated');
  };

  const validateStep2 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!customerName.trim()) errs.customerName = 'Enter a fictional full name.';
    if (!email.trim() || !email.includes('@')) {
      errs.email = 'Enter a fictional email address.';
    }
    if (!phone.trim()) errs.phone = 'Enter a fictional phone number.';
    if (!city.trim()) errs.city = 'Enter a city.';
    if (!address.trim()) errs.address = 'Enter a fictional delivery address.';
    if (segment === 'B2B') {
      if (!companyName.trim()) errs.companyName = 'Enter a fictional company name.';
      if (!contactRole.trim()) errs.contactRole = 'Enter a contact role.';
    }
    setStep2Errors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 2 && !validateStep2()) return;
    if (step === 5 && !policyAccepted) {
      setStep5Error('Please acknowledge the student demo & policy terms to continue.');
      return;
    }
    setStep5Error('');
    setStep((s) => Math.min(6, s + 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const handlePlaceOrder = () => {
    if (!policyAccepted) {
      setStep(5);
      setStep5Error('Please acknowledge the student demo & policy terms first.');
      return;
    }

    const displayCustomer =
      segment === 'B2B'
        ? `${companyName.trim()} — ${customerName.trim()} (${contactRole.trim()})`
        : customerName.trim();

    const noteParts = [
      `Payment: ${paymentMethod}`,
      quoteRef.trim() ? `Quote Ref: ${quoteRef.trim()}` : '',
    ].filter(Boolean);

    const created = placeDemoOrder({
      segment,
      customerName: displayCustomer,
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      deliveryMethod,
      items: basket,
      subtotalPkr: basketSubtotalPkr,
      shippingPkr,
      discountPkr: 0,
      totalPkr,
      hasQuoteItems,
      notes: noteParts.join(' · '),
    });

    showToast(`Demo order ${created.ref} placed`);
    navigate(`/orders/${created.ref}`);
  };

  if (basket.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-5">
        <h1 className="font-display text-4xl text-[var(--ink)] m-0">
          Your basket is empty
        </h1>
        <p className="text-sm text-[var(--ink-muted)] mx-auto">
          Add a Ready to Wear piece or Custom Studio commission before proceeding to demo
          checkout.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/ready-to-wear"
            className="px-5 py-2.5 text-xs bg-[var(--ink)] text-[var(--ivory)]"
          >
            Browse Ready to Wear
          </Link>
          <Link
            to="/custom-studio"
            className="px-5 py-2.5 text-xs bg-[var(--burgundy)] text-[var(--ivory)]"
          >
            Open Custom Studio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Prominent Fictional Info Banner */}
      <div
        role="note"
        className="p-4 border border-[var(--burgundy)] bg-[var(--parchment)] flex items-start gap-3"
      >
        <AlertCircle size={18} className="text-[var(--burgundy)] shrink-0 mt-0.5" />
        <div className="text-xs text-[var(--ink)] space-y-0.5">
          <p className="font-medium m-0">
            Student Demo Checkout — Enter Fictional Information Only
          </p>
          <p className="text-[var(--ink-muted)] m-0">
            Do not enter real personal addresses, phone numbers, or real payment card
            details. No real order or financial transaction is processed.
          </p>
        </div>
      </div>

      {/* Header & Stepper */}
      <header className="pb-6 hairline-b">
        <h1 className="font-display text-4xl text-[var(--ink)] m-0">Demo Checkout</h1>
        <nav aria-label="Checkout steps" className="pt-5">
          <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2 m-0 p-0 list-none">
            {CHECKOUT_STEPS.map((item) => {
              const active = step === item.num;
              const done = step > item.num;
              return (
                <li key={item.num}>
                  <button
                    type="button"
                    disabled={item.num > step}
                    onClick={() => {
                      if (item.num < step) setStep(item.num);
                    }}
                    aria-current={active ? 'step' : undefined}
                    className={`w-full text-left px-3 py-2 border text-xs ${
                      active
                        ? 'border-[var(--burgundy)] bg-[var(--parchment)] text-[var(--ink)] font-medium'
                        : done
                        ? 'border-[var(--hairline-strong)] bg-[var(--ivory)] text-[var(--ink)]'
                        : 'border-[var(--hairline)] text-[var(--ink-subtle)] cursor-not-allowed'
                    }`}
                  >
                    <span className="block text-[10px] tabular-nums text-[var(--ink-muted)]">
                      Step {item.num}/6
                    </span>
                    {item.title}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Main Step Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1 */}
          {step === 1 && (
            <section className="space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                1. Review Basket &amp; Configurations
              </h2>
              <ul className="divide-y divide-[var(--hairline)] border border-[var(--hairline)] m-0 p-0 list-none">
                {basket.map((item) => (
                  <li key={item.id} className="p-4 flex gap-4 items-start">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover hairline-all shrink-0"
                    />
                    <div className="flex-1 text-xs space-y-1">
                      <p className="font-display text-lg text-[var(--ink)] m-0">
                        {item.name}
                      </p>
                      <p className="text-[var(--ink-muted)] m-0">
                        {item.sku} · {item.color} · Size {item.size} · Qty {item.quantity}
                      </p>
                      {item.isCustom && item.customSpec && (
                        <p className="text-[var(--burgundy)] m-0">
                          Custom Studio · {item.customSpec.fabricOption} ·{' '}
                          {item.customSpec.embroideryTier}
                        </p>
                      )}
                    </div>
                    <p className="text-xs font-medium tabular-nums m-0">
                      {item.priceOnQuote
                        ? 'Quote'
                        : formatPkr(item.unitPricePkr * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                to="/basket"
                className="inline-block text-xs text-[var(--burgundy)] underline underline-offset-4"
              >
                Edit items in Basket
              </Link>
            </section>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                  2. Order Type &amp; Fictional Details
                </h2>
                <button
                  type="button"
                  onClick={fillFictionalSample}
                  className="px-3.5 py-1.5 text-xs border border-[var(--gold)] text-[var(--ink)] hover:bg-[var(--parchment)]"
                >
                  Fill Fictional Sample
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-md">
                {(['B2C', 'B2B'] as const).map((seg) => (
                  <button
                    key={seg}
                    type="button"
                    onClick={() => setSegment(seg)}
                    className={`p-3 text-left border text-xs ${
                      segment === seg
                        ? 'border-[var(--burgundy)] bg-[var(--parchment)] font-medium'
                        : 'border-[var(--hairline)]'
                    }`}
                  >
                    {seg === 'B2C' ? 'Personal (B2C)' : 'Business / Trade (B2B)'}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {segment === 'B2B' && (
                  <>
                    <div>
                      <label htmlFor="co-company" className="block font-medium mb-1">
                        Fictional Company Name
                      </label>
                      <input
                        id="co-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Heritage Boutique Demo"
                        className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                      />
                      {step2Errors.companyName && (
                        <p className="text-[var(--burgundy)] mt-1 mb-0">
                          {step2Errors.companyName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="co-role" className="block font-medium mb-1">
                        Contact Role
                      </label>
                      <input
                        id="co-role"
                        type="text"
                        value={contactRole}
                        onChange={(e) => setContactRole(e.target.value)}
                        placeholder="e.g. Head Buyer"
                        className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                      />
                      {step2Errors.contactRole && (
                        <p className="text-[var(--burgundy)] mt-1 mb-0">
                          {step2Errors.contactRole}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="co-quoteref" className="block font-medium mb-1">
                        Trade Quote Reference (optional)
                      </label>
                      <input
                        id="co-quoteref"
                        type="text"
                        value={quoteRef}
                        onChange={(e) => setQuoteRef(e.target.value)}
                        placeholder="e.g. MKE-TRD-2026-014"
                        className="w-full px-3 py-2 tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="co-name" className="block font-medium mb-1">
                    Fictional Full Name
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Zainab Tariq"
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                  {step2Errors.customerName && (
                    <p className="text-[var(--burgundy)] mt-1 mb-0">
                      {step2Errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-email" className="block font-medium mb-1">
                    Fictional Email
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="demo@example.com"
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                  {step2Errors.email && (
                    <p className="text-[var(--burgundy)] mt-1 mb-0">
                      {step2Errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-phone" className="block font-medium mb-1">
                    Fictional Phone
                  </label>
                  <input
                    id="co-phone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-0000000"
                    className="w-full px-3 py-2 tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                  {step2Errors.phone && (
                    <p className="text-[var(--burgundy)] mt-1 mb-0">
                      {step2Errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-city" className="block font-medium mb-1">
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                  {step2Errors.city && (
                    <p className="text-[var(--burgundy)] mt-1 mb-0">{step2Errors.city}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="co-address" className="block font-medium mb-1">
                    Fictional Delivery Address
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, sector, or demo studio note"
                    className="w-full px-3 py-2 bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                  {step2Errors.address && (
                    <p className="text-[var(--burgundy)] mt-1 mb-0">
                      {step2Errors.address}
                    </p>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <section className="space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                3. Delivery or Studio Collection
              </h2>
              <div className="space-y-3">
                {(
                  [
                    {
                      value: 'Standard Pakistan Delivery' as DeliveryMethod,
                      title: 'Pakistan Standard Delivery',
                      desc: hasCustomItems
                        ? 'Proposed custom courier dispatch after 4–8 week tailoring window.'
                        : '3–5 business days across Lahore, Karachi, Islamabad & major cities.',
                      rate: formatPkr(RTW_SHIPPING_PKR),
                    },
                    {
                      value: 'Atelier Pickup (Lahore)' as DeliveryMethod,
                      title: 'Lahore / Karachi Demo Studio Collection',
                      desc: 'Collect in person with an optional final fit check.',
                      rate: formatPkr(0),
                    },
                    {
                      value: 'B2B Freight Dispatch' as DeliveryMethod,
                      title: 'B2B Consolidated Freight Dispatch',
                      desc: 'Proposed boxed garment dispatch for wholesale & boutique orders.',
                      rate: formatPkr(RTW_SHIPPING_PKR),
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setDeliveryMethod(opt.value)}
                    className={`w-full text-left p-4 border flex items-start justify-between gap-4 ${
                      deliveryMethod === opt.value
                        ? 'border-[var(--burgundy)] bg-[var(--parchment)]'
                        : 'border-[var(--hairline)]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[var(--ink)] m-0">
                        {opt.title}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] mt-1 mb-0">
                        {opt.desc}
                      </p>
                    </div>
                    <span className="text-xs font-medium tabular-nums text-[var(--ink)] shrink-0">
                      {opt.rate}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <section className="space-y-4">
              <div>
                <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                  4. Demo Payment Method
                </h2>
                <p className="text-xs text-[var(--burgundy)] mt-1 mb-0">
                  No real payment is processed and no card numbers are collected.
                </p>
              </div>
              <div className="space-y-3">
                {(
                  [
                    {
                      value: 'Cash on Delivery (Demo)' as PaymentMethod,
                      desc: 'Pay upon delivery in PKR (illustrative demo option).',
                    },
                    {
                      value: 'Illustrative Card (No Card Input)' as PaymentMethod,
                      desc: 'Simulates an authorised card checkout without collecting any card number.',
                    },
                    {
                      value: 'Custom Deposit & Balance (50% Proposed)' as PaymentMethod,
                      desc: `Illustrative 50% deposit (${formatPkr(
                        Math.round(totalPkr * 0.5)
                      )}) subject to atelier approval; balance prior to dispatch.`,
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPaymentMethod(opt.value)}
                    className={`w-full text-left p-4 border ${
                      paymentMethod === opt.value
                        ? 'border-[var(--burgundy)] bg-[var(--parchment)]'
                        : 'border-[var(--hairline)]'
                    }`}
                  >
                    <p className="text-sm font-medium text-[var(--ink)] m-0">{opt.value}</p>
                    <p className="text-xs text-[var(--ink-muted)] mt-1 mb-0">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* STEP 5 */}
          {step === 5 && (
            <section className="space-y-5">
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                5. Review &amp; Policy Acknowledgement
              </h2>
              <div className="border border-[var(--hairline)] bg-[var(--parchment)] p-5 space-y-3 text-xs">
                <p className="m-0">
                  <strong>Order Type:</strong> {segment}
                </p>
                <p className="m-0">
                  <strong>Recipient:</strong> {customerName} ({email} · {phone})
                </p>
                <p className="m-0">
                  <strong>Address:</strong> {address}, {city}
                </p>
                <p className="m-0">
                  <strong>Delivery:</strong> {deliveryMethod}
                </p>
                <p className="m-0">
                  <strong>Payment Simulation:</strong> {paymentMethod}
                </p>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[var(--ink)]">
                <input
                  type="checkbox"
                  checked={policyAccepted}
                  onChange={(e) => {
                    setPolicyAccepted(e.target.checked);
                    setStep5Error('');
                  }}
                  className="mt-0.5 accent-[var(--burgundy)]"
                />
                <span>
                  I acknowledge this is a student demonstration using fictional data, and I
                  have reviewed the{' '}
                  <Link
                    to="/policies/returns-exchanges"
                    className="text-[var(--burgundy)] underline underline-offset-2"
                  >
                    Returns &amp; Exchanges Policy
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/policies/custom-order"
                    className="text-[var(--burgundy)] underline underline-offset-2"
                  >
                    Custom Order Policy
                  </Link>
                  .
                </span>
              </label>

              {step5Error && (
                <p className="text-xs text-[var(--burgundy)] m-0">{step5Error}</p>
              )}
            </section>
          )}

          {/* STEP 6 */}
          {step === 6 && (
            <section className="p-6 border border-[var(--hairline-strong)] bg-[var(--parchment)] space-y-4">
              <div className="flex items-center gap-2 text-[var(--burgundy)]">
                <ShieldCheck size={18} />
                <span className="text-xs font-medium">Ready to Place Demo Order</span>
              </div>
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                6. Confirm &amp; Generate Demo Order Reference
              </h2>
              <p className="text-xs text-[var(--ink-muted)] m-0">
                Clicking below records your demo order locally in your browser, clears your
                basket, and opens your Order Status &amp; Receipt page.
              </p>
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="px-6 py-3 text-xs font-medium bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-95"
              >
                Place Demo Order ({formatPkr(totalPkr)})
              </button>
            </section>
          )}

          {/* Navigation */}
          <div className="pt-6 hairline-t flex items-center justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="px-5 py-2.5 text-xs border border-[var(--hairline-strong)] text-[var(--ink)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--parchment)]"
            >
              Back
            </button>
            {step < 6 && (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 text-xs font-medium bg-[var(--ink)] text-[var(--ivory)] hover:opacity-90"
              >
                Continue to Step {step + 1}
              </button>
            )}
          </div>
        </div>

        {/* Right Summary */}
        <aside className="lg:col-span-4">
          <div className="border border-[var(--hairline)] bg-[var(--parchment)] p-5 space-y-3 text-xs tabular-nums">
            <h3 className="font-display text-xl text-[var(--ink)] m-0">
              Checkout Summary
            </h3>
            <div className="flex justify-between">
              <span className="text-[var(--ink-muted)]">Items ({basket.length})</span>
              <span>{formatPkr(basketSubtotalPkr)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ink-muted)]">Demo Shipping</span>
              <span>{formatPkr(shippingPkr)}</span>
            </div>
            <div className="flex justify-between pt-2 hairline-t text-sm font-medium">
              <span>Total</span>
              <span className="text-[var(--burgundy)]">{formatPkr(totalPkr)}</span>
            </div>
            <p className="text-[11px] text-[var(--ink-muted)] m-0 pt-1">
              Prices are illustrative demo figures; applicable taxes would be confirmed at
              real launch.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
