export type PolicySlug =
  | 'shipping-delivery'
  | 'returns-exchanges'
  | 'custom-order'
  | 'privacy-notice'
  | 'terms-of-service'
  | 'payment-information'
  | 'accessibility'
  | 'sustainability';

export interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface PolicyDocument {
  slug: PolicySlug;
  title: string;
  shortTitle: string;
  category: 'Fulfilment & Orders' | 'Legal & Privacy' | 'Standards & Care';
  statusBadge: string;
  lastUpdated: string;
  summary: string;
  sections: PolicySection[];
}

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    slug: 'shipping-delivery',
    title: 'Shipping & Delivery',
    shortTitle: 'Shipping & Delivery',
    category: 'Fulfilment & Orders',
    statusBadge: 'Academic Demo — Proposed Estimates',
    lastUpdated: '18 December 2026',
    summary:
      'Estimated dispatch windows for Ready-to-Wear (RTW) garments, production timelines for Made-to-Order (MTO) tailoring, domestic Pakistan coverage, and Lahore studio collection.',
    sections: [
      {
        heading: 'Ready-to-Wear (RTW) Dispatch',
        paragraphs: [
          'In-stock Ready-to-Wear pieces across KRAFTOR Menswear and ELAF Bridal & Womenswear are estimated to dispatch within 2–4 working days after order confirmation and quality inspection.',
          'Standard domestic delivery within Pakistan carries a flat estimated charge of PKR 350 for RTW orders. Express or insured bridal courier arrangements are quoted separately if requested.',
        ],
        bullets: [
          'Estimated courier transit (Lahore, Islamabad, Karachi): 2–3 working days post-dispatch.',
          'Estimated courier transit (regional cities & towns across Pakistan): 3–6 working days post-dispatch.',
          'All delivery windows are estimates and exclude public holidays and peak Eid or winter wedding rush periods.',
        ],
      },
      {
        heading: 'Made-to-Order (MTO) & Custom Studio Production',
        paragraphs: [
          'Bespoke sherwanis, hand-worked bridal couture, and Custom Studio garments are cut and embroidered to individual specifications. Estimated production takes 4–8 weeks from measurement confirmation and design approval.',
          'Where a customer submits an urgent event date, the atelier reviews embroidery density and workshop capacity before confirming whether an expedited timeline is feasible.',
        ],
        bullets: [
          'Estimated MTO tailoring & festive pret: 4–6 weeks.',
          'Estimated hand-worked bridal couture & heavy zardozi: 6–8 weeks.',
          'Courier transit time applies after final atelier quality inspection.',
        ],
      },
      {
        heading: 'Studio Collection (Lahore)',
        paragraphs: [
          'Customers may select Atelier Pickup (Lahore) during checkout to collect finished garments in person at zero shipping charge. In a live launch, collection appointments would allow an on-site fit check prior to handover.',
        ],
      },
      {
        heading: 'Delays & Force Majeure',
        paragraphs: [
          'All timelines stated on this demonstration site are estimates rather than guaranteed delivery dates. Weather disruptions, courier backlogs, or specialist hand-embroidery delays would be communicated proactively with revised estimates.',
        ],
        callout: {
          title: 'Demo Notice',
          body: 'No real shipments or courier bookings are created by this student demonstration.',
        },
      },
    ],
  },
  {
    slug: 'returns-exchanges',
    title: 'Returns & Exchanges',
    shortTitle: 'Returns & Exchanges',
    category: 'Fulfilment & Orders',
    statusBadge: 'Academic Draft — Review Consumer Rights',
    lastUpdated: '18 December 2026',
    summary:
      'Proposed 14-day return window for unworn standard Ready-to-Wear items, exclusions for custom-measured garments, wrong or damaged item resolution, and alteration support.',
    sections: [
      {
        heading: 'Standard Ready-to-Wear (14-Day Proposed Window)',
        paragraphs: [
          'Under the proposed operating model, unworn, unwashed standard Ready-to-Wear garments with original tags, protective packaging, and garment bags intact may be requested for exchange or return within 14 days of delivery.',
          'Items showing signs of wear, perfume, makeup transfer, or home alteration cannot be accepted for standard return.',
        ],
      },
      {
        heading: 'Custom Studio & Made-to-Order Garments',
        paragraphs: [
          'Because Made-to-Order and Custom Studio garments are cut to personal measurements, selected fabrics, and approved embroidery tiers, they are excluded from change-of-mind returns once cutting has commenced.',
          'If a custom garment arrives with a workmanship defect, incorrect specification against the approved order sheet, or transit damage, the atelier covers inspection and rectification.',
        ],
      },
      {
        heading: 'Fit Review & Alteration Options',
        paragraphs: [
          'For minor fit adjustments (such as sleeve length, waist suppression, or trouser hem), the proposed service includes one complimentary atelier alteration review within 14 days of handover for local studio clients, or guided local tailoring credit options where applicable.',
        ],
      },
      {
        heading: 'Wrong or Damaged Items',
        paragraphs: [
          'If an incorrect SKU, size, or transit-damaged parcel is received, customers are asked to report the issue within 48 hours of delivery with order reference and photographs so a replacement or repair can be arranged.',
        ],
        callout: {
          title: 'Pre-Launch Legal Check',
          body: 'Before any real commercial launch, this draft policy must be reviewed against applicable Pakistani consumer protection statutes and, where serving international clients, UK/EU distance-selling rights.',
        },
      },
    ],
  },
  {
    slug: 'custom-order',
    title: 'Custom Order & Bespoke Policy',
    shortTitle: 'Custom Orders',
    category: 'Fulfilment & Orders',
    statusBadge: 'Academic Draft',
    lastUpdated: '18 December 2026',
    summary:
      'Step-by-step governance for Custom Studio commissions: measurement confirmation, design approval, production start, permitted changes, cancellations, and fit resolution.',
    sections: [
      {
        heading: '1. Measurement Confirmation & Explicit Approval',
        paragraphs: [
          'Custom Studio orders require either verified standard sizing with garment-length notes or a complete measurement profile in inches or centimetres.',
          'No fabric is cut until the customer explicitly confirms the final specification summary (garment silhouette, fabric base, colourway, embroidery tier, and event date) before production starts.',
        ],
      },
      {
        heading: '2. Production Start & Specification Changes',
        paragraphs: [
          'Minor adjustments to measurements or neckline/sleeve notes may be requested within 48 hours of order placement, prior to pattern drafting and fabric cutting.',
          'Once pattern cutting or hand-embroidery tracing begins, changes to fabric, colour, or embroidery density may incur additional material costs and extend the estimated 4–8 week timeline.',
        ],
      },
      {
        heading: '3. Cancellations',
        paragraphs: [
          'A custom commission may be cancelled without penalty before fabric cutting begins. After cutting or embroidery has started, a live commercial atelier would deduct documented material and artisan hours incurred to date.',
        ],
      },
      {
        heading: '4. Fit Resolution',
        paragraphs: [
          'Every bespoke garment is constructed with internal seam allowances (typically 1.5–2 inches) to permit future letting-out or taking-in. If finished dimensions deviate from the approved measurement sheet, the atelier rectifies the garment at no cost.',
        ],
      },
    ],
  },
  {
    slug: 'privacy-notice',
    title: 'Privacy Notice (Draft)',
    shortTitle: 'Privacy Notice',
    category: 'Legal & Privacy',
    statusBadge: 'Academic Demo — Zero Real Data Collected',
    lastUpdated: '18 December 2026',
    summary:
      'Transparent overview of what personal data a live version of Maison K&E would collect, why it is needed, retention principles, and confirmation that this student demo collects no real personal data.',
    sections: [
      {
        heading: 'Student Demonstration Data Boundary',
        paragraphs: [
          'This website is an academic demonstration. It does not transmit form submissions, customer names, addresses, or body measurements to any external server or database.',
          'Basket items, demo orders, trade quotes, and session click counts are stored solely in your browser’s localStorage so you can test the e-commerce flow. You may clear them at any time via browser storage or the Project Insights reset button.',
          'No real customer measurements are collected or stored for analytics.',
        ],
        callout: {
          title: 'Use Fictional Details Only',
          body: 'When testing checkout, Custom Studio, or Contact forms in this demo, please enter fictional names, addresses, and sample measurements.',
        },
      },
      {
        heading: 'What a Live Storefront Would Collect & Why',
        paragraphs: [
          'In an operational launch, Maison K&E would collect only data necessary to fulfil orders and respond to enquiries:',
        ],
        bullets: [
          'Order & Contact Details: Name, email, phone number, and delivery address to process purchases, dispatch parcels, and send order updates.',
          'Garment Specifications: Optional tailoring measurements solely to cut and alter Made-to-Order garments requested by the customer.',
          'Trade Account Details: Business name, buyer contact, and city for B2B wholesale quoting and VAT/tax invoicing.',
        ],
      },
      {
        heading: 'Retention, Recipients & Data Requests',
        paragraphs: [
          'In a live deployment, order records would be retained only for statutory accounting periods and active warranty/alteration support, and shared strictly with contracted courier partners and payment processors.',
          'Customers would be able to request access, correction, or deletion of their data via the studio privacy contact (demonstrated as studio-demo@maison-ke.example).',
        ],
      },
      {
        heading: 'Regulatory Review Required Before Launch',
        paragraphs: [
          'Before any real commercial deployment, this draft privacy notice must be reviewed with an academic supervisor and qualified legal counsel against applicable Pakistani data protection requirements and UK GDPR principles (if serving UK-based diaspora clients).',
        ],
      },
    ],
  },
  {
    slug: 'terms-of-service',
    title: 'Terms of Service (Draft)',
    shortTitle: 'Terms of Service',
    category: 'Legal & Privacy',
    statusBadge: 'DRAFT — Requires Legal Review',
    lastUpdated: '18 December 2026',
    summary:
      'Draft commercial terms outlining academic demonstration status, pricing in PKR, stock availability, quote versus accepted order distinction, and complaint handling.',
    sections: [
      {
        heading: '1. Academic Demonstration Status',
        paragraphs: [
          'DRAFT: This document is an academic prototype prepared for coursework evaluation and requires formal legal review before any real commercial use.',
          'Maison K&E, KRAFTOR Menswear, and ELAF Bridal & Womenswear are presented here as a student e-commerce concept. No binding contracts of sale are formed through this website.',
        ],
      },
      {
        heading: '2. Pricing & Availability',
        paragraphs: [
          'All listed prices are expressed in Pakistani Rupees (PKR). Ready-to-Wear stock indicators reflect simulated inventory for demonstration purposes.',
          'Couture pieces marked "Price on Quote" require an individual fabric and embroidery consultation before a binding quotation is issued.',
        ],
      },
      {
        heading: '3. Quote vs Accepted Order',
        paragraphs: [
          'Submission of a B2B Trade Quote or Custom Studio enquiry constitutes an invitation to quote rather than an accepted order. An order in a live store would become binding only upon written confirmation and cleared deposit/payment.',
        ],
      },
      {
        heading: '4. Complaints & Dispute Resolution',
        paragraphs: [
          'Under the proposed governance model, customer or trade complaints are logged via the dedicated Complaints route on the Contact page and reviewed within 2 working days.',
        ],
      },
    ],
  },
  {
    slug: 'payment-information',
    title: 'Payment Information (Demo)',
    shortTitle: 'Payment Information',
    category: 'Legal & Privacy',
    statusBadge: 'Demo Payment Only — Zero Real Funds',
    lastUpdated: '18 December 2026',
    summary:
      'Clarification of the simulated Demo Payment flow used at checkout, confirming that no real card details, bank transfers, or funds are collected.',
    sections: [
      {
        heading: 'How Demo Payment Works',
        paragraphs: [
          'Checkout on Maison K&E uses a single "Demo Payment" confirmation step. Clicking "Place Demo Order" generates a local order reference (e.g. MKE-ORD-2026-XXXX) in your browser so you can inspect the order confirmation and tracking timeline.',
          'No credit card numbers, debit card details, IBANs, JazzCash/Easypaisa credentials, or real funds are requested or processed anywhere on this site.',
        ],
      },
      {
        heading: 'Proposed Live Payment Architecture',
        paragraphs: [
          'For a real Pakistani luxury & diaspora launch, the proposed checkout would integrate PCI-DSS compliant local and international gateways (such as card processing, bank transfer verification, and Cash on Delivery for eligible RTW orders), with a 50% deposit structure for Made-to-Order couture.',
        ],
      },
    ],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility Statement',
    shortTitle: 'Accessibility',
    category: 'Standards & Care',
    statusBadge: 'WCAG-Aligned Intent',
    lastUpdated: '18 December 2026',
    summary:
      'Our commitment to inclusive digital design: keyboard navigation, zoom resilience, reduced-motion respect, descriptive alt text, and accessible assistance.',
    sections: [
      {
        heading: 'Inclusive Design Intent',
        paragraphs: [
          'Maison K&E is designed to remain legible, navigable, and usable across desktop, tablet, and mobile devices, including for visitors using keyboard-only navigation, screen readers, or browser zoom.',
        ],
        bullets: [
          'Keyboard & Focus States: Interactive controls, drawers, tabs, and form fields provide visible focus outlines.',
          'Zoom & Readability: Prose is constrained below 80 characters per line with high-contrast ink (#24221F) on warm ivory (#F7F2E9).',
          'Reduced Motion: Transitions respect user reduced-motion preferences and avoid distracting auto-playing carousels.',
          'Alt Text & Form Labels: Product imagery carries descriptive alternative text and all inputs use explicit associated labels.',
        ],
      },
      {
        heading: 'Assistance Contact Route',
        paragraphs: [
          'If you encounter an accessibility barrier while reviewing this academic demonstration, please note it via the Contact page using the Sizing Help or Order Support topic tabs.',
        ],
      },
    ],
  },
  {
    slug: 'sustainability',
    title: 'Sustainability & Craft Ethics',
    shortTitle: 'Sustainability',
    category: 'Standards & Care',
    statusBadge: 'Honest Craft Principles',
    lastUpdated: '18 December 2026',
    summary:
      'How Made-to-Order production reduces unsold overstock, how fabric remnants are managed, packaging choices, and our commitment to truthful supplier claims.',
    sections: [
      {
        heading: 'Made-to-Order Overstock Reduction',
        paragraphs: [
          'Traditional seasonal fashion generates substantial unsold inventory. By anchoring bridal couture, sherwanis, and custom tailoring in a Made-to-Order model—supplemented by small-batch Ready-to-Wear runs—production is matched directly to confirmed demand.',
        ],
      },
      {
        heading: 'Fabric Remnants & Breathable Packaging',
        paragraphs: [
          'Cutting room offcuts of raw silk, jamawar, and organza are sorted for use in internal piping, pocket squares, potli linings, and sample swatches rather than immediate disposal.',
          'Garments are intended to ship in reusable breathable muslin garment bags and recyclable rigid boxes rather than single-use plastic sleeves.',
        ],
      },
      {
        heading: 'Truthful & Verifiable Claims',
        paragraphs: [
          'In line with responsible marketing standards, Maison K&E avoids vague "100% eco-friendly" or unverified "zero-impact" claims. Any future environmental or artisan wage certification in a live launch would be published only when backed by verifiable mill or workshop documentation.',
        ],
      },
    ],
  },
];

export interface ContactFaqItem {
  id: string;
  category: 'Sizing' | 'Delivery' | 'Custom Orders' | 'Returns' | 'Trade Quantities';
  question: string;
  answer: string;
}

export const CONTACT_FAQS: ContactFaqItem[] = [
  {
    id: 'faq-sizing-1',
    category: 'Sizing',
    question: 'How do I choose between standard RTW sizing and Custom Studio?',
    answer:
      'If your measurements align closely with our XS–XXL size chart (accessible from any product page), Ready-to-Wear offers faster 2–4 working day dispatch. Choose Custom Studio if you need tailored shoulder, sleeve, or length proportions or are ordering for a wedding event.',
  },
  {
    id: 'faq-sizing-2',
    category: 'Sizing',
    question: 'Are garment measurements listed in inches or centimetres?',
    answer:
      'Our Custom Studio supports both inches (in) and centimetres (cm) with live unit switching, and standard size charts display chest, waist, shoulder, and garment length.',
  },
  {
    id: 'faq-delivery-1',
    category: 'Delivery',
    question: 'What are the estimated delivery timelines and charges?',
    answer:
      'Standard Ready-to-Wear orders within Pakistan carry an estimated PKR 350 delivery fee and dispatch in an estimated 2–4 working days. Made-to-Order garments take an estimated 4–8 weeks depending on embroidery complexity. Studio collection in Lahore is free.',
  },
  {
    id: 'faq-custom-1',
    category: 'Custom Orders',
    question: 'Can I modify my fabric or measurements after placing a Custom Studio order?',
    answer:
      'In our proposed workflow, minor measurement or styling adjustments are accepted within 48 hours of order placement before cutting begins. Production starts only after explicit specification approval.',
  },
  {
    id: 'faq-returns-1',
    category: 'Returns',
    question: 'What is the return policy for Ready-to-Wear versus bridal couture?',
    answer:
      'Unworn standard RTW pieces with tags intact have a proposed 14-day return or exchange window. Custom-measured and Made-to-Order pieces are non-returnable for change of mind once cut, though workmanship defects or measurement discrepancies are rectified by the atelier.',
  },
  {
    id: 'faq-trade-1',
    category: 'Trade Quantities',
    question: 'What are the minimum order quantities and tier discounts for B2B Trade?',
    answer:
      'Boutiques and stockists can build mixed size-run quotes on the Trade Orders page. Tiered trade pricing scales by total unit volume (starting from 10+ units) with a 20% trade tier illustrated on 20+ unit sample assortments.',
  },
];
