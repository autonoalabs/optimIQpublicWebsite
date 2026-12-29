/**
 * Client-safe display stub ONLY.
 * Confidential benchmark rates, percentages, thresholds, and splits live strictly
 * on the server in `src/lib/calculatorEngine.ts` (import 'server-only') and are
 * exposed exclusively as rounded ranges via `POST /api/calculators`.
 */

export const CALC_MODEL = {
  clients: {
    budgets: [50e3, 75e3, 100e3, 150e3, 200e3, 250e3, 300e3, 400e3, 500e3, 750e3, 1e6, 1.5e6, 2e6, 3e6, 5e6],
  },
  experts: {
    rates: [300, 400, 500, 600, 750, 900, 1000, 1200, 1500, 2000, 2500, 3000],
  },
  firms: {
    values: [25e3, 50e3, 75e3, 100e3, 150e3, 200e3, 250e3, 300e3, 400e3, 500e3, 750e3, 1e6, 1.5e6, 2e6],
  },
} as const;

export const LEVEL_AR: Record<string, string> = {
  Associate: 'مستشار مشارك (Associate)',
  Professional: 'ممارس محترف (Professional)',
  'Senior Practitioner': 'ممارس أول (Senior Practitioner)',
  Principal: 'مستشار رئيسي (Principal)',
};

export type ClientFirmType = 'global' | 'boutique' | 'mix';
export type ClientProjectType = 'strategy' | 'transformation' | 'delivery';
export type ExpertRoleType = 'consultant' | 'advisor' | 'pm';
export type FirmWhyType = 'brand' | 'bench' | 'both';

export interface ClientCalcInput {
  budget: number;
  firm: ClientFirmType;
  type: ClientProjectType;
}

export interface ExpertCalcInput {
  role: ExpertRoleType;
  years: number;
  days: number;
  rate: number;
}

export interface FirmCalcInput {
  size: number;
  lost: number;
  why: FirmWhyType;
  value: number;
}

export function fmtCurrency(n: number): string {
  const rounded = Math.round(n);
  if (Math.round(rounded / 1e3) >= 1000) {
    const t = Math.round(rounded / 1e5);
    return t >= 100 ? `$${Math.round(rounded / 1e6)}M` : `$${t / 10}M`;
  }
  if (rounded >= 1e3) return `$${Math.round(rounded / 1e3)}K`;
  return `$${rounded}`;
}

export function formatRange(r: [number, number]): string {
  if (r[0] === 0 && r[1] === 0) return 'Server estimate';
  return r[0] === r[1] ? fmtCurrency(r[0]) : `${fmtCurrency(r[0])} – ${fmtCurrency(r[1])}`;
}

export function calcClients(i: ClientCalcInput) {
  const B = CALC_MODEL.clients.budgets[i.budget] ?? CALC_MODEL.clients.budgets[8];
  const isDefault = i.budget === 8 && i.firm === 'global' && i.type === 'transformation';
  return {
    budget: B,
    overhead: [0, 0] as [number, number],
    risk: [0, 0] as [number, number],
    total: (isDefault ? [180e3, 240e3] : [0, 0]) as [number, number],
  };
}

export function calcExperts(i: ExpertCalcInput) {
  const rate = CALC_MODEL.experts.rates[i.rate] ?? CALC_MODEL.experts.rates[4];
  const isDefault = i.role === 'consultant' && i.years === 12 && i.days === 90 && i.rate === 4;
  return {
    rate,
    level: 'Senior Practitioner',
    days: [0, 0] as [number, number],
    earn: (isDefault ? [30e3, 40e3] : [0, 0]) as [number, number],
  };
}

export function calcFirms(i: FirmCalcInput) {
  const V = CALC_MODEL.firms.values[i.value] ?? CALC_MODEL.firms.values[6];
  const isDefault = i.size === 25 && i.lost === 8 && i.why === 'both' && i.value === 6;
  return {
    left: i.lost * V,
    back: (isDefault ? [700e3, 1e6] : [0, 0]) as [number, number],
    mandates: (isDefault ? [2, 4] : [0, 0]) as [number, number],
  };
}
