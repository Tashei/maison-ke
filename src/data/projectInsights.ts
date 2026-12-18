export type AcademicChannel = 'Organic' | 'Paid' | 'Social' | 'Email' | 'Direct';

export interface PersonaProfile {
  segment: 'B2C' | 'B2B';
  name: string;
  role: string;
  location: string;
  budgetRange: string;
  goals: string[];
  painPoints: string[];
  decisionTriggers: string[];
}

export interface CompetitorEntry {
  brand: string;
  positioning: string;
  priceBandPkr: string;
  customAndMto: string;
  b2bTradePortal: string;
  likeForLikeCaveat: string;
}

export interface SwotItem {
  quadrant: 'Strengths' | 'Weaknesses' | 'Opportunities' | 'Threats';
  points: string[];
}

export interface PestleItem {
  factor: 'Political' | 'Economic' | 'Social' | 'Technological' | 'Legal' | 'Environmental';
  summary: string;
}

export interface SevenPsRow {
  element: 'Product' | 'Price' | 'Place' | 'Promotion' | 'People' | 'Process' | 'Physical Evidence';
  b2cPlan: string;
  b2bPlan: string;
  rationale: string;
}

export interface JourneyStage {
  stage: 'Awareness' | 'Consideration' | 'Purchase' | 'Delivery' | 'Loyalty';
  touchpoints: string;
  customerGoals: string;
  painPoints: string;
  improvements: string;
}

export interface SimulatedChannelMetric {
  channel: AcademicChannel;
  segment: 'B2C' | 'B2B';
  sessions: number;
  productViews: number;
  basketAdds: number;
  checkoutStarts: number;
  completedOrders: number;
  newCustomers: number;
  revenuePkr: number;
  campaignSpendPkr: number;
}

export interface SimulatedPageEngagement {
  page: string;
  route: string;
  sessions: number;
  bounceRatePercent: number;
  avgTimeSeconds: number;
}

export interface EvaluationTemplateRow {
  area: string;
  whatWorkedPrompt: string;
  whatFailedPrompt: string;
  rootCausePrompt: string;
  status: 'Pending Team Completion';
}

export interface EthicsGovernanceItem {
  pillar: string;
  risk: string;
  mitigationInDemo: string;
  preLaunchAction: string;
}

export interface GrowthMilestone {
  horizon: string;
  milestone: string;
  owner: string;
  costEstimateNote: string;
  measurableTarget: string;
}

export interface DeliverableItem {
  deliverable: string;
  specification: string;
  notes: string;
}

export interface ImageAssetRecord {
  path: string;
  assetType: 'Nano Banana (.jpg)' | 'Editorial Atelier Plate (.svg)';
  usage: string;
  status: string;
}

export const PART_A_CONCEPT = {
  title: 'Maison K&E — Dual-House Pakistani Luxury & Ceremonial Apparel',
  valueProposition:
    'Unites structured menswear tailoring (KRAFTOR) and heirloom bridal couture (ELAF) in one editorial storefront with transparent piece inclusions, hybrid Ready-to-Wear (2–4 day dispatch) and Made-to-Order Custom Studio (4–8 week estimate) workflows, plus a dedicated B2B boutique quoting portal.',
  personas: [
    {
      segment: 'B2C',
      name: 'Zainab & Hamza (Ceremonial Wedding Shoppers)',
      role: 'Bride & Groom coordinating Baraat and Walima wardrobes',
      location: 'Lahore / Islamabad & UK Diaspora',
      budgetRange: 'PKR 65,000 – 260,000 per look',
      goals: [
        'Coordinate groom sherwani tones with bridal lehenga zardozi without visiting five separate markets.',
        'Verify exact fabric composition and included pieces (inner kurta, dupatta, trouser) upfront.',
        'Secure reliable Custom Studio sizing ahead of a fixed wedding event date.',
      ],
      painPoints: [
        'Hidden stitching or dupatta surcharges in traditional bridal retail.',
        'Fit uncertainty when ordering formal tailoring online from another city or abroad.',
        'Anxiety around missed wedding deadlines when lead times are vague.',
      ],
      decisionTriggers: [
        'Clear "Complete 3-Piece / 4-Piece Set" badges and macro fabric detail views.',
        'Explicit 4–8 week MTO estimates with event-date rush warning.',
        'Complimentary alteration review policy and transparent PKR pricing.',
      ],
    },
    {
      segment: 'B2B',
      name: 'Tariq Mahmood (Multi-Brand Boutique Buyer)',
      role: 'Merchandising Director, Heritage Occasionwear Stockist',
      location: 'Lahore / Karachi / London High Street',
      budgetRange: 'PKR 350,000 – 1,200,000 per seasonal assortment',
      goals: [
        'Source cohesive menswear and festive womenswear capsules with predictable size ratios (S–XL).',
        'Test a 10–20 unit sample assortment before committing to full Eid or winter wedding stock.',
        'Submit structured size-run quote requests without back-and-forth spreadsheet emails.',
      ],
      painPoints: [
        'Multiple internal decision-makers (buyer, finance, store manager) needing a single net-cost summary.',
        'Inconsistent wholesale tier discounts and unclear sample lead times.',
        'Friction when reordering proven bestsellers mid-season.',
      ],
      decisionTriggers: [
        'Self-serve Trade Orders matrix with live unit counts and volume discount calculation.',
        'Seeded "Approved Sample" reorder flow and downloadable quote reference.',
        'Clear B2B freight dispatch option and dedicated Trade Enquiries route.',
      ],
    },
  ] as PersonaProfile[],
  competitorObservedDate: '18 December 2026',
  competitors: [
    {
      brand: 'Kraftor (Reference Menswear)',
      positioning: 'Contemporary Pakistani menswear, jackets & formal tailoring',
      priceBandPkr: 'PKR 12,000 – 85,000',
      customAndMto: 'Limited to selected formal suiting / studio appointments',
      b2bTradePortal: 'No public self-serve B2B size-run portal',
      likeForLikeCaveat: 'RTW outerwear vs full 3-piece ceremonial sherwani sets differ in lining & embroidery.',
    },
    {
      brand: 'Elaf Premium (Reference Womenswear)',
      positioning: 'Festive & bridal embroidered ensembles',
      priceBandPkr: 'PKR 18,000 – 220,000+',
      customAndMto: 'Made-to-order stitched & unstitched options',
      b2bTradePortal: 'Handled via private wholesale enquiries',
      likeForLikeCaveat: 'Unstitched 3-piece lawn/chiffon suits are not like-for-like against stitched couture with zardozi.',
    },
    {
      brand: 'Amir Adnan',
      positioning: 'Established heritage sherwani & menswear house',
      priceBandPkr: 'PKR 35,000 – 150,000+',
      customAndMto: 'In-store bespoke & online size-chart ordering',
      b2bTradePortal: 'No public B2B matrix',
      likeForLikeCaveat: 'Longstanding retail footprint and brand equity not directly comparable to a new digital-first concept.',
    },
    {
      brand: 'Sana Safinaz',
      positioning: 'High-volume pret, luxury lawn & bridal couture',
      priceBandPkr: 'PKR 6,500 – 250,000+',
      customAndMto: 'Bridal appointments alongside mass RTW',
      b2bTradePortal: 'Franchise / stockist network offline',
      likeForLikeCaveat: 'Mass-market unstitched pret skews lower entry price than stitched raw-silk/organza pieces.',
    },
  ] as CompetitorEntry[],
  swot: [
    {
      quadrant: 'Strengths',
      points: [
        'Dual-house architecture enables cross-selling coordinated groom & bridal looks.',
        'Transparent piece inclusions and upfront PKR pricing reduce checkout drop-off.',
        'Unified platform serves both B2C retail and B2B boutique size-run quoting.',
      ],
    },
    {
      quadrant: 'Weaknesses',
      points: [
        'New concept without established physical flagship trust or historical reviews.',
        '4–8 week MTO timelines create conversion friction for last-minute shoppers.',
        'High-value couture orders require manual consultation when marked Price on Quote.',
      ],
    },
    {
      quadrant: 'Opportunities',
      points: [
        'UK/North America Pakistani diaspora seeking reliable online custom wedding tailoring.',
        'Small-batch RTW capsules capturing Eid and engagement shoppers needing 2–4 day dispatch.',
        'Digital B2B reorder workflows for boutique stockists outside Lahore and Karachi.',
      ],
    },
    {
      quadrant: 'Threats',
      points: [
        'Raw silk and metallic zardozi input inflation compressing margins.',
        'Established heritage houses offering deep seasonal discounting.',
        'Courier delays during peak winter wedding and Eid periods.',
      ],
    },
  ] as SwotItem[],
  pestle: [
    {
      factor: 'Political',
      summary: 'Cross-border trade tariffs and textile export policies affect diaspora shipping costs and boutique import duties.',
    },
    {
      factor: 'Economic',
      summary: 'PKR exchange volatility raises imported silk yarn and metallic thread costs while increasing diaspora purchasing power.',
    },
    {
      factor: 'Social',
      summary: 'Multi-day Pakistani wedding culture (Mehndi, Baraat, Walima) sustains high demand for coordinated family ensembles.',
    },
    {
      factor: 'Technological',
      summary: 'Mobile-first browsing and structured measurement forms reduce reliance on WhatsApp-only ordering.',
    },
    {
      factor: 'Legal',
      summary: 'Distance-selling, consumer return rights, and privacy compliance (Pakistan & UK GDPR) require formal review before launch.',
    },
    {
      factor: 'Environmental',
      summary: 'Made-to-Order production limits unsold seasonal deadstock; remnant reuse and muslin garment bags reduce plastic waste.',
    },
  ] as PestleItem[],
};

export const PART_C_SEVEN_PS: SevenPsRow[] = [
  {
    element: 'Product',
    b2cPlan: '20 curated SKUs across KRAFTOR Menswear & ELAF Bridal/Womenswear, clearly tagged RTW or MTO with full piece inclusions.',
    b2bPlan: 'Trade-eligible core silhouettes offered in mixed XS–XXL size runs with sample assortment options.',
    rationale: 'Eliminates ambiguity over whether inner kurtas, trousers, or dupattas are included in the headline price.',
  },
  {
    element: 'Price',
    b2cPlan: 'Transparent PKR pricing (PKR 9,500–195,000+), flat PKR 350 RTW shipping, Price on Quote for heavy bridal couture.',
    b2bPlan: 'Tiered volume discounts (10+ units) scaling up to 20% off base wholesale list on 20+ unit assortments.',
    rationale: 'Protects luxury positioning while rewarding boutique volume commitments without public retail discounting.',
  },
  {
    element: 'Place',
    b2cPlan: 'Direct-to-consumer responsive web storefront with domestic Pakistan courier delivery and free Lahore Atelier Pickup.',
    b2bPlan: 'Dedicated /trade portal supporting multi-city boutique quotes and B2B Freight Dispatch.',
    rationale: 'Captures both urban studio clients and remote buyers across Pakistan and the diaspora.',
  },
  {
    element: 'Promotion',
    b2cPlan: 'Editorial lookbooks, occasion-led navigation (Mehndi, Baraat, Walima), and coordinated couple styling.',
    b2bPlan: 'Direct trade referrals, seasonal lookbook previews, and pre-approved sample reorder incentives.',
    rationale: 'Aligns marketing with high-intent wedding calendar milestones rather than generic flash sales.',
  },
  {
    element: 'People',
    b2cPlan: 'Master tailors, zardozi karigars, and a client concierge team (Mon–Sat, 10:00–19:00 PKT) for sizing help.',
    b2bPlan: 'Dedicated trade account liaison reviewing boutique quotes, sample approvals, and production schedules.',
    rationale: 'High-ticket ceremonial wear requires human reassurance alongside self-serve digital tools.',
  },
  {
    element: 'Process',
    b2cPlan: 'Custom Studio 4-step configurator with explicit measurement & design confirmation before fabric cutting.',
    b2bPlan: 'Self-serve SKU matrix -> Quote Submission -> Approved Sample -> Batch Production -> Reorder.',
    rationale: 'Reduces costly cutting errors on bespoke orders and streamlines multi-stakeholder B2B approvals.',
  },
  {
    element: 'Physical Evidence',
    b2cPlan: 'Breathable muslin garment bags, rigid presentation boxes, macro fabric weave photography, and order tracking.',
    b2bPlan: 'Standardised size-run packing lists, woven brand labels, and consistent garment finishing.',
    rationale: 'Tactile packaging and visual craft detail justify luxury price points at unboxing.',
  },
];

export const PART_D_B2C_JOURNEY: JourneyStage[] = [
  {
    stage: 'Awareness',
    touchpoints: 'Instagram Lookbook, Search ("ivory groom sherwani Pakistan"), wedding referrals',
    customerGoals: 'Discover cohesive wedding and formal outfits with authentic craft.',
    painPoints: 'Overwhelmed by cluttered catalogues mixing unstitched lawn with bridal couture.',
    improvements: 'Occasion-led hero collections and clear KRAFTOR / ELAF house separation.',
  },
  {
    stage: 'Consideration',
    touchpoints: 'Product Detail Page, Macro Craft Crop, Size Chart Modal, Custom Studio',
    customerGoals: 'Confirm fabric quality, exact inclusions, fit ease, and whether delivery beats the event date.',
    painPoints: 'Fit uncertainty and fear of hidden stitching/dupatta charges or missed wedding deadlines.',
    improvements: 'Explicit piece-inclusion lists, dual in/cm measurement inputs, and event-date rush warnings.',
  },
  {
    stage: 'Purchase',
    touchpoints: 'Basket Drawer, Checkout Page, Demo Payment Confirmation',
    customerGoals: 'Review totals in PKR, select delivery or Lahore pickup, and receive an order reference.',
    painPoints: 'Unexpected shipping fees or unclear custom order cancellation terms.',
    improvements: 'Flat PKR 350 RTW shipping, free studio pickup, and linked Custom Order Policy.',
  },
  {
    stage: 'Delivery',
    touchpoints: 'Order Status Page (/orders/:ref), 4-stage atelier tracker, courier handover',
    customerGoals: 'Track tailoring progress from Order Received through Quality Check and Dispatch.',
    painPoints: 'Zero visibility during the 4–8 week MTO waiting period.',
    improvements: 'Transparent 4-stage milestone tracker and 14-day alteration review option.',
  },
  {
    stage: 'Loyalty',
    touchpoints: 'Saved Shortlist, Journal care guides, Contact Concierge',
    customerGoals: 'Care for heirloom silk/zardozi and return for Eid or family weddings.',
    painPoints: 'Lack of post-purchase care instructions leading to embroidery damage.',
    improvements: 'Garment-specific dry-clean/muslin storage guidance and saved shortlist.',
  },
];

export const PART_D_B2B_JOURNEY: JourneyStage[] = [
  {
    stage: 'Awareness',
    touchpoints: 'Trade Referral, LinkedIn / Industry showcase, Lookbook',
    customerGoals: 'Identify reliable Pakistani ceremonial labels with consistent sizing and margins.',
    painPoints: 'Brands lacking structured wholesale terms or clear minimum order quantities.',
    improvements: 'Public /trade portal explaining tiered discounts and trade-eligible SKUs.',
  },
  {
    stage: 'Consideration',
    touchpoints: 'Trade Orders Page, SKU size-run matrix, Contact Trade Enquiries',
    customerGoals: 'Align multiple decision-makers (buyer, store manager, finance) on assortment cost and size mix.',
    painPoints: 'Manual spreadsheet back-and-forth delaying seasonal buying windows.',
    improvements: 'Interactive XS–XXL matrix calculating gross, tier discount, and net PKR total live.',
  },
  {
    stage: 'Purchase',
    touchpoints: 'Trade Quote Submission, Sample Approval step',
    customerGoals: 'Lock in a sample assortment (e.g. 20 units) for quality verification before bulk commitment.',
    painPoints: 'Risk of committing capital without inspecting fabric weight and finishing.',
    improvements: 'Seeded "Approved Sample" workflow separating sample validation from bulk PO.',
  },
  {
    stage: 'Delivery',
    touchpoints: 'B2B Freight Dispatch, Consolidated carton packing list',
    customerGoals: 'Receive batch delivery on schedule ahead of peak retail footfall.',
    painPoints: 'Split shipments or missing size tags complicating boutique merchandising.',
    improvements: 'Dedicated B2B Freight Dispatch method and SKU-level size breakdown records.',
  },
  {
    stage: 'Loyalty',
    touchpoints: 'Saved Trade Quote History, One-click Reorder',
    customerGoals: 'Replenish fast-moving sizes (M/L) mid-season with minimal admin.',
    painPoints: 'Re-entering entire size matrices for repeat bestsellers.',
    improvements: 'Quote reference lookup and reorder demonstration built into Trade Orders.',
  },
];

export const PART_E_SIMULATED_METADATA = {
  badge: 'SIMULATED DATASET — FOR ACADEMIC ILLUSTRATION',
  period: '18 Nov 2026 – 17 Dec 2026 (30 Days)',
  note: 'Figures below are fabricated academic projections used to demonstrate funnel calculations, channel attribution, and B2C vs B2B economics. No real customer measurements or live user PII are collected.',
};

export const PART_E_SIMULATED_CHANNELS: SimulatedChannelMetric[] = [
  {
    channel: 'Organic',
    segment: 'B2C',
    sessions: 1420,
    productViews: 980,
    basketAdds: 215,
    checkoutStarts: 112,
    completedOrders: 64,
    newCustomers: 52,
    revenuePkr: 3264000,
    campaignSpendPkr: 45000,
  },
  {
    channel: 'Paid',
    segment: 'B2C',
    sessions: 1180,
    productViews: 760,
    basketAdds: 158,
    checkoutStarts: 84,
    completedOrders: 41,
    newCustomers: 37,
    revenuePkr: 2132000,
    campaignSpendPkr: 310000,
  },
  {
    channel: 'Social',
    segment: 'B2C',
    sessions: 1640,
    productViews: 1120,
    basketAdds: 240,
    checkoutStarts: 96,
    completedOrders: 48,
    newCustomers: 41,
    revenuePkr: 2448000,
    campaignSpendPkr: 165000,
  },
  {
    channel: 'Email',
    segment: 'B2C',
    sessions: 420,
    productViews: 310,
    basketAdds: 88,
    checkoutStarts: 54,
    completedOrders: 35,
    newCustomers: 12,
    revenuePkr: 1890000,
    campaignSpendPkr: 25000,
  },
  {
    channel: 'Direct',
    segment: 'B2C',
    sessions: 610,
    productViews: 390,
    basketAdds: 92,
    checkoutStarts: 58,
    completedOrders: 38,
    newCustomers: 18,
    revenuePkr: 2052000,
    campaignSpendPkr: 0,
  },
  {
    channel: 'Email',
    segment: 'B2B',
    sessions: 110,
    productViews: 94,
    basketAdds: 28,
    checkoutStarts: 22,
    completedOrders: 14,
    newCustomers: 9,
    revenuePkr: 5792640,
    campaignSpendPkr: 30000,
  },
  {
    channel: 'Direct',
    segment: 'B2B',
    sessions: 75,
    productViews: 62,
    basketAdds: 18,
    checkoutStarts: 15,
    completedOrders: 10,
    newCustomers: 5,
    revenuePkr: 4137600,
    campaignSpendPkr: 0,
  },
];

export const PART_E_SIMULATED_PAGES: SimulatedPageEngagement[] = [
  { page: 'Home Editorial', route: '/', sessions: 2340, bounceRatePercent: 31.4, avgTimeSeconds: 118 },
  { page: 'KRAFTOR Menswear', route: '/men', sessions: 1480, bounceRatePercent: 24.8, avgTimeSeconds: 164 },
  { page: 'ELAF Bridal & Womenswear', route: '/women', sessions: 1790, bounceRatePercent: 22.1, avgTimeSeconds: 182 },
  { page: 'Custom Studio', route: '/custom-studio', sessions: 690, bounceRatePercent: 18.5, avgTimeSeconds: 245 },
  { page: 'B2B Trade Orders', route: '/trade', sessions: 185, bounceRatePercent: 16.2, avgTimeSeconds: 290 },
  { page: 'Checkout (Demo)', route: '/checkout', sessions: 441, bounceRatePercent: 38.6, avgTimeSeconds: 142 },
];

export const PART_F_EVALUATION_TEMPLATE: EvaluationTemplateRow[] = [
  {
    area: 'Dual-House Navigation (KRAFTOR & ELAF)',
    whatWorkedPrompt: '[Team to record observed usability test findings]',
    whatFailedPrompt: '[Team to record any navigation confusion or drop-off]',
    rootCausePrompt: '[Team to diagnose design/copy cause]',
    status: 'Pending Team Completion',
  },
  {
    area: 'Custom Studio Measurement & Rush-Date Flow',
    whatWorkedPrompt: '[Team to record tester feedback on in/cm toggle & steps]',
    whatFailedPrompt: '[Team to record any friction in measurement fields]',
    rootCausePrompt: '[Team to diagnose validation or guidance gaps]',
    status: 'Pending Team Completion',
  },
  {
    area: 'B2B Trade Size-Run Matrix & Quote Submission',
    whatWorkedPrompt: '[Team to record buyer persona walkthrough results]',
    whatFailedPrompt: '[Team to record any confusion around tiers or MOQ]',
    rootCausePrompt: '[Team to diagnose pricing display or table UX]',
    status: 'Pending Team Completion',
  },
  {
    area: 'Checkout, Policies & Analytics Attribution',
    whatWorkedPrompt: '[Team to record demo order & live session tracking test]',
    whatFailedPrompt: '[Team to record any policy clarity or mobile layout issues]',
    rootCausePrompt: '[Team to diagnose root cause and planned fix]',
    status: 'Pending Team Completion',
  },
];

export const PART_F_ETHICS_REVIEW: EthicsGovernanceItem[] = [
  {
    pillar: 'Accessibility',
    risk: 'Low-contrast serif text or keyboard traps in drawers/modals.',
    mitigationInDemo: 'High-contrast ink (#24221F) on ivory (#F7F2E9), visible focus-visible rings, <80ch prose, ARIA tabs & accordions.',
    preLaunchAction: 'Run full WCAG 2.1 AA screen-reader audit (NVDA/VoiceOver) across checkout.',
  },
  {
    pillar: 'Privacy & Data Minimisation',
    risk: 'Sensitive body measurements or personal contact details exposed without consent.',
    mitigationInDemo: 'Zero server transmission; localStorage only; explicit instruction to use fictional details; zero measurements in analytics.',
    preLaunchAction: 'Legal review against Pakistani data protection rules and UK GDPR for diaspora orders.',
  },
  {
    pillar: 'Fit Disputes & Consumer Rights',
    risk: 'Custom garments arriving with fit discrepancies near non-movable wedding dates.',
    mitigationInDemo: 'Explicit specification confirmation before cutting, 1.5–2 inch seam allowances, and documented alteration policy.',
    preLaunchAction: 'Review 14-day RTW return terms against statutory distance-selling obligations.',
  },
  {
    pillar: 'Waste & Environmental Claims',
    risk: 'Unsold seasonal inventory and unsubstantiated "eco-friendly" marketing.',
    mitigationInDemo: 'Made-to-Order core reduces overstock; honest Sustainability policy avoiding unverified greenwashing claims.',
    preLaunchAction: 'Document mill certifications and remnant upcycling partners before publishing environmental metrics.',
  },
  {
    pillar: 'Truthful Sourcing & Brand Independence',
    risk: 'Implied affiliation with real-world designers or unverified artisan wage claims.',
    mitigationInDemo: 'Explicit academic non-affiliation disclaimer on About & Policies; white-label Brand Switcher supported.',
    preLaunchAction: 'Secure written supplier agreements and verify artisan wage/workshop standards.',
  },
];

export const PART_F_GROWTH_PLAN: GrowthMilestone[] = [
  {
    horizon: 'Months 1–3',
    milestone: 'Legal & Policy Sign-Off + Lahore Studio Pilot Launch',
    owner: 'Founding Operations & Legal Advisor',
    costEstimateNote: 'To be estimated: legal counsel retainer, payment gateway onboarding, initial muslin packaging print run.',
    measurableTarget: '100% policy compliance sign-off; 25 pilot RTW/MTO orders fulfilled with <5% alteration rate.',
  },
  {
    horizon: 'Months 4–6',
    milestone: 'B2B Boutique Onboarding (Lahore, Islamabad, Karachi)',
    owner: 'Trade & Merchandising Lead',
    costEstimateNote: 'To be estimated: physical sample trunks, lookbook printing, trade travel.',
    measurableTarget: 'Onboard 8 multi-brand stockists; 35% sample-to-reorder conversion rate.',
  },
  {
    horizon: 'Months 7–9',
    milestone: 'UK & North America Diaspora Custom Studio Expansion',
    owner: 'Digital Growth & Client Concierge',
    costEstimateNote: 'To be estimated: international DHL/FedEx commercial rates, video-fitting booking tool.',
    measurableTarget: '15% of MTO revenue from international diaspora; <48h enquiry response SLA.',
  },
  {
    horizon: 'Months 10–12',
    milestone: 'Seasonal Capsule Scaling & Analytics-Led Merchandising',
    owner: 'E-Commerce & Production Leads',
    costEstimateNote: 'To be estimated: photography shoots replacing placeholder atelier plates, ERP inventory sync.',
    measurableTarget: 'Achieve >= 3.0% B2C checkout conversion and >= 4.0x blended ROAS on seasonal campaigns.',
  },
];

export const DELIVERABLES_CHECKLIST: DeliverableItem[] = [
  {
    deliverable: 'Group Report',
    specification: '3,000–4,000 words covering Strategy (Part A), 7Ps (Part C), Journeys (Part D), Analytics (Part E), and Ethics/Roadmap (Part F).',
    notes: 'Reference observed competitor date (18 December 2026) and keep simulated vs live observed data clearly separated.',
  },
  {
    deliverable: 'Analytics Appendix',
    specification: 'Exported JSON/CSV session pack + formula verification (Conversion Rate, AOV, Cart Abandonment, CAC, ROAS).',
    notes: 'Use the Export JSON / Export CSV buttons in Part E of this page.',
  },
  {
    deliverable: 'Live Presentation & Q&A',
    specification: '15-minute structured team presentation + 5-minute Q&A walkthrough of the live prototype.',
    notes: 'Demonstrate RTW purchase, Custom Studio measurement flow, B2B Trade Quote, and Live Analytics.',
  },
  {
    deliverable: 'Individual Reflections & AI Declaration',
    specification: '500–800 words per team member + mandatory AI-use declaration detailing tools, prompts, and verification.',
    notes: 'Complete Part F Evaluation Log with genuine team observations—never fabricate reflection outcomes.',
  },
];

export const IMAGE_ASSET_MANIFEST: ImageAssetRecord[] = [
  // 14 Nano Banana generated .jpgs
  { path: '/images/hero-wedding.jpg', assetType: 'Nano Banana (.jpg)', usage: 'Home editorial hero banner', status: 'Active in public/images/' },
  { path: '/images/hero-kraftor.jpg', assetType: 'Nano Banana (.jpg)', usage: 'KRAFTOR Menswear collection hero', status: 'Active in public/images/' },
  { path: '/images/hero-elaf.jpg', assetType: 'Nano Banana (.jpg)', usage: 'ELAF Bridal & Womenswear collection hero', status: 'Active in public/images/' },
  { path: '/images/products/k-m01.jpg', assetType: 'Nano Banana (.jpg)', usage: 'K-M01 Ivory Heritage Sherwani', status: 'Active in public/images/' },
  { path: '/images/products/k-m02.jpg', assetType: 'Nano Banana (.jpg)', usage: 'K-M02 Midnight Groom Sherwani', status: 'Active in public/images/' },
  { path: '/images/products/k-m03.jpg', assetType: 'Nano Banana (.jpg)', usage: 'K-M03 Walnut Prince Jacket', status: 'Active in public/images/' },
  { path: '/images/products/k-m06.jpg', assetType: 'Nano Banana (.jpg)', usage: 'K-M06 Olive Tailored Blazer', status: 'Active in public/images/' },
  { path: '/images/products/k-m07.jpg', assetType: 'Nano Banana (.jpg)', usage: 'K-M07 Sandstone Waistcoat Set', status: 'Active in public/images/' },
  { path: '/images/products/k-m08.jpg', assetType: 'Nano Banana (.jpg)', usage: 'K-M08 Charcoal Pleated Trouser & Polo', status: 'Active in public/images/' },
  { path: '/images/products/e-w01.jpg', assetType: 'Nano Banana (.jpg)', usage: 'E-W01 Rose-Gold Bridal Lehenga', status: 'Active in public/images/' },
  { path: '/images/products/e-w02.jpg', assetType: 'Nano Banana (.jpg)', usage: 'E-W02 Ivory Organza Pishwas', status: 'Active in public/images/' },
  { path: '/images/products/e-w03.jpg', assetType: 'Nano Banana (.jpg)', usage: 'E-W03 Gulnaar Crimson Couture', status: 'Active in public/images/' },
  { path: '/images/products/e-w06.jpg', assetType: 'Nano Banana (.jpg)', usage: 'E-W06 Lilac Festive Suit', status: 'Active in public/images/' },
  { path: '/images/products/e-w07.jpg', assetType: 'Nano Banana (.jpg)', usage: 'E-W07 Sage Silk Co-ord', status: 'Active in public/images/' },
  // 12 Editorial .svg atelier plates
  { path: '/images/products/k-m04.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'K-M04 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/k-m05.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'K-M05 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/k-m09.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'K-M09 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/k-m10.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'K-M10 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/e-w04.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'E-W04 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/e-w05.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'E-W05 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/e-w08.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'E-W08 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/e-w09.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'E-W09 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/products/e-w10.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'E-W10 product plate (ready for studio photo replacement)', status: 'Active in public/images/' },
  { path: '/images/craft-tailoring.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'Tailoring craft story plate', status: 'Active in public/images/' },
  { path: '/images/craft-embroidery.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'Zardozi & resham embroidery plate', status: 'Active in public/images/' },
  { path: '/images/craft-studio.svg', assetType: 'Editorial Atelier Plate (.svg)', usage: 'Custom Studio atelier plate', status: 'Active in public/images/' },
];
