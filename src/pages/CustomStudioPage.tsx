import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Check, Ruler, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  MEASUREMENT_RANGES,
  MeasurementUnit,
  toCm,
  toInches,
} from '../data/sizeCharts';
import { useStore } from '../context/StoreContext';
import { formatPkr } from '../config/brand';
import { CustomSpec, Product, SizeCode } from '../types';

type StdSize = Exclude<SizeCode, 'Custom'>;
type FitOption = 'Structured' | 'Regular' | 'Relaxed';
type ConsultationPreference =
  | 'Virtual Fitting'
  | 'Studio Appointment'
  | 'Measurement Review Only';

interface FabricChoice {
  label: string;
  description: string;
  surchargePkr: number;
}

interface EmbroideryChoice {
  label: string;
  description: string;
  surchargePkr: number;
  isQuoteRequired?: boolean;
}

const FABRIC_OPTIONS: FabricChoice[] = [
  {
    label: 'Standard Included',
    description: 'Signature atelier fabric specified for the selected design.',
    surchargePkr: 0,
  },
  {
    label: 'Premium Heritage Silk / Velvet',
    description: 'Upgraded handloom katan silk or micro-silk velvet weave.',
    surchargePkr: 3000,
  },
];

const EMBROIDERY_OPTIONS: EmbroideryChoice[] = [
  {
    label: 'Standard Included',
    description: 'Original design motif density and finishing.',
    surchargePkr: 0,
  },
  {
    label: 'Extended Handwork',
    description: 'Additional border, sleeve, and neckline zardozi / resham detailing.',
    surchargePkr: 8000,
  },
  {
    label: 'Bespoke Couture',
    description: 'Custom motif placement and heirloom karigar density — requires atelier quote.',
    surchargePkr: 0,
    isQuoteRequired: true,
  },
];

const FIT_OPTIONS: FitOption[] = ['Structured', 'Regular', 'Relaxed'];
const CONSULTATION_OPTIONS: ConsultationPreference[] = [
  'Virtual Fitting',
  'Studio Appointment',
  'Measurement Review Only',
];
const STD_SIZES: StdSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const STEPS = [
  { num: 1, title: 'Design' },
  { num: 2, title: 'Craft & Fit' },
  { num: 3, title: 'Measurements' },
  { num: 4, title: 'Schedule' },
  { num: 5, title: 'Review' },
  { num: 6, title: 'Confirm' },
] as const;

function productIncludesTrousers(product: Product): boolean {
  if (product.division !== 'Men') return false;
  const text = `${product.category} ${product.inclusions.join(' ')}`.toLowerCase();
  return (
    text.includes('trouser') ||
    text.includes('shalwar') ||
    text.includes('churidar') ||
    text.includes('suit')
  );
}

interface MeasurementFieldConfig {
  fieldKey: string;
  rangeKey: keyof typeof MEASUREMENT_RANGES;
  label: string;
  demoIn: number;
}

function getMeasurementFields(
  division: 'Men' | 'Women',
  includeInseam: boolean
): MeasurementFieldConfig[] {
  if (division === 'Men') {
    const fields: MeasurementFieldConfig[] = [
      { fieldKey: 'chest', rangeKey: 'chest', label: 'Chest', demoIn: 40 },
      { fieldKey: 'waist', rangeKey: 'waist', label: 'Waist', demoIn: 33 },
      { fieldKey: 'hip', rangeKey: 'hip', label: 'Hip', demoIn: 40 },
      { fieldKey: 'shoulder', rangeKey: 'shoulder', label: 'Shoulder', demoIn: 17.5 },
      { fieldKey: 'sleeve', rangeKey: 'sleeve', label: 'Sleeve Length', demoIn: 24.5 },
      {
        fieldKey: 'garmentLength',
        rangeKey: 'garmentLength',
        label: 'Garment Length',
        demoIn: 42,
      },
    ];
    if (includeInseam) {
      fields.push({
        fieldKey: 'inseam',
        rangeKey: 'inseam',
        label: 'Trouser Inseam',
        demoIn: 31,
      });
    }
    return fields;
  }

  return [
    { fieldKey: 'bust', rangeKey: 'chest', label: 'Bust', demoIn: 36 },
    { fieldKey: 'waist', rangeKey: 'waist', label: 'Waist', demoIn: 29 },
    { fieldKey: 'hip', rangeKey: 'hip', label: 'Hip', demoIn: 39 },
    { fieldKey: 'shoulder', rangeKey: 'shoulder', label: 'Shoulder', demoIn: 14.5 },
    { fieldKey: 'sleeve', rangeKey: 'sleeve', label: 'Sleeve Length', demoIn: 23 },
    {
      fieldKey: 'garmentLength',
      rangeKey: 'garmentLength',
      label: 'Garment / Skirt Length',
      demoIn: 44,
    },
  ];
}

function daysUntilDate(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export const CustomStudioPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { brandInfo, addToBasket, openSizeChart, showToast } = useStore();

  const initialSku = searchParams.get('sku');
  const initialProduct = useMemo(() => {
    if (initialSku) {
      const found = PRODUCTS.find(
        (p) => p.sku.toLowerCase() === initialSku.toLowerCase()
      );
      if (found) return found;
    }
    return PRODUCTS[0];
  }, [initialSku]);

  const [step, setStep] = useState<number>(1);
  const [division, setDivision] = useState<'Men' | 'Women'>(initialProduct.division);
  const [selectedSku, setSelectedSku] = useState<string>(initialProduct.sku);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.sku === selectedSku) ?? PRODUCTS[0],
    [selectedSku]
  );

  // Step 2 state
  const [fabricOption, setFabricOption] = useState<string>(FABRIC_OPTIONS[0].label);
  const [colourChoice, setColourChoice] = useState<string>(
    initialProduct.colors[0]?.name ?? 'Atelier Ivory'
  );
  const [embroideryTier, setEmbroideryTier] = useState<string>(
    EMBROIDERY_OPTIONS[0].label
  );
  const [fitPreference, setFitPreference] = useState<FitOption>('Structured');

  // Step 3 state
  const [sizeMode, setSizeMode] = useState<'custom' | 'standard'>('custom');
  const [standardSize, setStandardSize] = useState<StdSize>('M');
  const [unit, setUnit] = useState<MeasurementUnit>('in');
  const [includesTrousers, setIncludesTrousers] = useState<boolean>(() =>
    productIncludesTrousers(initialProduct)
  );
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [measurementErrors, setMeasurementErrors] = useState<Record<string, string>>({});

  // Step 4 state
  const [eventDate, setEventDate] = useState<string>('');
  const [consultationPref, setConsultationPref] = useState<ConsultationPreference>(
    'Virtual Fitting'
  );
  const [rushNoticeAccepted, setRushNoticeAccepted] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [step4Error, setStep4Error] = useState<string>('');

  // Step 6 state
  const [quoteRef, setQuoteRef] = useState<string | null>(null);
  const [addedToBasketDone, setAddedToBasketDone] = useState<boolean>(false);

  // Sync product-specific defaults when user changes SKU
  useEffect(() => {
    setColourChoice(selectedProduct.colors[0]?.name ?? 'Atelier Ivory');
    setIncludesTrousers(productIncludesTrousers(selectedProduct));
    setAddedToBasketDone(false);
    setQuoteRef(null);
  }, [selectedProduct]);

  const divisionProducts = useMemo(
    () => PRODUCTS.filter((p) => p.division === division),
    [division]
  );

  const handleDivisionChange = (nextDiv: 'Men' | 'Women') => {
    setDivision(nextDiv);
    const firstInDiv = PRODUCTS.find((p) => p.division === nextDiv);
    if (firstInDiv) {
      setSelectedSku(firstInDiv.sku);
    }
    setMeasurementErrors({});
  };

  const fabricChoiceObj =
    FABRIC_OPTIONS.find((f) => f.label === fabricOption) ?? FABRIC_OPTIONS[0];
  const embroideryChoiceObj =
    EMBROIDERY_OPTIONS.find((e) => e.label === embroideryTier) ?? EMBROIDERY_OPTIONS[0];

  const isQuoteRequired =
    Boolean(selectedProduct.priceOnQuote) || Boolean(embroideryChoiceObj.isQuoteRequired);

  const estimatedTotalPkr =
    selectedProduct.pricePkr +
    fabricChoiceObj.surchargePkr +
    embroideryChoiceObj.surchargePkr;

  const measurementFields = useMemo(
    () => getMeasurementFields(division, includesTrousers),
    [division, includesTrousers]
  );

  const handleUnitToggle = (nextUnit: MeasurementUnit) => {
    if (nextUnit === unit) return;
    const converted: Record<string, string> = {};
    for (const [key, raw] of Object.entries(measurements)) {
      const num = parseFloat(raw);
      if (!Number.isNaN(num)) {
        converted[key] = String(nextUnit === 'cm' ? toCm(num) : toInches(num));
      } else {
        converted[key] = raw;
      }
    }
    setMeasurements(converted);
    setUnit(nextUnit);
    setMeasurementErrors({});
  };

  const handleFillDemoValues = () => {
    const next: Record<string, string> = {};
    for (const f of measurementFields) {
      next[f.fieldKey] = String(unit === 'cm' ? toCm(f.demoIn) : f.demoIn);
    }
    setMeasurements(next);
    setMeasurementErrors({});
    showToast('Fictional demo measurements filled');
  };

  const validateMeasurements = (): boolean => {
    if (sizeMode === 'standard') return true;
    const errs: Record<string, string> = {};
    for (const f of measurementFields) {
      const range = MEASUREMENT_RANGES[f.rangeKey];
      const minVal = unit === 'cm' ? toCm(range.minIn) : range.minIn;
      const maxVal = unit === 'cm' ? toCm(range.maxIn) : range.maxIn;
      const raw = (measurements[f.fieldKey] ?? '').trim();
      if (!raw) {
        errs[f.fieldKey] = `Enter ${f.label.toLowerCase()} (${minVal}–${maxVal} ${unit}).`;
        continue;
      }
      const num = Number(raw);
      if (Number.isNaN(num) || num < minVal || num > maxVal) {
        errs[f.fieldKey] = `Must be between ${minVal} and ${maxVal} ${unit}.`;
      }
    }
    setMeasurementErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const daysToEvent = useMemo(() => daysUntilDate(eventDate), [eventDate]);
  const isRushEvent = daysToEvent !== null && daysToEvent < 28;

  const handleNext = () => {
    if (step === 3 && !validateMeasurements()) {
      return;
    }
    if (step === 4) {
      if (eventDate && daysToEvent !== null && daysToEvent < 0) {
        setStep4Error('Event date cannot be in the past.');
        return;
      }
      if (isRushEvent && !rushNoticeAccepted) {
        setStep4Error(
          'Please acknowledge the rush production notice for events under 4 weeks away.'
        );
        return;
      }
      setStep4Error('');
    }
    setStep((s) => Math.min(6, s + 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const buildNumericMeasurements = (): Record<string, number> => {
    if (sizeMode === 'standard') return {};
    const out: Record<string, number> = {};
    for (const f of measurementFields) {
      const val = parseFloat(measurements[f.fieldKey] ?? '');
      if (!Number.isNaN(val)) {
        out[f.fieldKey] = val;
      }
    }
    return out;
  };

  const handleAddCustomToBasket = () => {
    const spec: CustomSpec = {
      garmentType: `${selectedProduct.category} (${fitPreference} Fit)`,
      fabricOption: fabricChoiceObj.label,
      fabricSurchargePkr: fabricChoiceObj.surchargePkr,
      embroideryTier: embroideryChoiceObj.label,
      embroiderySurchargePkr: embroideryChoiceObj.surchargePkr,
      colourChoice,
      unit,
      measurements: buildNumericMeasurements(),
      eventDate: eventDate || undefined,
      rushNoticeAccepted: isRushEvent ? rushNoticeAccepted : undefined,
      notes: [
        `Fit: ${fitPreference}`,
        `Consultation: ${consultationPref}`,
        notes.trim() ? notes.trim() : '',
      ]
        .filter(Boolean)
        .join(' · '),
    };

    addToBasket(
      {
        sku: selectedProduct.sku,
        name: selectedProduct.name,
        brand: selectedProduct.brand,
        image: selectedProduct.image,
        size: sizeMode === 'custom' ? 'Custom' : standardSize,
        color: colourChoice,
        quantity: 1,
        unitPricePkr: estimatedTotalPkr,
        priceOnQuote: false,
        isCustom: true,
        customSpec: spec,
      },
      true
    );
    setAddedToBasketDone(true);
  };

  const handleSubmitQuote = () => {
    const code = Math.floor(1000 + Math.random() * 9000);
    setQuoteRef(`MKE-QT-${code}`);
    showToast(`Couture quotation request MKE-QT-${code} recorded`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <header className="pb-8 hairline-b">
        <p className="text-xs text-[var(--burgundy)] tracking-wide m-0">
          Made-to-Order &amp; Bridal Atelier
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)] mt-2 mb-3">
          Custom Studio
        </h1>
        <p className="text-sm text-[var(--ink-muted)] m-0 max-w-2xl">
          Commission a tailored {brandInfo.kraftor.shortName} or {brandInfo.elaf.shortName}{' '}
          piece with custom fabric, handwork density, and personal measurements. Production
          typically takes 4–8 weeks.
        </p>
      </header>

      {/* 6-Step Progress Bar */}
      <nav aria-label="Custom Studio steps" className="py-6 hairline-b">
        <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STEPS.map((item) => {
            const isActive = step === item.num;
            const isComplete = step > item.num;
            return (
              <li key={item.num}>
                <button
                  type="button"
                  onClick={() => {
                    if (item.num < step) setStep(item.num);
                  }}
                  disabled={item.num > step}
                  aria-current={isActive ? 'step' : undefined}
                  className={`w-full text-left px-3 py-2.5 border transition-colors ${
                    isActive
                      ? 'border-[var(--burgundy)] bg-[var(--parchment)] text-[var(--ink)]'
                      : isComplete
                      ? 'border-[var(--hairline-strong)] bg-[var(--ivory)] text-[var(--ink)] hover:bg-[var(--parchment)]'
                      : 'border-[var(--hairline)] bg-[var(--ivory)] text-[var(--ink-subtle)] cursor-not-allowed'
                  }`}
                >
                  <span className="block text-[11px] tabular-nums text-[var(--ink-muted)]">
                    Step {item.num} of 6
                  </span>
                  <span className="block text-xs font-medium mt-0.5">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Content + Summary Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        {/* Left Main Step Panel */}
        <div className="lg:col-span-8 space-y-6">
          {/* STEP 1: Division & Design Reference */}
          {step === 1 && (
            <section aria-labelledby="step1-heading" className="space-y-6">
              <div>
                <h2 id="step1-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                  1. Select Division &amp; Design Reference
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1 mb-0">
                  Choose Menswear or Womenswear, then pick a silhouette from the Maison
                  archive.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-md">
                {(['Men', 'Women'] as const).map((div) => {
                  const selected = division === div;
                  return (
                    <button
                      key={div}
                      type="button"
                      onClick={() => handleDivisionChange(div)}
                      className={`px-4 py-3 text-left border transition-colors ${
                        selected
                          ? 'border-[var(--burgundy)] bg-[var(--parchment)]'
                          : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                      }`}
                    >
                      <span className="block text-xs text-[var(--ink-muted)]">
                        {div === 'Men'
                          ? brandInfo.kraftor.shortName
                          : brandInfo.elaf.shortName}
                      </span>
                      <span className="block text-sm font-medium text-[var(--ink)] mt-0.5">
                        {div === 'Men' ? 'Menswear' : 'Womenswear & Bridal'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {divisionProducts.map((product) => {
                  const active = product.sku === selectedSku;
                  return (
                    <button
                      key={product.sku}
                      type="button"
                      onClick={() => setSelectedSku(product.sku)}
                      className={`text-left border p-3 flex gap-3.5 transition-colors ${
                        active
                          ? 'border-[var(--burgundy)] bg-[var(--parchment)]'
                          : 'border-[var(--hairline)] bg-[var(--ivory)] hover:border-[var(--hairline-strong)]'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-24 object-cover bg-[var(--parchment)] editorial-frame hairline-all shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] tabular-nums text-[var(--ink-muted)]">
                            {product.sku}
                          </span>
                          {!product.isMtoEligible && (
                            <span className="text-[10px] px-1.5 py-0.5 border border-[var(--hairline-strong)] text-[var(--ink-muted)]">
                              RTW Base
                            </span>
                          )}
                        </div>
                        <p className="font-display text-lg text-[var(--ink)] leading-snug m-0 mt-0.5">
                          {product.name}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)] m-0 mt-0.5">
                          {product.category}
                        </p>
                        <p className="text-xs font-medium tabular-nums text-[var(--ink)] m-0 mt-2">
                          {product.priceOnQuote
                            ? 'Price on Quote'
                            : formatPkr(product.pricePkr)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* STEP 2: Fabric, Colour, Embroidery, Fit */}
          {step === 2 && (
            <section aria-labelledby="step2-heading" className="space-y-6">
              <div>
                <h2 id="step2-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                  2. Fabric, Colour, Embroidery &amp; Fit
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1 mb-0">
                  Tailor materials and embellishment intensity for {selectedProduct.name}.
                </p>
              </div>

              {/* Fabric */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[var(--ink)]">
                  Fabric Option
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FABRIC_OPTIONS.map((opt) => {
                    const active = fabricOption === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setFabricOption(opt.label)}
                        className={`text-left p-4 border transition-colors ${
                          active
                            ? 'border-[var(--burgundy)] bg-[var(--parchment)]'
                            : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[var(--ink)]">
                            {opt.label}
                          </span>
                          <span className="text-xs tabular-nums text-[var(--burgundy)]">
                            {opt.surchargePkr === 0
                              ? 'Included'
                              : `+${formatPkr(opt.surchargePkr)}`}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mt-1 mb-0">
                          {opt.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Colour */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[var(--ink)]">
                  Colour Selection
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProduct.colors.map((c) => {
                    const active = colourChoice === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColourChoice(c.name)}
                        className={`px-3.5 py-2 border flex items-center gap-2 text-xs transition-colors ${
                          active
                            ? 'border-[var(--burgundy)] bg-[var(--parchment)] text-[var(--ink)] font-medium'
                            : 'border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--hairline-strong)]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[var(--hairline-strong)]"
                          style={{ backgroundColor: c.hex }}
                          aria-hidden="true"
                        />
                        {c.name}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setColourChoice('Custom Dye Shade')}
                    className={`px-3.5 py-2 border text-xs transition-colors ${
                      colourChoice === 'Custom Dye Shade'
                        ? 'border-[var(--burgundy)] bg-[var(--parchment)] text-[var(--ink)] font-medium'
                        : 'border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--hairline-strong)]'
                    }`}
                  >
                    Custom Dye Shade (specify in notes)
                  </button>
                </div>
              </div>

              {/* Embroidery */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[var(--ink)]">
                  Embroidery Level
                </span>
                <div className="grid grid-cols-1 gap-3">
                  {EMBROIDERY_OPTIONS.map((opt) => {
                    const active = embroideryTier === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setEmbroideryTier(opt.label)}
                        className={`text-left p-4 border transition-colors ${
                          active
                            ? 'border-[var(--burgundy)] bg-[var(--parchment)]'
                            : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[var(--ink)]">
                            {opt.label}
                          </span>
                          <span className="text-xs tabular-nums text-[var(--burgundy)]">
                            {opt.isQuoteRequired
                              ? 'Price to be confirmed'
                              : opt.surchargePkr === 0
                              ? 'Included'
                              : `+${formatPkr(opt.surchargePkr)}`}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--ink-muted)] mt-1 mb-0">
                          {opt.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fit */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[var(--ink)]">
                  Fit Preference
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {FIT_OPTIONS.map((fit) => {
                    const active = fitPreference === fit;
                    return (
                      <button
                        key={fit}
                        type="button"
                        onClick={() => setFitPreference(fit)}
                        className={`px-3 py-2.5 border text-xs font-medium transition-colors ${
                          active
                            ? 'border-[var(--burgundy)] bg-[var(--parchment)] text-[var(--ink)]'
                            : 'border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--hairline-strong)]'
                        }`}
                      >
                        {fit}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* STEP 3: Measurements or Standard Size */}
          {step === 3 && (
            <section aria-labelledby="step3-heading" className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 id="step3-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                    3. Measurements or Standard Size
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)] mt-1 mb-0">
                    Provide bespoke measurements or select a standard atelier block.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openSizeChart(division === 'Men' ? 'men' : 'women')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-[var(--hairline-strong)] text-[var(--ink)] hover:bg-[var(--parchment)]"
                >
                  <Ruler size={14} />
                  View Measuring Guide
                </button>
              </div>

              {/* Mode toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 hairline-b">
                <div className="inline-flex border border-[var(--hairline-strong)]">
                  <button
                    type="button"
                    onClick={() => setSizeMode('custom')}
                    className={`px-4 py-2 text-xs ${
                      sizeMode === 'custom'
                        ? 'bg-[var(--ink)] text-[var(--ivory)]'
                        : 'bg-[var(--ivory)] text-[var(--ink)]'
                    }`}
                  >
                    Custom Measurements
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSizeMode('standard');
                      setMeasurementErrors({});
                    }}
                    className={`px-4 py-2 text-xs ${
                      sizeMode === 'standard'
                        ? 'bg-[var(--ink)] text-[var(--ivory)]'
                        : 'bg-[var(--ivory)] text-[var(--ink)]'
                    }`}
                  >
                    Standard Size
                  </button>
                </div>

                {sizeMode === 'custom' && (
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex border border-[var(--hairline-strong)]">
                      <button
                        type="button"
                        onClick={() => handleUnitToggle('in')}
                        className={`px-3 py-1.5 text-xs ${
                          unit === 'in'
                            ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                            : 'bg-[var(--ivory)] text-[var(--ink)]'
                        }`}
                      >
                        Inches (in)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUnitToggle('cm')}
                        className={`px-3 py-1.5 text-xs ${
                          unit === 'cm'
                            ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                            : 'bg-[var(--ivory)] text-[var(--ink)]'
                        }`}
                      >
                        Centimetres (cm)
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleFillDemoValues}
                      className="px-3 py-1.5 text-xs border border-[var(--gold)] text-[var(--ink)] hover:bg-[var(--parchment)]"
                    >
                      Fill Fictional Demo Values
                    </button>
                  </div>
                )}
              </div>

              {sizeMode === 'standard' ? (
                <div className="space-y-3">
                  <span className="block text-xs font-medium text-[var(--ink)]">
                    Select Standard Size ({division})
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {STD_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setStandardSize(sz)}
                        className={`py-3 border text-xs font-medium tabular-nums ${
                          standardSize === sz
                            ? 'border-[var(--burgundy)] bg-[var(--parchment)] text-[var(--ink)]'
                            : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] m-0">
                    Your selected {fitPreference.toLowerCase()} fit and {fabricOption} choices
                    still apply to this made-to-order piece.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {division === 'Men' && (
                    <label className="inline-flex items-center gap-2 text-xs text-[var(--ink)]">
                      <input
                        type="checkbox"
                        checked={includesTrousers}
                        onChange={(e) => setIncludesTrousers(e.target.checked)}
                        className="accent-[var(--burgundy)]"
                      />
                      Include trouser / churidar inseam measurement
                    </label>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {measurementFields.map((field) => {
                      const range = MEASUREMENT_RANGES[field.rangeKey];
                      const minVal = unit === 'cm' ? toCm(range.minIn) : range.minIn;
                      const maxVal = unit === 'cm' ? toCm(range.maxIn) : range.maxIn;
                      const placeholderVal =
                        unit === 'cm' ? toCm(field.demoIn) : field.demoIn;
                      const err = measurementErrors[field.fieldKey];

                      return (
                        <div key={field.fieldKey} className="space-y-1.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <label
                              htmlFor={`measure-${field.fieldKey}`}
                              className="text-xs font-medium text-[var(--ink)]"
                            >
                              {field.label} ({unit})
                            </label>
                            <span className="text-[11px] tabular-nums text-[var(--ink-muted)]">
                              Range: {minVal}–{maxVal} {unit}
                            </span>
                          </div>
                          <input
                            id={`measure-${field.fieldKey}`}
                            type="number"
                            step="0.1"
                            value={measurements[field.fieldKey] ?? ''}
                            onChange={(e) => {
                              setMeasurements((prev) => ({
                                ...prev,
                                [field.fieldKey]: e.target.value,
                              }));
                              if (err) {
                                setMeasurementErrors((prev) => {
                                  const next = { ...prev };
                                  delete next[field.fieldKey];
                                  return next;
                                });
                              }
                            }}
                            placeholder={`e.g. ${placeholderVal}`}
                            aria-invalid={Boolean(err)}
                            className={`w-full px-3 py-2 text-sm tabular-nums bg-[var(--ivory)] border ${
                              err
                                ? 'border-[var(--burgundy)]'
                                : 'border-[var(--hairline-strong)]'
                            }`}
                          />
                          {err ? (
                            <p className="text-xs text-[var(--burgundy)] m-0">{err}</p>
                          ) : (
                            <p className="text-[11px] text-[var(--ink-muted)] m-0">
                              {range.helpText}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* STEP 4: Event Date & Consultation */}
          {step === 4 && (
            <section aria-labelledby="step4-heading" className="space-y-6">
              <div>
                <h2 id="step4-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                  4. Event Date &amp; Consultation Preference
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1 mb-0">
                  Estimated production window:{' '}
                  <strong className="font-medium text-[var(--ink)]">
                    {selectedProduct.leadTimeWeeks ?? '4–8 weeks'}
                  </strong>{' '}
                  from measurement confirmation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="custom-event-date"
                    className="block text-xs font-medium text-[var(--ink)]"
                  >
                    Target Event Date (optional)
                  </label>
                  <input
                    id="custom-event-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => {
                      setEventDate(e.target.value);
                      setStep4Error('');
                    }}
                    className="w-full px-3 py-2 text-sm tabular-nums bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="custom-consultation"
                    className="block text-xs font-medium text-[var(--ink)]"
                  >
                    Consultation Preference
                  </label>
                  <select
                    id="custom-consultation"
                    value={consultationPref}
                    onChange={(e) =>
                      setConsultationPref(e.target.value as ConsultationPreference)
                    }
                    className="w-full px-3 py-2 text-sm bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                  >
                    {CONSULTATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {isRushEvent && (
                <div
                  role="alert"
                  className="p-4 border border-[var(--burgundy)] bg-[var(--parchment)] space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle
                      size={18}
                      className="text-[var(--burgundy)] shrink-0 mt-0.5"
                    />
                    <div className="text-xs text-[var(--ink)] space-y-1">
                      <p className="font-medium m-0">
                        Rush Timeline Notice ({daysToEvent} days until event)
                      </p>
                      <p className="text-[var(--ink-muted)] m-0">
                        Standard custom tailoring requires 4–8 weeks. Dates under 4 weeks away
                        are subject to atelier capacity and priority scheduling confirmation.
                      </p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-[var(--ink)] pt-1">
                    <input
                      type="checkbox"
                      checked={rushNoticeAccepted}
                      onChange={(e) => {
                        setRushNoticeAccepted(e.target.checked);
                        setStep4Error('');
                      }}
                      className="accent-[var(--burgundy)]"
                    />
                    I understand this timeline requires atelier rush confirmation.
                  </label>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="custom-notes"
                  className="block text-xs font-medium text-[var(--ink)]"
                >
                  Atelier Notes (hem height, neckline preference, custom dye)
                </label>
                <textarea
                  id="custom-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional tailoring notes (use fictional details only)..."
                  className="w-full px-3 py-2 text-sm bg-[var(--ivory)] border border-[var(--hairline-strong)]"
                />
              </div>

              {step4Error && (
                <p className="text-xs text-[var(--burgundy)] m-0">{step4Error}</p>
              )}
            </section>
          )}

          {/* STEP 5: Review Screen */}
          {step === 5 && (
            <section aria-labelledby="step5-heading" className="space-y-6">
              <div>
                <h2 id="step5-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                  5. Review Custom Specification
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1 mb-0">
                  Verify every detail before adding to your basket or requesting an atelier
                  quotation.
                </p>
              </div>

              <div className="border border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                <div className="p-4 flex gap-4 items-center bg-[var(--parchment)]">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-16 h-20 object-cover hairline-all"
                  />
                  <div>
                    <p className="text-xs text-[var(--ink-muted)] m-0">
                      {selectedProduct.sku} · {division}
                    </p>
                    <p className="font-display text-xl text-[var(--ink)] m-0">
                      {selectedProduct.name}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] m-0 mt-0.5">
                      Estimated Production Window: {selectedProduct.leadTimeWeeks ?? '4–8 weeks'}
                    </p>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[var(--ink-muted)]">Fabric:</span>{' '}
                    <span className="text-[var(--ink)] font-medium">{fabricOption}</span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Colour:</span>{' '}
                    <span className="text-[var(--ink)] font-medium">{colourChoice}</span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Embroidery:</span>{' '}
                    <span className="text-[var(--ink)] font-medium">{embroideryTier}</span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Fit:</span>{' '}
                    <span className="text-[var(--ink)] font-medium">{fitPreference}</span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Consultation:</span>{' '}
                    <span className="text-[var(--ink)] font-medium">{consultationPref}</span>
                  </div>
                  <div>
                    <span className="text-[var(--ink-muted)]">Event Date:</span>{' '}
                    <span className="text-[var(--ink)] font-medium tabular-nums">
                      {eventDate || 'Not specified'}
                    </span>
                  </div>
                </div>

                <div className="p-4 text-xs space-y-2">
                  <p className="font-medium text-[var(--ink)] m-0">
                    Sizing:{' '}
                    {sizeMode === 'standard'
                      ? `Standard Size ${standardSize}`
                      : `Custom Measurements (${unit})`}
                  </p>
                  {sizeMode === 'custom' && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                      {measurementFields.map((f) => (
                        <div
                          key={f.fieldKey}
                          className="px-2.5 py-1.5 bg-[var(--parchment)] border border-[var(--hairline)] tabular-nums"
                        >
                          <span className="text-[var(--ink-muted)]">{f.label}: </span>
                          <span className="text-[var(--ink)] font-medium">
                            {measurements[f.fieldKey]} {unit}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {notes.trim() && (
                    <p className="text-[var(--ink-muted)] m-0 pt-1">Notes: {notes.trim()}</p>
                  )}
                </div>

                <div className="p-4 text-xs space-y-1.5 bg-[var(--ivory)]">
                  <div className="flex justify-between tabular-nums">
                    <span className="text-[var(--ink-muted)]">Base Design</span>
                    <span>
                      {selectedProduct.priceOnQuote
                        ? 'Quote Required'
                        : formatPkr(selectedProduct.pricePkr)}
                    </span>
                  </div>
                  <div className="flex justify-between tabular-nums">
                    <span className="text-[var(--ink-muted)]">Fabric ({fabricOption})</span>
                    <span>
                      {fabricChoiceObj.surchargePkr === 0
                        ? 'Included'
                        : `+${formatPkr(fabricChoiceObj.surchargePkr)}`}
                    </span>
                  </div>
                  <div className="flex justify-between tabular-nums">
                    <span className="text-[var(--ink-muted)]">
                      Embroidery ({embroideryTier})
                    </span>
                    <span>
                      {embroideryChoiceObj.isQuoteRequired
                        ? 'To be confirmed'
                        : embroideryChoiceObj.surchargePkr === 0
                        ? 'Included'
                        : `+${formatPkr(embroideryChoiceObj.surchargePkr)}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 hairline-t text-sm font-medium tabular-nums">
                    <span>Estimated Total</span>
                    <span>
                      {isQuoteRequired
                        ? 'Price to be confirmed'
                        : formatPkr(estimatedTotalPkr)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[var(--ink-muted)] m-0">
                All custom commissions follow our{' '}
                <Link
                  to="/policies/custom-order"
                  className="text-[var(--burgundy)] underline underline-offset-4"
                >
                  Custom Order &amp; Amendment Policy
                </Link>
                .
              </p>
            </section>
          )}

          {/* STEP 6: Confirm Action */}
          {step === 6 && (
            <section aria-labelledby="step6-heading" className="space-y-6">
              <div>
                <h2 id="step6-heading" className="font-display text-2xl text-[var(--ink)] m-0">
                  6. Confirm Custom Commission
                </h2>
                <p className="text-sm text-[var(--ink-muted)] mt-1 mb-0">
                  {isQuoteRequired
                    ? 'This bespoke couture configuration requires atelier quotation confirmation.'
                    : 'Add your configured garment directly to your basket with all custom specifications.'}
                </p>
              </div>

              {isQuoteRequired ? (
                quoteRef ? (
                  <div className="p-6 border border-[var(--burgundy)] bg-[var(--parchment)] space-y-3">
                    <div className="flex items-center gap-2 text-[var(--burgundy)]">
                      <Sparkles size={18} />
                      <span className="text-xs font-medium">
                        Couture Quotation Request Recorded (Demo)
                      </span>
                    </div>
                    <p className="font-display text-2xl text-[var(--ink)] m-0 tabular-nums">
                      Reference: {quoteRef}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] m-0">
                      Design: {selectedProduct.name} ({selectedProduct.sku}) · {fabricOption} ·{' '}
                      {embroideryTier} · {colourChoice}. Final pricing is confirmed by the
                      atelier after reviewing embellishment density—no placeholder price has
                      been charged.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <Link
                        to="/ready-to-wear"
                        className="px-4 py-2 text-xs bg-[var(--ink)] text-[var(--ivory)]"
                      >
                        Browse Ready to Wear
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setStep(1);
                          setQuoteRef(null);
                        }}
                        className="px-4 py-2 text-xs border border-[var(--hairline-strong)] text-[var(--ink)]"
                      >
                        Configure Another Piece
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 border border-[var(--hairline-strong)] bg-[var(--parchment)] space-y-4">
                    <p className="text-sm text-[var(--ink)] m-0">
                      <strong>{selectedProduct.name}</strong> with{' '}
                      <strong>{embroideryTier}</strong> requires a tailored quotation. Pricing
                      is confirmed following atelier review.
                    </p>
                    <button
                      type="button"
                      onClick={handleSubmitQuote}
                      className="px-6 py-3 text-xs font-medium bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-95"
                    >
                      Submit Couture Quotation Request
                    </button>
                  </div>
                )
              ) : (
                <div className="p-6 border border-[var(--hairline-strong)] bg-[var(--parchment)] space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-xl text-[var(--ink)] m-0">
                        {selectedProduct.name}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] m-0 mt-0.5">
                        {sizeMode === 'custom'
                          ? `Custom Measurements (${unit})`
                          : `Standard ${standardSize}`}{' '}
                        · {colourChoice} · {fitPreference} Fit
                      </p>
                    </div>
                    <p className="text-base font-medium tabular-nums text-[var(--ink)] m-0">
                      {formatPkr(estimatedTotalPkr)}
                    </p>
                  </div>

                  {addedToBasketDone ? (
                    <div className="pt-2 space-y-3">
                      <p className="text-xs text-[var(--burgundy)] flex items-center gap-1.5 m-0">
                        <Check size={15} />
                        Added to basket with full Custom Studio specification.
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          to="/basket"
                          className="px-5 py-2.5 text-xs bg-[var(--burgundy)] text-[var(--ivory)]"
                        >
                          View Basket
                        </Link>
                        <Link
                          to="/checkout"
                          className="px-5 py-2.5 text-xs bg-[var(--ink)] text-[var(--ivory)]"
                        >
                          Proceed to Demo Checkout
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleAddCustomToBasket}
                      className="px-6 py-3 text-xs font-medium bg-[var(--burgundy)] text-[var(--ivory)] hover:opacity-95"
                    >
                      Add Custom Item to Basket
                    </button>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Step Navigation */}
          <div className="pt-6 hairline-t flex items-center justify-between gap-4">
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

        {/* Right Sticky Commission Summary */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 border border-[var(--hairline)] bg-[var(--parchment)] p-5 space-y-4">
            <div className="flex gap-3.5 items-start pb-4 hairline-b">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-16 h-20 object-cover hairline-all shrink-0"
              />
              <div>
                <p className="text-[11px] tabular-nums text-[var(--ink-muted)] m-0">
                  {selectedProduct.sku} · {division}
                </p>
                <h3 className="font-display text-xl text-[var(--ink)] m-0 mt-0.5">
                  {selectedProduct.name}
                </h3>
                <p className="text-xs text-[var(--ink-muted)] m-0 mt-1">
                  {selectedProduct.leadTimeWeeks ?? '4–8 weeks'}
                </p>
              </div>
            </div>

            <dl className="space-y-2 text-xs m-0">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted)]">Base Price</dt>
                <dd className="m-0 tabular-nums text-[var(--ink)]">
                  {selectedProduct.priceOnQuote
                    ? 'Price on Quote'
                    : formatPkr(selectedProduct.pricePkr)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted)]">Fabric ({fabricOption})</dt>
                <dd className="m-0 tabular-nums text-[var(--ink)]">
                  {fabricChoiceObj.surchargePkr === 0
                    ? 'Included'
                    : `+${formatPkr(fabricChoiceObj.surchargePkr)}`}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted)]">Embroidery ({embroideryTier})</dt>
                <dd className="m-0 tabular-nums text-[var(--ink)]">
                  {embroideryChoiceObj.isQuoteRequired
                    ? 'To be confirmed'
                    : embroideryChoiceObj.surchargePkr === 0
                    ? 'Included'
                    : `+${formatPkr(embroideryChoiceObj.surchargePkr)}`}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted)]">Colour &amp; Fit</dt>
                <dd className="m-0 text-[var(--ink)] text-right">
                  {colourChoice} · {fitPreference}
                </dd>
              </div>
              <div className="flex justify-between gap-2 pt-3 hairline-t text-sm font-medium">
                <dt>Estimated Total</dt>
                <dd className="m-0 tabular-nums text-[var(--burgundy)]">
                  {isQuoteRequired
                    ? 'Price to be confirmed'
                    : formatPkr(estimatedTotalPkr)}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CustomStudioPage;
