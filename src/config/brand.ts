import { BrandKey, BrandMode } from '../types';

export interface SubBrandInfo {
  key: BrandKey;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  accentHex: string;
  secondaryHex: string;
}

export const BRAND_MODES: Record<
  BrandMode,
  {
    label: string;
    maisonName: string;
    kraftor: SubBrandInfo;
    elaf: SubBrandInfo;
  }
> = {
  'kraftor-elaf': {
    label: 'KRAFTOR & ELAF (Brief Demo)',
    maisonName: 'Maison K&E',
    kraftor: {
      key: 'kraftor',
      name: 'KRAFTOR Menswear',
      shortName: 'KRAFTOR',
      tagline: 'Structured tailoring, wedding sherwanis & expressive menswear',
      description:
        'Rooted in architectural shoulder lines, raw silk weaves, and modern Pakistani menswear proportions—from Baraat sherwanis to old-money blazers.',
      accentHex: '#5C4332',
      secondaryHex: '#4A5240',
    },
    elaf: {
      key: 'elaf',
      name: 'ELAF Bridal & Womenswear',
      shortName: 'ELAF',
      tagline: 'Heirloom bridal couture, formal ensembles & refined pret',
      description:
        'Hand-worked zardozi, organza pishwas silhouettes, and effortless festive pret crafted for Mehndi, Baraat, Walima, and everyday elegance.',
      accentHex: '#5A2230',
      secondaryHex: '#B87A7D',
    },
  },
  'white-label': {
    label: 'ATELIER ZAYN & NOORANI (White-Label)',
    maisonName: 'Maison Z&N',
    kraftor: {
      key: 'kraftor',
      name: 'ATELIER ZAYN Menswear',
      shortName: 'ATELIER ZAYN',
      tagline: 'Structured tailoring, wedding sherwanis & expressive menswear',
      description:
        'Rooted in architectural shoulder lines, raw silk weaves, and modern Pakistani menswear proportions—from Baraat sherwanis to old-money blazers.',
      accentHex: '#5C4332',
      secondaryHex: '#4A5240',
    },
    elaf: {
      key: 'elaf',
      name: 'NOORANI Bridal & Womenswear',
      shortName: 'NOORANI',
      tagline: 'Heirloom bridal couture, formal ensembles & refined pret',
      description:
        'Hand-worked zardozi, organza pishwas silhouettes, and effortless festive pret crafted for Mehndi, Baraat, Walima, and everyday elegance.',
      accentHex: '#5A2230',
      secondaryHex: '#B87A7D',
    },
  },
};

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
