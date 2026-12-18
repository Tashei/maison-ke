import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Download, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPkr } from '../config/brand';
import { DemoOrder } from '../types';

const DEMO_STAGES = [
  {
    stage: 1,
    label: 'Order Received',
    detail: 'Demo order logged and queued for atelier review.',
  },
  {
    stage: 2,
    label: 'Fit Approval',
    detail: 'Measurements, proportions, and fabric allocation verified.',
  },
  {
    stage: 3,
    label: 'Production',
    detail: 'Tailoring, handwork embroidery, and quality inspection in progress.',
  },
  {
    stage: 4,
    label: 'Dispatch',
    detail: 'Packed in breathable muslin garment cover for courier or pickup.',
  },
] as const;

function buildReceiptText(order: DemoOrder, brandName: string): string {
  const lines: string[] = [
    `${brandName.toUpperCase()} — STUDENT DEMO RECEIPT`,
    '============================================================',
    `Order Reference : ${order.ref}`,
    `Date            : ${new Date(order.createdAt).toLocaleString()}`,
    `Order Segment   : ${order.segment}`,
    `Recipient       : ${order.customerName}`,
    `Email / Phone   : ${order.email} / ${order.phone}`,
    `Delivery        : ${order.deliveryMethod}`,
    `Address         : ${order.address}, ${order.city}`,
    order.notes ? `Notes           : ${order.notes}` : '',
    '',
    'ITEMS',
    '------------------------------------------------------------',
  ].filter(Boolean);

  for (const item of order.items) {
    const priceStr = item.priceOnQuote
      ? 'Quote Required'
      : formatPkr(item.unitPricePkr * item.quantity);
    lines.push(
      `- ${item.name} (${item.sku}) | ${item.color} | Size ${item.size} | Qty ${item.quantity} | ${priceStr}`
    );
    if (item.isCustom && item.customSpec) {
      const spec = item.customSpec;
      lines.push(
        `  Custom: ${spec.garmentType}, ${spec.fabricOption}, ${spec.embroideryTier}`
      );
      const meas = Object.entries(spec.measurements)
        .map(([k, v]) => `${k}: ${v}${spec.unit}`)
        .join(', ');
      if (meas) {
        lines.push(`  Measurements (${spec.unit}): ${meas}`);
      }
      if (spec.eventDate) {
        lines.push(`  Event Date: ${spec.eventDate}`);
      }
    }
  }

  lines.push(
    '------------------------------------------------------------',
    `Subtotal        : ${formatPkr(order.subtotalPkr)}`,
    `Demo Shipping   : ${formatPkr(order.shippingPkr)}`,
    `Total           : ${formatPkr(order.totalPkr)}`,
    '',
    'Note: Illustrative student demonstration receipt only.',
    'Applicable taxes would be confirmed at real launch.'
  );

  return lines.join('\n');
}

export const OrderStatusPage: React.FC = () => {
  const { ref = '' } = useParams<{ ref: string }>();
  const navigate = useNavigate();
  const { getOrderByRef, orders, brandInfo } = useStore();

  const order = getOrderByRef(ref);
  const [previewStage, setPreviewStage] = useState<number>(order?.stage ?? 1);
  const [lookupRef, setLookupRef] = useState<string>(ref);

  useEffect(() => {
    setPreviewStage(order?.stage ?? 1);
    setLookupRef(ref);
  }, [order, ref]);

  const handleDownloadReceipt = () => {
    if (!order) return;
    const text = buildReceiptText(order, brandInfo.maisonName);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.ref}-demo-receipt.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupRef.trim()) return;
    navigate(`/orders/${encodeURIComponent(lookupRef.trim())}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <header className="pb-6 hairline-b flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[var(--burgundy)] m-0">
            Order Confirmation &amp; Tracking
          </p>
          <h1 className="font-display text-4xl text-[var(--ink)] mt-2 mb-0">
            {order ? `Order ${order.ref}` : 'Order Lookup'}
          </h1>
        </div>

        <form onSubmit={handleLookupSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={lookupRef}
            onChange={(e) => setLookupRef(e.target.value)}
            placeholder="MKE-ORD-2026-..."
            aria-label="Lookup order reference"
            className="px-3 py-2 text-xs tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)] w-48"
          />
          <button
            type="submit"
            className="px-4 py-2 text-xs bg-[var(--ink)] text-[var(--ivory)]"
          >
            Find Order
          </button>
        </form>
      </header>

      {!order ? (
        <div className="space-y-6">
          <div className="p-6 border border-[var(--hairline)] bg-[var(--parchment)] space-y-3">
            <p className="text-sm text-[var(--ink)] m-0">
              No demo order found for reference{' '}
              <strong className="tabular-nums">{ref}</strong> in this browser’s session.
            </p>
            <p className="text-xs text-[var(--ink-muted)] m-0">
              Place a demo order via Checkout or select one of your previously placed orders
              below.
            </p>
          </div>

          {orders.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                Your Placed Demo Orders
              </h2>
              <ul className="divide-y divide-[var(--hairline)] border border-[var(--hairline)] m-0 p-0 list-none">
                {orders.map((o) => (
                  <li key={o.ref} className="p-4 flex items-center justify-between gap-4">
                    <div className="text-xs space-y-0.5">
                      <Link
                        to={`/orders/${o.ref}`}
                        className="font-medium text-[var(--burgundy)] underline underline-offset-2 tabular-nums"
                      >
                        {o.ref}
                      </Link>
                      <p className="text-[var(--ink-muted)] m-0">
                        {o.segment} · {o.customerName} · {o.items.length} item(s)
                      </p>
                    </div>
                    <span className="text-xs font-medium tabular-nums">
                      {formatPkr(o.totalPkr)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Illustrative Order Status Tracker */}
          <section
            aria-labelledby="tracker-heading"
            className="border border-[var(--hairline-strong)] bg-[var(--parchment)] p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] text-[var(--burgundy)] m-0">
                  Illustrative Demo Stages (Simulation)
                </p>
                <h2 id="tracker-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                  Atelier Progress Tracker
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPreviewStage((s) => (s < 4 ? s + 1 : 1))
                  }
                  className="px-4 py-2 text-xs bg-[var(--ink)] text-[var(--ivory)] hover:opacity-90"
                >
                  {previewStage < 4 ? 'Preview Next Stage' : 'Reset Stage Preview'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs border border-[var(--hairline-strong)] bg-[var(--ivory)] text-[var(--ink)] hover:bg-[var(--ivory)]/70"
                >
                  <Download size={14} />
                  Download .txt Receipt
                </button>
              </div>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-4 gap-3 m-0 p-0 list-none">
              {DEMO_STAGES.map((st) => {
                const isDone = previewStage >= st.stage;
                const isCurrent = previewStage === st.stage;
                return (
                  <li
                    key={st.stage}
                    className={`p-4 border transition-colors ${
                      isCurrent
                        ? 'border-[var(--burgundy)] bg-[var(--ivory)]'
                        : isDone
                        ? 'border-[var(--hairline-strong)] bg-[var(--ivory)]'
                        : 'border-[var(--hairline)] bg-[var(--parchment)] opacity-65'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] tabular-nums text-[var(--ink-muted)]">
                        Stage {st.stage} of 4
                      </span>
                      {isDone && (
                        <Check size={14} className="text-[var(--burgundy)]" />
                      )}
                    </div>
                    <p className="text-sm font-medium text-[var(--ink)] m-0">
                      {st.label}
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)] mt-1 mb-0">
                      {st.detail}
                    </p>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Order Details + Itemized Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-display text-2xl text-[var(--ink)] m-0">
                Itemized Order Summary
              </h2>
              <ul className="divide-y divide-[var(--hairline)] border border-[var(--hairline)] m-0 p-0 list-none">
                {order.items.map((item) => {
                  const spec = item.customSpec;
                  const measEntries = spec ? Object.entries(spec.measurements) : [];
                  return (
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
                        {item.isCustom && spec && (
                          <div className="p-2.5 bg-[var(--parchment)] border border-[var(--hairline)] space-y-0.5">
                            <p className="text-[var(--burgundy)] font-medium m-0">
                              Custom Studio · {spec.garmentType} · {spec.fabricOption} ·{' '}
                              {spec.embroideryTier}
                            </p>
                            {measEntries.length > 0 && (
                              <p className="text-[var(--ink-muted)] m-0 tabular-nums">
                                Measurements ({spec.unit}):{' '}
                                {measEntries
                                  .map(([k, v]) => `${k} ${v}${spec.unit}`)
                                  .join(' · ')}
                              </p>
                            )}
                            {spec.eventDate && (
                              <p className="text-[var(--ink-muted)] m-0 tabular-nums">
                                Event Date: {spec.eventDate}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                      <p className="text-xs font-medium tabular-nums m-0">
                        {item.priceOnQuote
                          ? 'Quote Required'
                          : formatPkr(item.unitPricePkr * item.quantity)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="border border-[var(--hairline)] bg-[var(--ivory)] p-5 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-[var(--ink)]">
                  <Package size={16} className="text-[var(--burgundy)]" />
                  <h3 className="font-display text-xl m-0">Order Details</h3>
                </div>
                <dl className="space-y-1.5 m-0">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--ink-muted)]">Order Type</dt>
                    <dd className="m-0 font-medium">{order.segment}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--ink-muted)]">Placed</dt>
                    <dd className="m-0 tabular-nums">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--ink-muted)]">Recipient</dt>
                    <dd className="m-0 text-right">{order.customerName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--ink-muted)]">Delivery</dt>
                    <dd className="m-0 text-right">{order.deliveryMethod}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--ink-muted)]">Address</dt>
                    <dd className="m-0 text-right">
                      {order.address}, {order.city}
                    </dd>
                  </div>
                </dl>

                <div className="pt-3 hairline-t space-y-1.5 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-muted)]">Subtotal</span>
                    <span>{formatPkr(order.subtotalPkr)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-muted)]">Demo Shipping</span>
                    <span>{formatPkr(order.shippingPkr)}</span>
                  </div>
                  <div className="flex justify-between pt-2 hairline-t text-sm font-medium">
                    <span>Total</span>
                    <span className="text-[var(--burgundy)]">
                      {formatPkr(order.totalPkr)}
                    </span>
                  </div>
                </div>
              </div>

              {orders.length > 1 && (
                <div className="border border-[var(--hairline)] p-4 space-y-2 text-xs">
                  <p className="font-medium text-[var(--ink)] m-0">Other Demo Orders</p>
                  <ul className="space-y-1 m-0 p-0 list-none">
                    {orders.map((o) => (
                      <li key={o.ref} className="flex justify-between">
                        <Link
                          to={`/orders/${o.ref}`}
                          className={`tabular-nums underline underline-offset-2 ${
                            o.ref === order.ref
                              ? 'text-[var(--burgundy)] font-medium'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {o.ref}
                        </Link>
                        <span className="tabular-nums text-[var(--ink-muted)]">
                          {formatPkr(o.totalPkr)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderStatusPage;
