export type BrandKey = 'kraftor' | 'elaf';

export type BrandMode = 'kraftor-elaf' | 'white-label';

export type SizeCode = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Custom';

export type OccasionTag =
  | 'Mehndi'
  | 'Baraat'
  | 'Walima'
  | 'Formal'
  | 'Everyday'
  | 'Engagement';

export type ProductCategory =
  | 'Sherwanis'
  | 'Prince Jackets & Coats'
  | 'Tailored Blazers & Suits'
  | 'Waistcoat Sets'
  | 'Trousers & Polos'
  | 'Expressive / Funky'
  | 'Bridal Couture'
  | 'Mehndi & Festive'
  | 'Formal Anarkalis & Suits'
  | 'Everyday Pret'
  | 'Occasion Co-ords & Gowns';

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductVariant {
  size: Exclude<SizeCode, 'Custom'>;
  color: string;
  stock: number; // 0 = out of stock
}

export interface Product {
  sku: string;
  name: string;
  brand: BrandKey;
  division: 'Men' | 'Women';
  category: ProductCategory;
  occasions: OccasionTag[];
  pricePkr: number;
  priceOnQuote?: boolean; // true for E-W03 Gulnaar Crimson Couture
  isRtw: boolean;
  isMtoEligible: boolean;
  leadTimeWeeks?: string; // e.g. "4–6 weeks" or "6–8 weeks"
  fabricComposition: string;
  silhouette: string;
  fitNotes: string;
  inclusions: string[];
  isCompleteSet: boolean;
  careInstructions: string;
  description: string;
  colors: ProductColorOption[];
  sizes: Exclude<SizeCode, 'Custom'>[];
  variants: ProductVariant[];
  image: string; // /images/products/k-m01.png etc.
  detailCropFocus: string; // CSS object-position for macro crop view
  constructionNotes: string[];
  relatedSkus: string[];
  matchingLookSkus?: string[];
  tradeEligible: boolean;
  badge?: string;
}

export interface CustomSpec {
  garmentType: string;
  fabricOption: string;
  fabricSurchargePkr: number;
  embroideryTier: string;
  embroiderySurchargePkr: number;
  colourChoice: string;
  unit: 'in' | 'cm';
  measurements: Record<string, number>;
  eventDate?: string;
  rushNoticeAccepted?: boolean;
  notes?: string;
}

export interface CartItem {
  id: string; // unique per SKU + size + colour + custom spec hash
  sku: string;
  name: string;
  brand: BrandKey;
  image: string;
  size: SizeCode;
  color: string;
  quantity: number;
  unitPricePkr: number;
  priceOnQuote?: boolean;
  isCustom: boolean;
  customSpec?: CustomSpec;
}

export type OrderSegment = 'B2C' | 'B2B';

export interface DemoOrder {
  ref: string;
  createdAt: string;
  segment: OrderSegment;
  customerName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  deliveryMethod: 'Standard Pakistan Delivery' | 'Atelier Pickup (Lahore)' | 'B2B Freight Dispatch';
  items: CartItem[];
  subtotalPkr: number;
  shippingPkr: number;
  discountPkr: number;
  totalPkr: number;
  hasQuoteItems: boolean;
  stage: 1 | 2 | 3 | 4; // 1: Order Received, 2: Tailoring / Quality Check, 3: Dispatched, 4: Delivered
  notes?: string;
}

export interface TradeQuoteLine {
  sku: string;
  name: string;
  color: string;
  sizeBreakdown: Record<Exclude<SizeCode, 'Custom'>, number>;
  totalUnits: number;
  unitBasePricePkr: number;
}

export interface TradeQuote {
  ref: string;
  createdAt: string;
  businessName: string;
  contactName: string;
  email: string;
  city: string;
  lines: TradeQuoteLine[];
  totalUnits: number;
  discountPercent: number;
  grossTotalPkr: number;
  discountAmountPkr: number;
  netTotalPkr: number;
  status: 'Submitted (Demo)' | 'Approved Sample';
  notes?: string;
}

export type TrafficSource =
  | 'Direct'
  | 'Instagram Lookbook'
  | 'Search'
  | 'Trade Referral';

export interface AnalyticsEvent {
  id: string;
  timestamp: string;
  type: 'session_start' | 'product_view' | 'add_to_basket' | 'checkout_start' | 'order_complete' | 'trade_quote';
  source: TrafficSource;
  segment: OrderSegment;
  sku?: string;
  valuePkr?: number;
}

export interface AnalyticsState {
  sessionSource: TrafficSource;
  events: AnalyticsEvent[];
}
