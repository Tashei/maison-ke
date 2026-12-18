import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  MEASURING_GUIDE_STEPS,
  MENS_SIZE_CHART,
  MeasurementUnit,
  WOMENS_SIZE_CHART,
  toCm,
} from '../data/sizeCharts';

export const SizeChartModal: React.FC = () => {
  const { sizeChartOpen, sizeChartInitialTab, closeSizeChart } = useStore();
  const [tab, setTab] = useState<'men' | 'women'>(sizeChartInitialTab);
  const [unit, setUnit] = useState<MeasurementUnit>('in');

  useEffect(() => {
    setTab(sizeChartInitialTab);
  }, [sizeChartInitialTab, sizeChartOpen]);

  useEffect(() => {
    if (!sizeChartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSizeChart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sizeChartOpen, closeSizeChart]);

  if (!sizeChartOpen) return null;

  const formatVal = (inches: number) =>
    unit === 'in' ? `${inches}` : `${toCm(inches)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--ink)]/55 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Maison K&E Size Chart and Measuring Guide"
      onClick={closeSizeChart}
    >
      <div
        className="bg-[var(--ivory)] w-full max-w-4xl max-h-[90vh] overflow-y-auto hairline-all p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 hairline-b">
          <div>
            <h2 className="font-display text-3xl text-[var(--ink)] m-0">
              Size Chart &amp; Measuring Guide
            </h2>
            <p className="text-sm text-[var(--ink-muted)] m-0 mt-1">
              Standard body measurements across KRAFTOR Menswear and ELAF Bridal &amp; Womenswear.
            </p>
          </div>
          <button
            type="button"
            onClick={closeSizeChart}
            aria-label="Close size chart"
            className="p-1.5 text-[var(--ink)] hover:text-[var(--burgundy)]"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        {/* Controls: Division Tabs & Unit Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex border border-[var(--hairline-strong)]">
            <button
              type="button"
              onClick={() => setTab('men')}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                tab === 'men'
                  ? 'bg-[var(--ink)] text-[var(--ivory)]'
                  : 'bg-transparent text-[var(--ink)] hover:bg-[var(--parchment)]'
              }`}
            >
              Men&apos;s Body Chart (KRAFTOR)
            </button>
            <button
              type="button"
              onClick={() => setTab('women')}
              className={`px-4 py-2 text-xs font-medium transition-colors ${
                tab === 'women'
                  ? 'bg-[var(--ink)] text-[var(--ivory)]'
                  : 'bg-transparent text-[var(--ink)] hover:bg-[var(--parchment)]'
              }`}
            >
              Women&apos;s Body Chart (ELAF)
            </button>
          </div>

          <div className="inline-flex items-center border border-[var(--hairline-strong)]">
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1.5 text-xs tabular-nums ${
                unit === 'in'
                  ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                  : 'text-[var(--ink)] hover:bg-[var(--parchment)]'
              }`}
            >
              Inches (in)
            </button>
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1.5 text-xs tabular-nums ${
                unit === 'cm'
                  ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                  : 'text-[var(--ink)] hover:bg-[var(--parchment)]'
              }`}
            >
              Centimetres (cm)
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-[var(--hairline)]">
          {tab === 'men' ? (
            <table className="w-full text-left border-collapse text-sm tabular-nums">
              <thead>
                <tr className="bg-[var(--parchment)] hairline-b text-xs text-[var(--ink)]">
                  <th className="py-3 px-4 font-medium">Size</th>
                  <th className="py-3 px-4 font-medium">Chest ({unit})</th>
                  <th className="py-3 px-4 font-medium">Waist ({unit})</th>
                  <th className="py-3 px-4 font-medium">Shoulder ({unit})</th>
                  <th className="py-3 px-4 font-medium">Sleeve ({unit})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {MENS_SIZE_CHART.map((row) => (
                  <tr key={row.size} className="hover:bg-[var(--parchment)]/40">
                    <td className="py-3 px-4 font-medium">{row.size}</td>
                    <td className="py-3 px-4">{formatVal(row.chestIn)}</td>
                    <td className="py-3 px-4">{formatVal(row.waistIn)}</td>
                    <td className="py-3 px-4">{formatVal(row.shoulderIn)}</td>
                    <td className="py-3 px-4">{formatVal(row.sleeveIn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse text-sm tabular-nums">
              <thead>
                <tr className="bg-[var(--parchment)] hairline-b text-xs text-[var(--ink)]">
                  <th className="py-3 px-4 font-medium">Size</th>
                  <th className="py-3 px-4 font-medium">Bust ({unit})</th>
                  <th className="py-3 px-4 font-medium">Waist ({unit})</th>
                  <th className="py-3 px-4 font-medium">Hip ({unit})</th>
                  <th className="py-3 px-4 font-medium">Shoulder ({unit})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {WOMENS_SIZE_CHART.map((row) => (
                  <tr key={row.size} className="hover:bg-[var(--parchment)]/40">
                    <td className="py-3 px-4 font-medium">{row.size}</td>
                    <td className="py-3 px-4">{formatVal(row.bustIn)}</td>
                    <td className="py-3 px-4">{formatVal(row.waistIn)}</td>
                    <td className="py-3 px-4">{formatVal(row.hipIn)}</td>
                    <td className="py-3 px-4">{formatVal(row.shoulderIn)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Illustrated Measuring Guide */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 items-center bg-[var(--parchment)]/50 p-5 hairline-all">
          <div className="md:col-span-4 flex justify-center">
            <svg
              viewBox="0 0 220 290"
              className="w-44 h-auto text-[var(--ink)]"
              role="img"
              aria-label="Tailoring body measurement diagram"
            >
              {/* Minimal architectural garment silhouette */}
              <path
                d="M72 42 C72 28, 148 28, 148 42 L174 68 L162 126 L146 120 L146 250 L74 250 L74 120 L58 126 L46 68 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              {/* Shoulder line */}
              <line x1="60" y1="62" x2="160" y2="62" stroke="#642B39" strokeWidth="1.4" strokeDasharray="3 2" />
              <text x="110" y="56" textAnchor="middle" fontSize="9" fill="#642B39">1. Shoulder</text>

              {/* Chest / Bust */}
              <line x1="74" y1="96" x2="146" y2="96" stroke="#AA8552" strokeWidth="1.6" />
              <text x="110" y="91" textAnchor="middle" fontSize="9" fill="#24221F">2. Chest / Bust</text>

              {/* Natural Waist */}
              <line x1="76" y1="134" x2="144" y2="134" stroke="#642B39" strokeWidth="1.6" />
              <text x="110" y="129" textAnchor="middle" fontSize="9" fill="#642B39">3. Waist</text>

              {/* Fullest Hip */}
              <line x1="74" y1="176" x2="146" y2="176" stroke="#AA8552" strokeWidth="1.6" />
              <text x="110" y="171" textAnchor="middle" fontSize="9" fill="#24221F">4. Hip</text>

              {/* Sleeve */}
              <line x1="166" y1="68" x2="156" y2="124" stroke="#24221F" strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="184" y="102" textAnchor="middle" fontSize="8" fill="#24221F">Sleeve</text>

              {/* Garment Length */}
              <line x1="42" y1="44" x2="42" y2="250" stroke="#24221F" strokeWidth="1.1" strokeDasharray="3 3" />
              <text x="36" y="150" textAnchor="middle" fontSize="8" fill="#24221F" transform="rotate(-90 36 150)">
                Length / Inseam
              </text>
            </svg>
          </div>

          <div className="md:col-span-8 space-y-3">
            <h3 className="font-display text-xl text-[var(--ink)] m-0">
              How to Measure Accurately
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-muted)]">
              {MEASURING_GUIDE_STEPS.map((step) => (
                <li key={step.title}>
                  <span className="font-medium text-[var(--ink)]">{step.title}:</span>{' '}
                  {step.instruction}
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--ink-muted)] pt-1 m-0">
              Need an exact bespoke fit? Use Custom Studio for conditional measurements in inches or centimetres.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
