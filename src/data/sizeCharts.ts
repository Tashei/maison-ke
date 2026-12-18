export type MeasurementUnit = 'in' | 'cm';

export interface MenSizeRow {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  chestIn: number;
  waistIn: number;
  shoulderIn: number;
  sleeveIn: number;
}

export interface WomenSizeRow {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  bustIn: number;
  waistIn: number;
  hipIn: number;
  shoulderIn: number;
}

export const MENS_SIZE_CHART: MenSizeRow[] = [
  { size: 'XS', chestIn: 34, waistIn: 28, shoulderIn: 15, sleeveIn: 23.5 },
  { size: 'S', chestIn: 36, waistIn: 30, shoulderIn: 16, sleeveIn: 24 },
  { size: 'M', chestIn: 39, waistIn: 33, shoulderIn: 17, sleeveIn: 24.5 },
  { size: 'L', chestIn: 42, waistIn: 36, shoulderIn: 18, sleeveIn: 25 },
  { size: 'XL', chestIn: 45, waistIn: 39, shoulderIn: 19, sleeveIn: 25.5 },
  { size: 'XXL', chestIn: 48, waistIn: 42, shoulderIn: 20, sleeveIn: 26 },
];

export const WOMENS_SIZE_CHART: WomenSizeRow[] = [
  { size: 'XS', bustIn: 32, waistIn: 25, hipIn: 35, shoulderIn: 13.5 },
  { size: 'S', bustIn: 34, waistIn: 27, hipIn: 37, shoulderIn: 14 },
  { size: 'M', bustIn: 36, waistIn: 29, hipIn: 39, shoulderIn: 14.5 },
  { size: 'L', bustIn: 39, waistIn: 32, hipIn: 42, shoulderIn: 15 },
  { size: 'XL', bustIn: 42, waistIn: 35, hipIn: 45, shoulderIn: 15.5 },
  { size: 'XXL', bustIn: 45, waistIn: 38, hipIn: 48, shoulderIn: 16 },
];

export function toCm(inches: number): number {
  return Math.round(inches * 2.54 * 10) / 10;
}

export function toInches(cm: number): number {
  return Math.round((cm / 2.54) * 10) / 10;
}

export function formatMeasurement(inches: number, unit: MeasurementUnit): string {
  return unit === 'in' ? `${inches}"` : `${toCm(inches)} cm`;
}

export interface MeasurementRange {
  key: string;
  label: string;
  minIn: number;
  maxIn: number;
  placeholderIn: number;
  helpText: string;
}

export const MEASUREMENT_RANGES: Record<string, MeasurementRange> = {
  chest: {
    key: 'chest',
    label: 'Chest / Bust',
    minIn: 28,
    maxIn: 60,
    placeholderIn: 39,
    helpText: 'Measure around the fullest part of the chest or bust, keeping the tape level.',
  },
  waist: {
    key: 'waist',
    label: 'Natural Waist',
    minIn: 22,
    maxIn: 56,
    placeholderIn: 32,
    helpText: 'Measure around the narrowest part of your natural torso above the navel.',
  },
  hip: {
    key: 'hip',
    label: 'Fullest Hip',
    minIn: 30,
    maxIn: 64,
    placeholderIn: 40,
    helpText: 'Measure around the widest part of the seat with feet together.',
  },
  shoulder: {
    key: 'shoulder',
    label: 'Shoulder Width',
    minIn: 12.5,
    maxIn: 24,
    placeholderIn: 17,
    helpText: 'Measure straight across the upper back from one shoulder bone to the other.',
  },
  sleeve: {
    key: 'sleeve',
    label: 'Sleeve Length',
    minIn: 18,
    maxIn: 30,
    placeholderIn: 24.5,
    helpText: 'Measure from the shoulder seam down to the wrist bone with arm relaxed.',
  },
  garmentLength: {
    key: 'garmentLength',
    label: 'Garment / Kameez / Sherwani Length',
    minIn: 24,
    maxIn: 62,
    placeholderIn: 43,
    helpText: 'Measure from the high shoulder point straight down to the desired hem.',
  },
  inseam: {
    key: 'inseam',
    label: 'Trouser / Lehenga Length',
    minIn: 26,
    maxIn: 48,
    placeholderIn: 39,
    helpText: 'Measure from waist (for lehenga/shalwar) or inner thigh (for trousers) to ankle.',
  },
};

export const MEASURING_GUIDE_STEPS = [
  {
    title: 'Chest or Bust',
    instruction: 'Wrap the tape horizontally around the fullest point under the arms without pulling tight.',
  },
  {
    title: 'Natural Waist',
    instruction: 'Find the crease when bending slightly to one side; keep one finger of ease behind the tape.',
  },
  {
    title: 'Fullest Hip',
    instruction: 'Stand with heels together and measure across the widest circumference of the hip.',
  },
  {
    title: 'Shoulder & Sleeve',
    instruction: 'Measure across the top back between shoulder joints, then from shoulder point to wrist.',
  },
  {
    title: 'Length & Inseam',
    instruction: 'Stand upright in the heel height you plan to wear for bridal or formal hems.',
  },
];
