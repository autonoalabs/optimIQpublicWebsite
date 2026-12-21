export const CALC_MODEL = {
  clients: {
    budgets: [50e3, 75e3, 100e3, 150e3, 200e3, 250e3, 300e3, 400e3, 500e3, 750e3, 1e6, 1.5e6, 2e6, 3e6, 5e6],
    keep: { global: 0.28, boutique: 0.12, mix: 0.20 },
    risk: { strategy: 0.08, transformation: 0.14, delivery: 0.11 },
  },
  experts: {
    rates: [300, 400, 500, 600, 750, 900, 1000, 1200, 1500, 2000, 2500, 3000],
    target: { consultant: 160, advisor: 120, pm: 180 },
    fill: 0.5,
    levels: [
      [0, 'Associate', 0],
      [5, 'Professional', 0.05],
      [10, 'Senior Practitioner', 0.10],
      [15, 'Principal', 0.15],
    ] as Array<[number, string, number]>,
  },
  firms: {
    values: [25e3, 50e3, 75e3, 100e3, 150e3, 200e3, 250e3, 300e3, 400e3, 500e3, 750e3, 1e6, 1.5e6, 2e6],
    share: { brand: 1, bench: 0, both: 0.5 },
    a: 0.25,
    b: 0.60,
  },
  band: 0.15,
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

export function niceNumber(n: number): number {
  if (n <= 0) return 0;
  const b = Math.pow(10, Math.floor(Math.log10(n)));
  const p = Math.max(1, ((n >= 2 * b ? 5 : 1) * b) / 10);
  return Math.round(n / p) * p;
}

export function bandRange(p: number): [number, number] {
  return [niceNumber(p * (1 - CALC_MODEL.band)), niceNumber(p * (1 + CALC_MODEL.band))];
}

export function formatRange(r: [number, number]): string {
  return r[0] === r[1] ? fmtCurrency(r[0]) : `${fmtCurrency(r[0])} – ${fmtCurrency(r[1])}`;
}

export function calcClients(i: ClientCalcInput) {
  const B = CALC_MODEL.clients.budgets[i.budget] ?? CALC_MODEL.clients.budgets[8];
  const keep = B * CALC_MODEL.clients.keep[i.firm];
  const risk = B * CALC_MODEL.clients.risk[i.type];
  const r1 = bandRange(keep);
  const r2 = bandRange(risk);
  return {
    budget: B,
    overhead: r1,
    risk: r2,
    total: [r1[0] + r2[0], r1[1] + r2[1]] as [number, number],
  };
}

export function calcExperts(i: ExpertCalcInput) {
  const M = CALC_MODEL.experts;
  const rate = M.rates[i.rate] ?? M.rates[4];
  let lv = M.levels[0];
  for (const l of M.levels) {
    if (i.years >= l[0]) lv = l;
  }
  const extra = Math.max(0, Math.round((M.target[i.role] - i.days) * M.fill));
  const gain = (i.days + extra) * rate * (1 + lv[2]) - i.days * rate;
  const d: [number, number] =
    extra > 0
      ? [Math.max(5, Math.round((extra * 0.85) / 5) * 5), Math.round((extra * 1.15) / 5) * 5]
      : [0, 0];
  return {
    rate,
    level: lv[1],
    days: d,
    earn: bandRange(gain),
  };
}

export function calcFirms(i: FirmCalcInput) {
  const M = CALC_MODEL.firms;
  const V = M.values[i.value] ?? M.values[6];
  const s = M.share[i.why];
  const left = i.lost * V;
  const back = i.lost * V * (s * M.a + (1 - s) * M.b);
  const p = Math.max(1, Math.round(i.size / 10));
  return {
    left,
    back: bandRange(back),
    mandates: [Math.max(1, p - 1), p + 1] as [number, number],
  };
}
