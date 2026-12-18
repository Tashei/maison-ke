import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  AnalyticsEvent,
  AnalyticsState,
  BrandMode,
  CartItem,
  DemoOrder,
  OrderSegment,
  TradeQuote,
  TrafficSource,
} from '../types';
import { BRAND_MODES } from '../config/brand';

const STORAGE_KEYS = {
  basket: 'mke_basket_v1',
  saved: 'mke_saved_v1',
  orders: 'mke_orders_v1',
  tradeQuotes: 'mke_trade_quotes_v1',
  brandMode: 'mke_brand_mode_v1',
  analytics: 'mke_analytics_v1',
} as const;

export const RTW_SHIPPING_PKR = 350;

const SEEDED_TRADE_QUOTES: TradeQuote[] = [
  {
    ref: 'MKE-TRD-2026-014',
    createdAt: '2026-09-12T10:30:00.000Z',
    businessName: 'Zardozi Heritage Boutique (Demo)',
    contactName: 'Tariq Mahmood',
    email: 'buying@zardozi-demo.example',
    city: 'Lahore',
    lines: [
      {
        sku: 'K-M03',
        name: 'Walnut Prince Jacket',
        color: 'Walnut Brown',
        sizeBreakdown: { XS: 0, S: 2, M: 4, L: 4, XL: 2, XXL: 0 },
        totalUnits: 12,
        unitBasePricePkr: 24500,
      },
      {
        sku: 'E-W06',
        name: 'Lilac Festive Suit',
        color: 'Dusty Lilac',
        sizeBreakdown: { XS: 1, S: 2, M: 3, L: 2, XL: 0, XXL: 0 },
        totalUnits: 8,
        unitBasePricePkr: 27900,
      },
    ],
    totalUnits: 20,
    discountPercent: 20,
    grossTotalPkr: 517200,
    discountAmountPkr: 103440,
    netTotalPkr: 413760,
    status: 'Approved Sample',
    notes: 'Pre-seeded sample B2B order for reorder demonstration.',
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

function buildCartItemId(item: Omit<CartItem, 'id'>): string {
  const customKey = item.customSpec
    ? JSON.stringify({
        garmentType: item.customSpec.garmentType,
        fabricOption: item.customSpec.fabricOption,
        embroideryTier: item.customSpec.embroideryTier,
        colourChoice: item.customSpec.colourChoice,
        eventDate: item.customSpec.eventDate ?? '',
      })
    : 'std';
  return `${item.sku}__${item.size}__${item.color}__${customKey}`;
}

export interface StoreContextValue {
  // Brand Mode
  brandMode: BrandMode;
  setBrandMode: (mode: BrandMode) => void;
  brandInfo: (typeof BRAND_MODES)['kraftor-elaf'];

  // Basket
  basket: CartItem[];
  basketCount: number;
  basketSubtotalPkr: number;
  shippingPkr: number;
  basketTotalPkr: number;
  addToBasket: (item: Omit<CartItem, 'id'>, openDrawer?: boolean) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromBasket: (id: string) => void;
  clearBasket: () => void;

  // Saved Items
  savedSkus: string[];
  isSaved: (sku: string) => boolean;
  toggleSaved: (sku: string) => void;

  // Orders & Trade Quotes
  orders: DemoOrder[];
  placeDemoOrder: (
    orderInput: Omit<DemoOrder, 'ref' | 'createdAt' | 'stage'>
  ) => DemoOrder;
  getOrderByRef: (ref: string) => DemoOrder | undefined;

  tradeQuotes: TradeQuote[];
  submitTradeQuote: (
    quoteInput: Omit<TradeQuote, 'ref' | 'createdAt' | 'status'>
  ) => TradeQuote;
  getTradeQuoteByRef: (ref: string) => TradeQuote | undefined;

  // Live Observed Analytics (Zero Personal Measurements)
  analytics: AnalyticsState;
  setSessionSource: (source: TrafficSource) => void;
  trackEvent: (
    type: AnalyticsEvent['type'],
    payload?: { segment?: OrderSegment; sku?: string; valuePkr?: number }
  ) => void;
  resetAnalytics: () => void;

  // Drawers & Modals
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isSavedOpen: boolean;
  setSavedOpen: (open: boolean) => void;
  isBasketOpen: boolean;
  setBasketOpen: (open: boolean) => void;
  quickViewSku: string | null;
  setQuickViewSku: (sku: string | null) => void;
  sizeChartOpen: boolean;
  sizeChartInitialTab: 'men' | 'women';
  openSizeChart: (tab?: 'men' | 'women') => void;
  closeSizeChart: () => void;

  // Toast feedback
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [brandMode, setBrandModeState] = useState<BrandMode>(() =>
    readJson<BrandMode>(STORAGE_KEYS.brandMode, 'kraftor-elaf')
  );
  const [basket, setBasket] = useState<CartItem[]>(() =>
    readJson<CartItem[]>(STORAGE_KEYS.basket, [])
  );
  const [savedSkus, setSavedSkus] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.saved, [])
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() =>
    readJson<DemoOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [tradeQuotes, setTradeQuotes] = useState<TradeQuote[]>(() =>
    readJson<TradeQuote[]>(STORAGE_KEYS.tradeQuotes, SEEDED_TRADE_QUOTES)
  );
  const [analytics, setAnalytics] = useState<AnalyticsState>(() => {
    const existing = readJson<AnalyticsState>(STORAGE_KEYS.analytics, {
      sessionSource: 'Direct',
      events: [],
    });
    return existing;
  });

  // UI overlays
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSavedOpen, setSavedOpen] = useState(false);
  const [isBasketOpen, setBasketOpen] = useState(false);
  const [quickViewSku, setQuickViewSku] = useState<string | null>(null);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [sizeChartInitialTab, setSizeChartInitialTab] = useState<'men' | 'women'>('men');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Persist slices
  useEffect(() => writeJson(STORAGE_KEYS.brandMode, brandMode), [brandMode]);
  useEffect(() => writeJson(STORAGE_KEYS.basket, basket), [basket]);
  useEffect(() => writeJson(STORAGE_KEYS.saved, savedSkus), [savedSkus]);
  useEffect(() => writeJson(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeJson(STORAGE_KEYS.tradeQuotes, tradeQuotes), [tradeQuotes]);
  useEffect(() => writeJson(STORAGE_KEYS.analytics, analytics), [analytics]);

  // Record initial session_start once per browser session
  useEffect(() => {
    const sessionFlag = 'mke_session_recorded';
    if (!sessionStorage.getItem(sessionFlag)) {
      sessionStorage.setItem(sessionFlag, '1');
      setAnalytics((prev) => ({
        ...prev,
        events: [
          ...prev.events,
          {
            id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            timestamp: new Date().toISOString(),
            type: 'session_start',
            source: prev.sessionSource,
            segment: 'B2C',
          },
        ],
      }));
    }
  }, []);

  const trackEvent = useCallback(
    (
      type: AnalyticsEvent['type'],
      payload?: { segment?: OrderSegment; sku?: string; valuePkr?: number }
    ) => {
      setAnalytics((prev) => ({
        ...prev,
        events: [
          ...prev.events,
          {
            id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            timestamp: new Date().toISOString(),
            type,
            source: prev.sessionSource,
            segment: payload?.segment ?? 'B2C',
            sku: payload?.sku,
            valuePkr: payload?.valuePkr,
          },
        ],
      }));
    },
    []
  );

  const setSessionSource = useCallback((source: TrafficSource) => {
    setAnalytics((prev) => ({
      ...prev,
      sessionSource: source,
      events: [
        ...prev.events,
        {
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString(),
          type: 'session_start',
          source,
          segment: source === 'Trade Referral' ? 'B2B' : 'B2C',
        },
      ],
    }));
  }, []);

  const resetAnalytics = useCallback(() => {
    setAnalytics({ sessionSource: 'Direct', events: [] });
  }, []);

  const setBrandMode = useCallback((mode: BrandMode) => {
    setBrandModeState(mode);
  }, []);

  const addToBasket = useCallback(
    (itemInput: Omit<CartItem, 'id'>, openDrawer = true) => {
      const id = buildCartItemId(itemInput);
      setBasket((prev) => {
        const existing = prev.find((c) => c.id === id);
        if (existing) {
          return prev.map((c) =>
            c.id === id ? { ...c, quantity: c.quantity + itemInput.quantity } : c
          );
        }
        return [...prev, { ...itemInput, id }];
      });
      trackEvent('add_to_basket', {
        sku: itemInput.sku,
        valuePkr: itemInput.unitPricePkr * itemInput.quantity,
      });
      showToast(`Added ${itemInput.name} (${itemInput.size}) to basket`);
      if (openDrawer) {
        setBasketOpen(true);
      }
    },
    [showToast, trackEvent]
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setBasket((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setBasket((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }, []);

  const removeFromBasket = useCallback((id: string) => {
    setBasket((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBasket = useCallback(() => {
    setBasket([]);
  }, []);

  const isSaved = useCallback(
    (sku: string) => savedSkus.includes(sku),
    [savedSkus]
  );

  const toggleSaved = useCallback(
    (sku: string) => {
      setSavedSkus((prev) => {
        const exists = prev.includes(sku);
        const next = exists ? prev.filter((s) => s !== sku) : [...prev, sku];
        showToast(exists ? 'Removed from saved items' : 'Saved to your shortlist');
        return next;
      });
    },
    [showToast]
  );

  const placeDemoOrder = useCallback(
    (orderInput: Omit<DemoOrder, 'ref' | 'createdAt' | 'stage'>): DemoOrder => {
      const num = Math.floor(1000 + Math.random() * 9000);
      const ref = `MKE-ORD-2026-${num}`;
      const newOrder: DemoOrder = {
        ...orderInput,
        ref,
        createdAt: new Date().toISOString(),
        stage: 1,
      };
      setOrders((prev) => [newOrder, ...prev]);
      trackEvent('order_complete', {
        segment: orderInput.segment,
        valuePkr: orderInput.totalPkr,
      });
      setBasket([]);
      return newOrder;
    },
    [trackEvent]
  );

  const getOrderByRef = useCallback(
    (ref: string) =>
      orders.find((o) => o.ref.toLowerCase() === ref.toLowerCase()),
    [orders]
  );

  const submitTradeQuote = useCallback(
    (quoteInput: Omit<TradeQuote, 'ref' | 'createdAt' | 'status'>): TradeQuote => {
      const num = Math.floor(100 + Math.random() * 900);
      const ref = `MKE-TRD-2026-${num}`;
      const newQuote: TradeQuote = {
        ...quoteInput,
        ref,
        createdAt: new Date().toISOString(),
        status: 'Submitted (Demo)',
      };
      setTradeQuotes((prev) => [newQuote, ...prev]);
      trackEvent('trade_quote', {
        segment: 'B2B',
        valuePkr: quoteInput.netTotalPkr,
      });
      return newQuote;
    },
    [trackEvent]
  );

  const getTradeQuoteByRef = useCallback(
    (ref: string) =>
      tradeQuotes.find((q) => q.ref.toLowerCase() === ref.toLowerCase()),
    [tradeQuotes]
  );

  const openSizeChart = useCallback((tab: 'men' | 'women' = 'men') => {
    setSizeChartInitialTab(tab);
    setSizeChartOpen(true);
  }, []);

  const closeSizeChart = useCallback(() => {
    setSizeChartOpen(false);
  }, []);

  const basketCount = useMemo(
    () => basket.reduce((sum, item) => sum + item.quantity, 0),
    [basket]
  );

  const basketSubtotalPkr = useMemo(
    () =>
      basket.reduce(
        (sum, item) =>
          item.priceOnQuote ? sum : sum + item.unitPricePkr * item.quantity,
        0
      ),
    [basket]
  );

  const shippingPkr = useMemo(() => {
    if (basket.length === 0) return 0;
    return RTW_SHIPPING_PKR;
  }, [basket]);

  const basketTotalPkr = useMemo(
    () => basketSubtotalPkr + shippingPkr,
    [basketSubtotalPkr, shippingPkr]
  );

  const brandInfo = BRAND_MODES[brandMode];

  const value: StoreContextValue = {
    brandMode,
    setBrandMode,
    brandInfo,
    basket,
    basketCount,
    basketSubtotalPkr,
    shippingPkr,
    basketTotalPkr,
    addToBasket,
    updateQuantity,
    removeFromBasket,
    clearBasket,
    savedSkus,
    isSaved,
    toggleSaved,
    orders,
    placeDemoOrder,
    getOrderByRef,
    tradeQuotes,
    submitTradeQuote,
    getTradeQuoteByRef,
    analytics,
    setSessionSource,
    trackEvent,
    resetAnalytics,
    isSearchOpen,
    setSearchOpen,
    isSavedOpen,
    setSavedOpen,
    isBasketOpen,
    setBasketOpen,
    quickViewSku,
    setQuickViewSku,
    sizeChartOpen,
    sizeChartInitialTab,
    openSizeChart,
    closeSizeChart,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
