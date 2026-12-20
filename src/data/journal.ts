export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  heroImage: string;
  heroAlt: string;
  body: string[];
  relatedSkus: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'coordinating-groom-and-bridal-palettes',
    title: 'Coordinating groom and bridal palettes across wedding events',
    category: 'Wedding Styling',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    excerpt:
      'How to pair KRAFTOR menswear tailoring with ELAF bridal couture across Mehndi, Baraat, and Walima without matching identically.',
    heroImage: '/images/hero-wedding.jpg',
    heroAlt:
      'Bride and groom in coordinated ivory and deep crimson ceremonial attire in an architectural courtyard',
    body: [
      'A well-styled wedding couple rarely wears the exact same colour. Instead, the strongest pairings rely on shared undertone and complementary contrast—allowing each silhouette to hold its own presence in photographs and in person.',
      'For daytime Nikah or Walima ceremonies, warm ivory raw silk on a structured KRAFTOR sherwani creates a calm architectural anchor alongside ELAF rose-gold or champagne pishwas silhouettes. Rather than duplicating metallic threadwork, echo a single tonal note—such as antique gold buttons or a muted rose pocket square.',
      'Evening Baraat celebrations welcome deeper saturation. When the bride wears crimson zardozi couture, a midnight navy or obsidian sherwani grounds the frame far more effectively than bright ivory, keeping attention on the hand-worked embroidery rather than competing for brightness.',
      'For Mehndi gatherings, texture does the heavy lifting. Pair walnut-brown prince jackets or muted sage waistcoats with mustard, marigold, or dusty-lilac festive ensembles so both outfits feel celebratory yet cohesive.',
    ],
    relatedSkus: ['K-M01', 'E-W02', 'K-M02', 'E-W03'],
  },
  {
    slug: 'body-measurements-versus-garment-ease',
    title: 'Understanding body measurements versus garment ease in tailoring',
    category: 'Fit & Tailoring',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    excerpt:
      'Why a 40-inch chest measurement never translates to a 40-inch sherwani—and how Custom Studio calculates breathing room.',
    heroImage: '/images/craft-tailoring.jpg',
    heroAlt:
      'Architectural tailoring plate illustrating shoulder slope, chest ease, and lapel balance',
    body: [
      'One of the most common sources of sizing anxiety in South Asian formalwear is confusing raw body measurements with finished garment dimensions. Your chest circumference measured over a light shirt is only the starting point.',
      'Every tailored silhouette requires intentional ease—the extra fabric allowance that lets you sit, raise your arms, and breathe comfortably while maintaining a clean line. A structured KRAFTOR sherwani worn over an inner kurta typically includes 2 to 2.5 inches of chest ease, whereas an unstructured linen-wool blazer may sit closer.',
      'Shoulder width is the one dimension that should match your frame precisely. Unlike waist seams, which can be let out or taken in during an alteration, an over-extended shoulder collapses at the sleeve head and cannot be corrected easily.',
      'When submitting measurements in Custom Studio, always measure snugly with a flexible tape over light clothing—never add your own extra inches. Our proposed atelier pattern-cutting process adds the calibrated ease appropriate for your chosen fabric weight and silhouette.',
    ],
    relatedSkus: ['K-M04', 'K-M03', 'E-W04', 'E-W05'],
  },
  {
    slug: 'caring-for-silk-velvet-and-zardozi',
    title: 'Storing and caring for silk, velvet, and zardozi embroidery',
    category: 'Garment Care',
    readTime: '4 min read',
    publishedDate: 'December 2026',
    excerpt:
      'Practical preservation habits for handloom raw silk, silk velvet, metallic dabka, and wool-blend tailoring between celebrations.',
    heroImage: '/images/craft-embroidery.svg',
    heroAlt:
      'Atelier embroidery plate detailing metallic zardozi, resham threadwork, and weave preservation',
    body: [
      'Heirloom bridal and ceremonial garments are exposed to perfume, humidity, and heavy folding long before they ever see a wardrobe. A few disciplined habits immediately after an event protect both delicate weaves and metallic threadwork.',
      'Never store embroidered silk or velvet in sealed plastic dry-cleaning covers. Plastic traps residual moisture, which accelerates oxidation on antique dabka, kora, and tilla motifs. Instead, air the garment in a shaded room for 24 hours after wear, then place it inside a breathable unbleached cotton or muslin garment bag.',
      'Heavy bridal lehengas and pishwas skirts should be folded flat with acid-free tissue paper tucked between embroidered layers rather than hung from thin straps, which stretches bias-cut silk seams over time.',
      'For KRAFTOR wool-blend blazers and raw-silk sherwanis, use wide-shouldered cedar or contoured wooden hangers to preserve the chest canvas and shoulder roll. Spot-steam lightly from the reverse side only—never press direct iron heat onto velvet pile or metallic zardozi.',
    ],
    relatedSkus: ['E-W01', 'E-W03', 'K-M01', 'K-M08'],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
