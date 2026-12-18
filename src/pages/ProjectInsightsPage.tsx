import React, { useMemo, useState } from 'react';
import {
  Download,
  GraduationCap,
  RefreshCw,
  Repeat,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_MODES, formatPkr } from '../config/brand';
import { BrandMode, TrafficSource } from '../types';
import {
  AcademicChannel,
  DELIVERABLES_CHECKLIST,
  IMAGE_ASSET_MANIFEST,
  PART_A_CONCEPT,
  PART_C_SEVEN_PS,
  PART_D_B2B_JOURNEY,
  PART_D_B2C_JOURNEY,
  PART_E_SIMULATED_CHANNELS,
  PART_E_SIMULATED_METADATA,
  PART_E_SIMULATED_PAGES,
  PART_F_ETHICS_REVIEW,
  PART_F_EVALUATION_TEMPLATE,
  PART_F_GROWTH_PLAN,
} from '../data/projectInsights';

type InsightsTab =
  | 'part-a'
  | 'part-c'
  | 'part-d'
  | 'part-e'
  | 'part-f'
  | 'assets';

type AnalyticsMode = 'live' | 'simulated';

const TABS: { id: InsightsTab; label: string }[] = [
  { id: 'part-a', label: 'Part A (Strategy)' },
  { id: 'part-c', label: 'Part C (7Ps)' },
  { id: 'part-d', label: 'Part D (Journeys)' },
  { id: 'part-e', label: 'Part E (Analytics Pack)' },
  { id: 'part-f', label: 'Part F (Evaluation & Roadmap)' },
  { id: 'assets', label: 'Asset Manifest & Deliverables' },
];

const CHANNEL_TO_TRAFFIC_SOURCE: Record<AcademicChannel, TrafficSource> = {
  Organic: 'Search',
  Paid: 'Instagram Lookbook',
  Social: 'Instagram Lookbook',
  Email: 'Trade Referral',
  Direct: 'Direct',
};

const ACADEMIC_CHANNELS: AcademicChannel[] = [
  'Organic',
  'Paid',
  'Social',
  'Email',
  'Direct',
];

function computeRate(numerator: number, denominator: number): string {
  if (denominator <= 0) return 'Not applicable';
  return `${((numerator / denominator) * 100).toFixed(1)}%`;
}

function computeCurrencyRatio(numerator: number, denominator: number): string {
  if (denominator <= 0) return 'Not applicable';
  return formatPkr(Math.round(numerator / denominator));
}

function computeRoas(revenue: number, spend: number): string {
  if (spend <= 0) return 'Not applicable';
  return `${(revenue / spend).toFixed(2)}x`;
}

function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const ProjectInsightsPage: React.FC = () => {
  const {
    brandMode,
    setBrandMode,
    brandInfo,
    analytics,
    setSessionSource,
    resetAnalytics,
    orders,
    tradeQuotes,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<InsightsTab>('part-a');
  const [analyticsMode, setAnalyticsMode] = useState<AnalyticsMode>('live');
  const [selectedAcademicChannel, setSelectedAcademicChannel] =
    useState<AcademicChannel>(() => {
      switch (analytics.sessionSource) {
        case 'Search':
          return 'Organic';
        case 'Instagram Lookbook':
          return 'Social';
        case 'Trade Referral':
          return 'Email';
        default:
          return 'Direct';
      }
    });
  const [assetFilter, setAssetFilter] = useState<'all' | 'jpg' | 'svg'>('all');

  const handleChannelSwitch = (channel: AcademicChannel) => {
    setSelectedAcademicChannel(channel);
    setSessionSource(CHANNEL_TO_TRAFFIC_SOURCE[channel]);
    showToast(`Session attribution switched to ${channel} (${CHANNEL_TO_TRAFFIC_SOURCE[channel]})`);
  };

  // Live Observed Analytics Aggregation
  const liveSummary = useMemo(() => {
    const events = analytics.events;
    const countType = (type: string, seg?: 'B2C' | 'B2B') =>
      events.filter((e) => e.type === type && (!seg || e.segment === seg)).length;

    const sessions = countType('session_start');
    const productViews = countType('product_view');
    const basketAdds = countType('add_to_basket');
    const checkoutStarts = countType('checkout_start');
    const completedOrders = countType('order_complete');
    const tradeQuoteCount = countType('trade_quote');

    const revenuePkr = events
      .filter((e) => e.type === 'order_complete')
      .reduce((sum, e) => sum + (e.valuePkr ?? 0), 0);

    const b2cSessions = countType('session_start', 'B2C');
    const b2cOrders = countType('order_complete', 'B2C');
    const b2cRevenue = events
      .filter((e) => e.type === 'order_complete' && e.segment === 'B2C')
      .reduce((sum, e) => sum + (e.valuePkr ?? 0), 0);

    const b2bSessions = countType('session_start', 'B2B');
    const b2bOrders = countType('order_complete', 'B2B') + tradeQuoteCount;
    const b2bRevenue = events
      .filter(
        (e) =>
          (e.type === 'order_complete' || e.type === 'trade_quote') &&
          e.segment === 'B2B'
      )
      .reduce((sum, e) => sum + (e.valuePkr ?? 0), 0);

    const uncompletedBaskets = Math.max(0, basketAdds - completedOrders);

    // Group by TrafficSource
    const sources: TrafficSource[] = [
      'Direct',
      'Search',
      'Instagram Lookbook',
      'Trade Referral',
    ];
    const bySource = sources.map((src) => {
      const srcEvents = events.filter((e) => e.source === src);
      const sSessions = srcEvents.filter((e) => e.type === 'session_start').length;
      const sViews = srcEvents.filter((e) => e.type === 'product_view').length;
      const sAdds = srcEvents.filter((e) => e.type === 'add_to_basket').length;
      const sCheckouts = srcEvents.filter((e) => e.type === 'checkout_start').length;
      const sOrders = srcEvents.filter((e) => e.type === 'order_complete').length;
      const sRev = srcEvents
        .filter((e) => e.type === 'order_complete')
        .reduce((sum, e) => sum + (e.valuePkr ?? 0), 0);
      return {
        source: src,
        sessions: sSessions,
        views: sViews,
        adds: sAdds,
        checkouts: sCheckouts,
        orders: sOrders,
        revenuePkr: sRev,
      };
    });

    return {
      sessions,
      productViews,
      basketAdds,
      checkoutStarts,
      completedOrders,
      tradeQuoteCount,
      revenuePkr,
      uncompletedBaskets,
      b2c: { sessions: b2cSessions, orders: b2cOrders, revenuePkr: b2cRevenue },
      b2b: { sessions: b2bSessions, orders: b2bOrders, revenuePkr: b2bRevenue },
      bySource,
      // Demo live session has 0 ad spend
      adSpendPkr: 0,
      newCustomers: completedOrders,
    };
  }, [analytics.events]);

  // Simulated 30-Day Dataset Aggregation
  const simulatedSummary = useMemo(() => {
    const totals = PART_E_SIMULATED_CHANNELS.reduce(
      (acc, row) => ({
        sessions: acc.sessions + row.sessions,
        productViews: acc.productViews + row.productViews,
        basketAdds: acc.basketAdds + row.basketAdds,
        checkoutStarts: acc.checkoutStarts + row.checkoutStarts,
        completedOrders: acc.completedOrders + row.completedOrders,
        newCustomers: acc.newCustomers + row.newCustomers,
        revenuePkr: acc.revenuePkr + row.revenuePkr,
        campaignSpendPkr: acc.campaignSpendPkr + row.campaignSpendPkr,
      }),
      {
        sessions: 0,
        productViews: 0,
        basketAdds: 0,
        checkoutStarts: 0,
        completedOrders: 0,
        newCustomers: 0,
        revenuePkr: 0,
        campaignSpendPkr: 0,
      }
    );

    const b2cRows = PART_E_SIMULATED_CHANNELS.filter((r) => r.segment === 'B2C');
    const b2bRows = PART_E_SIMULATED_CHANNELS.filter((r) => r.segment === 'B2B');

    const sumRows = (rows: typeof b2cRows) =>
      rows.reduce(
        (acc, r) => ({
          sessions: acc.sessions + r.sessions,
          orders: acc.orders + r.completedOrders,
          revenuePkr: acc.revenuePkr + r.revenuePkr,
          spendPkr: acc.spendPkr + r.campaignSpendPkr,
        }),
        { sessions: 0, orders: 0, revenuePkr: 0, spendPkr: 0 }
      );

    const paidRows = PART_E_SIMULATED_CHANNELS.filter((r) => r.campaignSpendPkr > 0);
    const paidStats = sumRows(paidRows);

    return {
      ...totals,
      uncompletedBaskets: Math.max(0, totals.basketAdds - totals.completedOrders),
      b2c: sumRows(b2cRows),
      b2b: sumRows(b2bRows),
      paidRevenuePkr: paidStats.revenuePkr,
      paidSpendPkr: paidStats.spendPkr,
    };
  }, []);

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: analyticsMode,
      privacyNote: 'No real customer measurements or PII are collected.',
      liveObserved: {
        sessionSource: analytics.sessionSource,
        summary: liveSummary,
        events: analytics.events,
        demoOrdersCount: orders.length,
        tradeQuotesCount: tradeQuotes.length,
      },
      simulated30DayDataset: {
        metadata: PART_E_SIMULATED_METADATA,
        summary: simulatedSummary,
        channels: PART_E_SIMULATED_CHANNELS,
        pages: PART_E_SIMULATED_PAGES,
      },
    };
    downloadFile(
      `maison-ke-analytics-${analyticsMode}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    showToast('Exported analytics pack as JSON');
  };

  const handleExportCsv = () => {
    const lines: string[] = [];
    if (analyticsMode === 'simulated') {
      lines.push(
        'Dataset,Channel,Segment,Sessions,ProductViews,BasketAdds,CheckoutStarts,CompletedOrders,NewCustomers,RevenuePKR,CampaignSpendPKR'
      );
      PART_E_SIMULATED_CHANNELS.forEach((r) => {
        lines.push(
          `SIMULATED,${r.channel},${r.segment},${r.sessions},${r.productViews},${r.basketAdds},${r.checkoutStarts},${r.completedOrders},${r.newCustomers},${r.revenuePkr},${r.campaignSpendPkr}`
        );
      });
    } else {
      lines.push('Dataset,Source,Sessions,ProductViews,BasketAdds,CheckoutStarts,CompletedOrders,RevenuePKR');
      liveSummary.bySource.forEach((r) => {
        lines.push(
          `LIVE_OBSERVED,${r.source},${r.sessions},${r.views},${r.adds},${r.checkouts},${r.orders},${r.revenuePkr}`
        );
      });
    }
    downloadFile(
      `maison-ke-analytics-${analyticsMode}.csv`,
      lines.join('\n'),
      'text/csv;charset=utf-8;'
    );
    showToast('Exported analytics pack as CSV');
  };

  const filteredManifest = useMemo(() => {
    if (assetFilter === 'jpg') {
      return IMAGE_ASSET_MANIFEST.filter((a) => a.path.endsWith('.jpg'));
    }
    if (assetFilter === 'svg') {
      return IMAGE_ASSET_MANIFEST.filter((a) => a.path.endsWith('.svg'));
    }
    return IMAGE_ASSET_MANIFEST;
  }, [assetFilter]);

  return (
    <div className="bg-[var(--ivory)] min-h-screen">
      {/* Academic Separation Banner */}
      <div className="bg-[var(--burgundy)] text-[var(--ivory)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <GraduationCap className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-medium">
                Academic Project Insights — Separated from Customer Shopping Journey
              </p>
              <p className="text-xs opacity-85">
                Coursework evaluation workspace for {brandInfo.maisonName} ({brandInfo.kraftor.shortName} &amp; {brandInfo.elaf.shortName}).
              </p>
            </div>
          </div>

          {/* Quick Brand Name Switcher */}
          <div className="flex items-center gap-2 bg-black/20 px-3 py-1.5 border border-white/20">
            <Repeat className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <label htmlFor="insights-brand-switcher" className="text-xs font-medium">
              Brand Mode:
            </label>
            <select
              id="insights-brand-switcher"
              value={brandMode}
              onChange={(e) => setBrandMode(e.target.value as BrandMode)}
              className="bg-transparent text-xs font-medium text-[var(--ivory)] focus:outline-none"
            >
              {(Object.keys(BRAND_MODES) as BrandMode[]).map((mode) => (
                <option key={mode} value={mode} className="text-[var(--ink)] bg-[var(--ivory)]">
                  {BRAND_MODES[mode].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Header & Tab Bar */}
      <div className="bg-[var(--parchment)] hairline-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-0">
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)]">
            Project Insights &amp; Analytics Pack
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)] max-w-[70ch]">
            Structured academic documentation covering strategy, 7Ps planning, B2C/B2B journeys, live vs simulated analytics, ethics, and asset governance.
          </p>

          <div
            className="mt-8 flex overflow-x-auto gap-1"
            role="tablist"
            aria-label="Project Insights sections"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap px-4 py-3 text-xs sm:text-sm font-medium border-t border-l border-r transition-colors ${
                    active
                      ? 'bg-[var(--ivory)] text-[var(--ink)] border-[var(--hairline-strong)] -mb-px'
                      : 'bg-transparent text-[var(--ink-muted)] border-transparent hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Panels */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        {/* PART A: STRATEGY */}
        {activeTab === 'part-a' && (
          <div className="space-y-12" role="tabpanel">
            <section className="border border-[var(--hairline)] bg-[#FBF8F3] p-6 sm:p-8">
              <h2 className="font-display text-3xl text-[var(--ink)]">
                {PART_A_CONCEPT.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)] max-w-[74ch]">
                {PART_A_CONCEPT.valueProposition}
              </p>
            </section>

            {/* Personas */}
            <section>
              <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-5">
                Target Personas (B2C &amp; B2B)
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {PART_A_CONCEPT.personas.map((p) => (
                  <article
                    key={p.segment}
                    className="border border-[var(--hairline)] bg-[#FBF8F3] p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3 pb-3 hairline-b">
                      <span className="inline-block bg-[var(--ink)] text-[var(--ivory)] px-2.5 py-0.5 text-xs font-medium">
                        {p.segment} Persona
                      </span>
                      <span className="text-xs tabular-nums text-[var(--ink-subtle)]">
                        {p.budgetRange}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display text-2xl text-[var(--ink)]">{p.name}</h4>
                      <p className="text-sm text-[var(--burgundy)] font-medium">{p.role}</p>
                      <p className="text-xs text-[var(--ink-subtle)] mt-0.5">{p.location}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-3 text-sm">
                      <div>
                        <p className="font-medium text-[var(--ink)]">Goals</p>
                        <ul className="mt-1 space-y-1 text-[var(--ink-muted)]">
                          {p.goals.map((g, i) => (
                            <li key={i}>• {g}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-[var(--ink)]">Pain Points</p>
                        <ul className="mt-1 space-y-1 text-[var(--ink-muted)]">
                          {p.painPoints.map((pt, i) => (
                            <li key={i}>• {pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-[var(--ink)]">Decision Triggers</p>
                        <ul className="mt-1 space-y-1 text-[var(--ink-muted)]">
                          {p.decisionTriggers.map((t, i) => (
                            <li key={i}>• {t}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Competitor Comparison */}
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                  Competitor Comparison Matrix
                </h3>
                <span className="text-xs font-medium text-[var(--burgundy)] tabular-nums">
                  Observed Date: {PART_A_CONCEPT.competitorObservedDate}
                </span>
              </div>
              <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">Brand</th>
                      <th className="p-3.5">Positioning</th>
                      <th className="p-3.5">Indicative Band (PKR)</th>
                      <th className="p-3.5">Custom / MTO</th>
                      <th className="p-3.5">B2B Trade Portal</th>
                      <th className="p-3.5">Like-for-Like Caveat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {PART_A_CONCEPT.competitors.map((c) => (
                      <tr key={c.brand} className="align-top">
                        <td className="p-3.5 font-medium text-[var(--ink)]">{c.brand}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{c.positioning}</td>
                        <td className="p-3.5 tabular-nums text-[var(--ink)]">{c.priceBandPkr}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{c.customAndMto}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{c.b2bTradePortal}</td>
                        <td className="p-3.5 text-xs text-[var(--ink-subtle)]">{c.likeForLikeCaveat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* SWOT & PESTLE */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-4">
                  SWOT Analysis
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PART_A_CONCEPT.swot.map((s) => (
                    <div
                      key={s.quadrant}
                      className="border border-[var(--hairline)] bg-[#FBF8F3] p-5"
                    >
                      <h4 className="font-display text-xl text-[var(--ink)] pb-2 hairline-b">
                        {s.quadrant}
                      </h4>
                      <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[var(--ink-muted)]">
                        {s.points.map((pt, i) => (
                          <li key={i}>• {pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-4">
                  PESTLE Macro Scan
                </h3>
                <div className="divide-y divide-[var(--hairline)] border border-[var(--hairline)] bg-[#FBF8F3]">
                  {PART_A_CONCEPT.pestle.map((item) => (
                    <div key={item.factor} className="p-4">
                      <p className="text-xs font-medium text-[var(--burgundy)]">
                        {item.factor}
                      </p>
                      <p className="text-sm text-[var(--ink-muted)] mt-1">{item.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PART C: 7Ps PLANNING TABLE */}
        {activeTab === 'part-c' && (
          <div role="tabpanel" className="space-y-6">
            <div>
              <h2 className="font-display text-3xl text-[var(--ink)]">
                Extended 7Ps Marketing Mix (B2C &amp; B2B)
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)] max-w-[70ch]">
                Each element separates private wedding/retail execution from boutique wholesale operations, paired with commercial rationale.
              </p>
            </div>
            <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                    <th className="p-4 w-36">7P Element</th>
                    <th className="p-4">B2C Retail &amp; Bridal</th>
                    <th className="p-4">B2B Boutique Trade</th>
                    <th className="p-4">Strategic Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--hairline)]">
                  {PART_C_SEVEN_PS.map((row) => (
                    <tr key={row.element} className="align-top">
                      <td className="p-4 font-display text-lg text-[var(--ink)]">
                        {row.element}
                      </td>
                      <td className="p-4 text-[var(--ink-muted)]">{row.b2cPlan}</td>
                      <td className="p-4 text-[var(--ink-muted)]">{row.b2bPlan}</td>
                      <td className="p-4 text-xs sm:text-sm text-[var(--ink)]">{row.rationale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PART D: CUSTOMER JOURNEY MAPS */}
        {activeTab === 'part-d' && (
          <div role="tabpanel" className="space-y-10">
            <div>
              <h2 className="font-display text-3xl text-[var(--ink)]">
                B2C Customer Journey Map (Wedding &amp; Formal Shopper)
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Addresses fit uncertainty, piece-inclusion clarity, and fixed event deadlines.
              </p>
              <div className="mt-4 overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">Stage</th>
                      <th className="p-3.5">Touchpoints</th>
                      <th className="p-3.5">Customer Goals</th>
                      <th className="p-3.5">Pain Points</th>
                      <th className="p-3.5">Platform Improvements</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {PART_D_B2C_JOURNEY.map((j) => (
                      <tr key={j.stage} className="align-top">
                        <td className="p-3.5 font-medium text-[var(--burgundy)]">{j.stage}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{j.touchpoints}</td>
                        <td className="p-3.5 text-[var(--ink)]">{j.customerGoals}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{j.painPoints}</td>
                        <td className="p-3.5 text-[var(--ink)]">{j.improvements}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl text-[var(--ink)]">
                B2B Boutique Journey Map (Trade &amp; Stockist Buyer)
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Supports multiple decision-makers, sample validation, negotiations, batch delivery, and reorders.
              </p>
              <div className="mt-4 overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">Stage</th>
                      <th className="p-3.5">Touchpoints</th>
                      <th className="p-3.5">Buyer Goals</th>
                      <th className="p-3.5">Pain Points</th>
                      <th className="p-3.5">Platform Improvements</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {PART_D_B2B_JOURNEY.map((j) => (
                      <tr key={j.stage} className="align-top">
                        <td className="p-3.5 font-medium text-[var(--kraftor-walnut)]">{j.stage}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{j.touchpoints}</td>
                        <td className="p-3.5 text-[var(--ink)]">{j.customerGoals}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{j.painPoints}</td>
                        <td className="p-3.5 text-[var(--ink)]">{j.improvements}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PART E: ANALYTICS PACK */}
        {activeTab === 'part-e' && (
          <div role="tabpanel" className="space-y-8">
            {/* Controls Header */}
            <div className="border border-[var(--hairline)] bg-[#FBF8F3] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl text-[var(--ink)]">
                    Analytics &amp; Attribution Pack
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)] mt-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[var(--kraftor-olive)] shrink-0" aria-hidden="true" />
                    <span>
                      Privacy safeguard: <strong>No real customer measurements are collected for analytics.</strong>
                    </span>
                  </p>
                </div>

                {/* Dataset Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAnalyticsMode('live')}
                    className={`px-4 py-2 text-xs font-medium border transition-colors ${
                      analyticsMode === 'live'
                        ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)]'
                        : 'bg-[var(--ivory)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--ink)]'
                    }`}
                  >
                    Live Observed Session Data
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnalyticsMode('simulated')}
                    className={`px-4 py-2 text-xs font-medium border transition-colors ${
                      analyticsMode === 'simulated'
                        ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)]'
                        : 'bg-[var(--ivory)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--ink)]'
                    }`}
                  >
                    Simulated 30-Day Dataset
                  </button>
                </div>
              </div>

              {/* Session Source Switcher & Exports */}
              <div className="pt-4 hairline-t flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-[var(--ink-muted)] mr-1">
                    Test Session Source:
                  </span>
                  {ACADEMIC_CHANNELS.map((ch) => {
                    const active = selectedAcademicChannel === ch;
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => handleChannelSwitch(ch)}
                        className={`px-3 py-1 text-xs border transition-colors ${
                          active
                            ? 'bg-[var(--burgundy)] text-[var(--ivory)] border-[var(--burgundy)]'
                            : 'bg-[var(--ivory)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--ink)]'
                        }`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                  <span className="text-[11px] text-[var(--ink-subtle)] ml-1">
                    (Active store tag: {analytics.sessionSource})
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 border border-[var(--ink)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Export Analytics JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 border border-[var(--ink)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Export Analytics CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetAnalytics();
                      showToast('Observed session analytics reset');
                    }}
                    className="inline-flex items-center gap-1.5 border border-[var(--hairline-strong)] px-3 py-1.5 text-xs font-medium text-[var(--burgundy)] hover:bg-[var(--parchment)] transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Observed Session</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Banner when in Simulated Mode */}
            {analyticsMode === 'simulated' && (
              <div className="border-2 border-[var(--burgundy)] bg-[var(--parchment)] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-block bg-[var(--burgundy)] text-[var(--ivory)] px-2.5 py-0.5 text-xs font-medium">
                    {PART_E_SIMULATED_METADATA.badge}
                  </span>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5">
                    Period: <strong>{PART_E_SIMULATED_METADATA.period}</strong> · {PART_E_SIMULATED_METADATA.note}
                  </p>
                </div>
              </div>
            )}

            {/* Formula KPI Cards */}
            {(() => {
              const isLive = analyticsMode === 'live';
              const sessions = isLive ? liveSummary.sessions : simulatedSummary.sessions;
              const ordersCount = isLive
                ? liveSummary.completedOrders
                : simulatedSummary.completedOrders;
              const revenue = isLive ? liveSummary.revenuePkr : simulatedSummary.revenuePkr;
              const basketsCreated = isLive
                ? liveSummary.basketAdds
                : simulatedSummary.basketAdds;
              const uncompletedBaskets = isLive
                ? liveSummary.uncompletedBaskets
                : simulatedSummary.uncompletedBaskets;
              const spend = isLive
                ? liveSummary.adSpendPkr
                : simulatedSummary.campaignSpendPkr;
              const newCustomers = isLive
                ? liveSummary.newCustomers
                : simulatedSummary.newCustomers;
              const paidRev = isLive ? 0 : simulatedSummary.paidRevenuePkr;
              const paidSpend = isLive ? 0 : simulatedSummary.paidSpendPkr;

              const kpis = [
                {
                  label: 'Conversion Rate',
                  value: computeRate(ordersCount, sessions),
                  formula: 'orders / sessions',
                  denominator: `${ordersCount} / ${sessions}`,
                },
                {
                  label: 'Average Order Value (AOV)',
                  value: computeCurrencyRatio(revenue, ordersCount),
                  formula: 'revenue / orders',
                  denominator: `${formatPkr(revenue)} / ${ordersCount}`,
                },
                {
                  label: 'Cart Abandonment',
                  value: computeRate(uncompletedBaskets, basketsCreated),
                  formula: 'uncompleted baskets / baskets created',
                  denominator: `${uncompletedBaskets} / ${basketsCreated}`,
                },
                {
                  label: 'Customer Acquisition Cost (CAC)',
                  value:
                    spend <= 0 || newCustomers <= 0
                      ? 'Not applicable'
                      : computeCurrencyRatio(spend, newCustomers),
                  formula: 'acquisition spend / new customers',
                  denominator: `${formatPkr(spend)} / ${newCustomers}`,
                },
                {
                  label: 'Return on Ad Spend (ROAS)',
                  value: computeRoas(paidRev, paidSpend),
                  formula: 'attributed ad revenue / ad spend',
                  denominator: `${formatPkr(paidRev)} / ${formatPkr(paidSpend)}`,
                },
              ];

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="border border-[var(--hairline)] bg-[#FBF8F3] p-4 flex flex-col justify-between"
                    >
                      <p className="text-xs font-medium text-[var(--ink-muted)]">
                        {kpi.label}
                      </p>
                      <p className="font-display text-2xl sm:text-3xl text-[var(--ink)] tabular-nums my-2">
                        {kpi.value}
                      </p>
                      <div className="pt-2 hairline-t text-[11px] text-[var(--ink-subtle)] space-y-0.5 tabular-nums">
                        <p>Formula: {kpi.formula}</p>
                        <p>Values: {kpi.denominator}</p>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* B2C vs B2B Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(['B2C', 'B2B'] as const).map((seg) => {
                const data =
                  analyticsMode === 'live'
                    ? seg === 'B2C'
                      ? liveSummary.b2c
                      : liveSummary.b2b
                    : seg === 'B2C'
                      ? simulatedSummary.b2c
                      : simulatedSummary.b2b;
                return (
                  <div
                    key={seg}
                    className="border border-[var(--hairline)] bg-[#FBF8F3] p-5"
                  >
                    <h3 className="font-display text-2xl text-[var(--ink)] pb-2 hairline-b">
                      {seg} Segment Summary
                    </h3>
                    <div className="mt-4 grid grid-cols-3 gap-4 text-sm tabular-nums">
                      <div>
                        <p className="text-xs text-[var(--ink-subtle)]">Sessions</p>
                        <p className="text-lg font-medium text-[var(--ink)]">{data.sessions}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--ink-subtle)]">
                          {seg === 'B2B' ? 'Orders / Quotes' : 'Orders'}
                        </p>
                        <p className="text-lg font-medium text-[var(--ink)]">{data.orders}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--ink-subtle)]">Revenue / Value</p>
                        <p className="text-lg font-medium text-[var(--ink)]">
                          {formatPkr(data.revenuePkr)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Channel Breakdown Table */}
            {analyticsMode === 'live' ? (
              <div className="space-y-3">
                <h3 className="font-display text-2xl text-[var(--ink)]">
                  Live Observed Funnel by Traffic Source
                </h3>
                <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                  <table className="w-full text-left border-collapse text-sm tabular-nums">
                    <thead>
                      <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                        <th className="p-3.5">Traffic Source</th>
                        <th className="p-3.5">Sessions</th>
                        <th className="p-3.5">Product Views</th>
                        <th className="p-3.5">Basket Adds</th>
                        <th className="p-3.5">Checkout Starts</th>
                        <th className="p-3.5">Completed Orders</th>
                        <th className="p-3.5">Conv. Rate</th>
                        <th className="p-3.5">Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--hairline)]">
                      {liveSummary.bySource.map((row) => (
                        <tr key={row.source}>
                          <td className="p-3.5 font-medium text-[var(--ink)]">{row.source}</td>
                          <td className="p-3.5">{row.sessions}</td>
                          <td className="p-3.5">{row.views}</td>
                          <td className="p-3.5">{row.adds}</td>
                          <td className="p-3.5">{row.checkouts}</td>
                          <td className="p-3.5">{row.orders}</td>
                          <td className="p-3.5">{computeRate(row.orders, row.sessions)}</td>
                          <td className="p-3.5">{formatPkr(row.revenuePkr)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-[var(--ink-subtle)]">
                  Live events recorded in browser: {analytics.events.length} · Demo orders placed: {orders.length} · Trade quotes submitted: {tradeQuotes.length}.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-2xl text-[var(--ink)] mb-3">
                    Simulated 30-Day Channel Performance
                  </h3>
                  <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                    <table className="w-full text-left border-collapse text-sm tabular-nums">
                      <thead>
                        <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                          <th className="p-3">Channel</th>
                          <th className="p-3">Seg</th>
                          <th className="p-3">Sessions</th>
                          <th className="p-3">Views</th>
                          <th className="p-3">Basket</th>
                          <th className="p-3">Checkout</th>
                          <th className="p-3">Orders</th>
                          <th className="p-3">Conv.</th>
                          <th className="p-3">Revenue</th>
                          <th className="p-3">Spend</th>
                          <th className="p-3">ROAS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--hairline)]">
                        {PART_E_SIMULATED_CHANNELS.map((r, idx) => (
                          <tr key={`${r.channel}-${r.segment}-${idx}`}>
                            <td className="p-3 font-medium text-[var(--ink)]">{r.channel}</td>
                            <td className="p-3">{r.segment}</td>
                            <td className="p-3">{r.sessions}</td>
                            <td className="p-3">{r.productViews}</td>
                            <td className="p-3">{r.basketAdds}</td>
                            <td className="p-3">{r.checkoutStarts}</td>
                            <td className="p-3">{r.completedOrders}</td>
                            <td className="p-3">{computeRate(r.completedOrders, r.sessions)}</td>
                            <td className="p-3">{formatPkr(r.revenuePkr)}</td>
                            <td className="p-3">{formatPkr(r.campaignSpendPkr)}</td>
                            <td className="p-3">{computeRoas(r.revenuePkr, r.campaignSpendPkr)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-[var(--ink)] mb-3">
                    Simulated Page Engagement &amp; Bounce Rate
                  </h3>
                  <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                    <table className="w-full text-left border-collapse text-sm tabular-nums">
                      <thead>
                        <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                          <th className="p-3.5">Page</th>
                          <th className="p-3.5">Route</th>
                          <th className="p-3.5">Sessions</th>
                          <th className="p-3.5">Bounce Rate</th>
                          <th className="p-3.5">Avg. Time on Page</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--hairline)]">
                        {PART_E_SIMULATED_PAGES.map((pg) => (
                          <tr key={pg.route}>
                            <td className="p-3.5 font-medium text-[var(--ink)]">{pg.page}</td>
                            <td className="p-3.5 text-[var(--ink-subtle)]">{pg.route}</td>
                            <td className="p-3.5">{pg.sessions}</td>
                            <td className="p-3.5">{pg.bounceRatePercent.toFixed(1)}%</td>
                            <td className="p-3.5">{pg.avgTimeSeconds}s</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PART F: EVALUATION & ROADMAP */}
        {activeTab === 'part-f' && (
          <div role="tabpanel" className="space-y-12">
            {/* Evaluation Log Template */}
            <section>
              <h2 className="font-display text-3xl text-[var(--ink)]">
                Evaluation Log Template (For Team Completion)
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)] max-w-[72ch]">
                Structured for genuine post-testing reflection—no outcomes are fabricated in advance.
              </p>
              <div className="mt-4 overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">Test Area</th>
                      <th className="p-3.5">What Worked</th>
                      <th className="p-3.5">What Failed / Friction</th>
                      <th className="p-3.5">Root Cause &amp; Fix</th>
                      <th className="p-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {PART_F_EVALUATION_TEMPLATE.map((row) => (
                      <tr key={row.area} className="align-top">
                        <td className="p-3.5 font-medium text-[var(--ink)]">{row.area}</td>
                        <td className="p-3.5 text-xs text-[var(--ink-subtle)]">{row.whatWorkedPrompt}</td>
                        <td className="p-3.5 text-xs text-[var(--ink-subtle)]">{row.whatFailedPrompt}</td>
                        <td className="p-3.5 text-xs text-[var(--ink-subtle)]">{row.rootCausePrompt}</td>
                        <td className="p-3.5">
                          <span className="inline-block border border-[var(--hairline-strong)] px-2 py-0.5 text-xs text-[var(--burgundy)]">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Ethics & Governance Review */}
            <section>
              <h2 className="font-display text-3xl text-[var(--ink)] mb-4">
                Ethics, Privacy &amp; Governance Review
              </h2>
              <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">Pillar</th>
                      <th className="p-3.5">Identified Risk</th>
                      <th className="p-3.5">Mitigation in Demo</th>
                      <th className="p-3.5">Required Pre-Launch Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {PART_F_ETHICS_REVIEW.map((item) => (
                      <tr key={item.pillar} className="align-top">
                        <td className="p-3.5 font-medium text-[var(--ink)]">{item.pillar}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{item.risk}</td>
                        <td className="p-3.5 text-[var(--ink)]">{item.mitigationInDemo}</td>
                        <td className="p-3.5 text-xs text-[var(--burgundy)]">{item.preLaunchAction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 6-12 Month Growth Plan */}
            <section>
              <h2 className="font-display text-3xl text-[var(--ink)] mb-4">
                6–12 Month Growth &amp; Launch Roadmap
              </h2>
              <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">Horizon</th>
                      <th className="p-3.5">Milestone</th>
                      <th className="p-3.5">Owner</th>
                      <th className="p-3.5">Costs to Estimate</th>
                      <th className="p-3.5">Measurable Target</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {PART_F_GROWTH_PLAN.map((g) => (
                      <tr key={g.horizon} className="align-top">
                        <td className="p-3.5 font-medium tabular-nums text-[var(--burgundy)]">
                          {g.horizon}
                        </td>
                        <td className="p-3.5 font-medium text-[var(--ink)]">{g.milestone}</td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{g.owner}</td>
                        <td className="p-3.5 text-xs text-[var(--ink-muted)]">{g.costEstimateNote}</td>
                        <td className="p-3.5 text-[var(--ink)]">{g.measurableTarget}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* ASSET MANIFEST & DELIVERABLES */}
        {activeTab === 'assets' && (
          <div role="tabpanel" className="space-y-12">
            <section>
              <h2 className="font-display text-3xl text-[var(--ink)] mb-4">
                Academic Deliverables Checklist
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {DELIVERABLES_CHECKLIST.map((d) => (
                  <div
                    key={d.deliverable}
                    className="border border-[var(--hairline)] bg-[#FBF8F3] p-5"
                  >
                    <h3 className="font-display text-2xl text-[var(--ink)]">{d.deliverable}</h3>
                    <p className="mt-2 text-sm text-[var(--ink)]">{d.specification}</p>
                    <p className="mt-2 text-xs text-[var(--ink-muted)]">{d.notes}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display text-3xl text-[var(--ink)]">
                    Image Asset Manifest (26 Verified Assets)
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">
                    14 Nano Banana generated <code className="text-xs">.jpg</code> photographs + 12 labelled editorial <code className="text-xs">.svg</code> atelier plates ready for studio replacement.
                  </p>
                </div>
                <div className="flex gap-2">
                  {(
                    [
                      { id: 'all', label: 'All (26)' },
                      { id: 'jpg', label: 'Nano Banana .jpg (14)' },
                      { id: 'svg', label: 'Atelier Plates .svg (12)' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setAssetFilter(f.id)}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                        assetFilter === f.id
                          ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)]'
                          : 'bg-[#FBF8F3] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--ink)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto border border-[var(--hairline)] bg-[#FBF8F3]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--parchment)] hairline-b text-xs font-medium text-[var(--ink)]">
                      <th className="p-3.5">#</th>
                      <th className="p-3.5">Public Path</th>
                      <th className="p-3.5">Asset Type</th>
                      <th className="p-3.5">Usage</th>
                      <th className="p-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hairline)]">
                    {filteredManifest.map((asset, index) => (
                      <tr key={asset.path}>
                        <td className="p-3.5 tabular-nums text-[var(--ink-subtle)]">
                          {index + 1}
                        </td>
                        <td className="p-3.5 font-mono text-xs text-[var(--ink)]">
                          {asset.path}
                        </td>
                        <td className="p-3.5 text-xs">
                          <span
                            className={`inline-block px-2 py-0.5 border ${
                              asset.path.endsWith('.jpg')
                                ? 'border-[var(--gold)] text-[var(--ink)] bg-[var(--parchment)]'
                                : 'border-[var(--hairline-strong)] text-[var(--ink-muted)]'
                            }`}
                          >
                            {asset.assetType}
                          </span>
                        </td>
                        <td className="p-3.5 text-[var(--ink-muted)]">{asset.usage}</td>
                        <td className="p-3.5 text-xs text-[var(--kraftor-olive)] font-medium">
                          {asset.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
