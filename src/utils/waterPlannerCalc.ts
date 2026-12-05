import type { SavedWaterPlan, WaterSourceEntry } from './userStore';

export const SQ_METERS_PER_ACRE = 4046.86; // Standard acre conversion (1 mm over 1 m² = 1 L)

// Validated FAO-56 approximate daily crop evapotranspiration (mm/day)
export const CROP_WATER_MM_PER_DAY: Record<string, { mmPerDay: number; refNote: string }> = {
  'Paddy (Rice)': { mmPerDay: 6.2, refNote: 'FAO-56 lowland paddy mid-season ET (~6.2 mm/day)' },
  Cotton: { mmPerDay: 4.5, refNote: 'FAO-56 cotton vegetative/bolling ET (~4.5 mm/day)' },
  Wheat: { mmPerDay: 3.8, refNote: 'FAO-56 wheat mid-season ET (~3.8 mm/day)' },
  Vegetables: { mmPerDay: 4.2, refNote: 'FAO-56 seasonal vegetables ET (~4.2 mm/day)' }
};

export const IRRIGATION_EFFICIENCY: Record<'flood' | 'sprinkler' | 'drip', { factor: number; label: string }> = {
  flood: { factor: 0.55, label: 'Flood / Open Furrow (55% efficiency)' },
  sprinkler: { factor: 0.75, label: 'Sprinkler (75% efficiency)' },
  drip: { factor: 0.9, label: 'Drip Irrigation (90% efficiency)' }
};

export function createDefaultWaterSources(): WaterSourceEntry[] {
  return [
    { id: 'borewell', label: 'Borewell / Tube well', selected: true, availableLiters: 45000 },
    { id: 'pond', label: 'Pond / Farm Tank', selected: true, availableLiters: 40000 },
    { id: 'canal', label: 'Canal Supply', selected: false, availableLiters: 0 },
    { id: 'rainwater', label: 'Rainwater Harvesting', selected: false, availableLiters: 0 },
    { id: 'other', label: 'Other Source', selected: false, availableLiters: 0 }
  ];
}

export interface WaterCalculationInput {
  crop: string;
  farmSizeAcres: number;
  irrigationMethod: 'flood' | 'sprinkler' | 'drip';
  sources: WaterSourceEntry[];
  expectedRainMm: number;
  soilMoisturePct: number;
  locationLabel: string;
}

export function calculateWaterBudget(input: WaterCalculationInput): Omit<SavedWaterPlan, 'id' | 'createdAt' | 'syncStatus'> {
  const areaAcres = Math.max(0.1, Number(input.farmSizeAcres) || 0.1);
  const cropSpec = CROP_WATER_MM_PER_DAY[input.crop] || CROP_WATER_MM_PER_DAY['Paddy (Rice)'];
  const effSpec = IRRIGATION_EFFICIENCY[input.irrigationMethod] || IRRIGATION_EFFICIENCY.drip;

  // Step 1: Pure crop net biological demand (7 days)
  // 1 mm rain/water over 1 m² = 1 Liter => 1 mm over 1 acre = 4,046.86 Liters
  const dailyBiologicalDemandLiters = cropSpec.mmPerDay * SQ_METERS_PER_ACRE * areaAcres;
  const weeklyBiologicalDemandLiters = dailyBiologicalDemandLiters * 7;

  // Step 2: Soil moisture modifier (only alters practical irrigation timing factor gently)
  const moistureNeedFactor =
    input.soilMoisturePct >= 70 ? 0.75 : input.soilMoisturePct < 30 ? 1.1 : 1.0;

  // Step 3: Gross water applied before rainfall credit (adjusted for irrigation efficiency)
  const weeklyCropDemandLiters = Math.round((weeklyBiologicalDemandLiters * moistureNeedFactor) / effSpec.factor);

  // Step 4: Effective rainfall (USDA SCS conservative ~65% effective coefficient accounting for runoff/deep percolation;
  // never assumes 100% of forecast rain is usable and never increases stored source water)
  const effectiveRainFactor = 0.65;
  const rawForecastRainLiters = Math.max(0, input.expectedRainMm) * SQ_METERS_PER_ACRE * areaAcres;
  const effectiveRainLiters = Math.min(
    weeklyCropDemandLiters,
    Math.round(rawForecastRainLiters * effectiveRainFactor)
  );

  // Step 5: Net irrigation water needed from farmer's selected water sources
  const netIrrigationNeededLiters = Math.max(0, weeklyCropDemandLiters - effectiveRainLiters);

  // Step 6: Sum ONLY checked/selected farmer water sources
  const totalSourceWaterLiters = Math.round(
    input.sources
      .filter((s) => s.selected)
      .reduce((sum, s) => sum + Math.max(0, Number(s.availableLiters) || 0), 0)
  );

  const surplusOrShortageLiters = totalSourceWaterLiters - netIrrigationNeededLiters;

  // Compare against conventional flood irrigation (55% efficiency) with zero rain scheduling
  const conventionalFloodWeekly = Math.round((weeklyBiologicalDemandLiters / 0.55));
  const waterSavedLiters = Math.max(0, conventionalFloodWeekly - netIrrigationNeededLiters);
  const electricitySavedKwh = Number((waterSavedLiters * 0.0003).toFixed(1));

  const dayMultipliers = [
    { day: 'Mon', m: 1.05, r: 0.1 },
    { day: 'Tue', m: 0.95, r: 0.15 },
    { day: 'Wed', m: 0.9, r: 0.25 },
    { day: 'Thu', m: 1.1, r: 0.1 },
    { day: 'Fri', m: 1.0, r: 0.15 },
    { day: 'Sat', m: 0.95, r: 0.15 },
    { day: 'Sun', m: 1.05, r: 0.1 }
  ];

  const baseDailyNeed = netIrrigationNeededLiters / 7;
  const baseDailyDemand = weeklyCropDemandLiters / 7;
  const dailySchedule = dayMultipliers.map((d) => ({
    day: d.day,
    water: Math.round(baseDailyNeed * d.m),
    demand: Math.round(baseDailyDemand * d.m),
    rainContrib: Math.round(effectiveRainLiters * d.r)
  }));

  return {
    crop: input.crop,
    farmSizeAcres: areaAcres,
    irrigationMethod: input.irrigationMethod,
    locationLabel: input.locationLabel || 'Your Farm',
    sources: input.sources.map((s) => ({ ...s })),
    totalSourceWaterLiters,
    expectedRainMm: Math.max(0, Number(input.expectedRainMm) || 0),
    effectiveRainLiters,
    weeklyCropDemandLiters,
    netIrrigationNeededLiters,
    surplusOrShortageLiters,
    waterSavedLiters,
    electricitySavedKwh,
    dailySchedule
  };
}
