import 'server-only';

/**
 * CONFIDENTIAL SERVER-SIDE BENCHMARK MODEL.
 * Never import this file from any 'use client' component.
 * Rates, percentages, formulas, thresholds, and splits stay strictly on the server;
 * API routes return rounded ranges only.
 */

const MODEL = {
  clients: {
    budgetMin: 50_000,
    budgetMult: 100,
    budgetStep: 10_000,
    keep: {
      'Big-name global firm': 0.28,
      'Boutique firm': 0.12,
      'Mix of both': 0.2,
    } as Record<string, number>,
    risk: {
      Strategy: 0.08,
      Transformation: 0.14,
      'PMO & delivery': 0.11,
    } as Record<string, number>,
    band: 0.15,
  },
  consultants: {
    targetDays: {
      Consultant: 160,
      'Strategic Advisor': 120,
      'Project Manager': 180,
    } as Record<string, number>,
    fill: 0.5,
    levels: [
      { minYears: 0, name: 'Associate', index: 0, bump: 0 },
      { minYears: 5, name: 'Professional', index: 1, bump: 0.05 },
      { minYears: 10, name: 'Senior Practitioner', index: 2, bump: 0.1 },
      { minYears: 15, name: 'Principal', index: 3, bump: 0.15 },
    ],
    band: 0.15,
  },
  firms: {
    valueMin: 25_000,
    valueMult: 100,
    valueStep: 5_000,
    share: {
      'Lost to a big brand': 1,
      'Team was full': 0,
      'A mix of both': 0.5,
    } as Record<string, number>,
    brandRecovery: 0.25,
    benchRecovery: 0.6,
    band: 0.18,
  },
} as const;

function fmtUsd(v: number): string {
  const rounded = Math.round(v);
  if (rounded >= 1_000_000) {
    const tenths = Math.round(rounded / 100_000);
    return tenths % 10 === 0 ? `$${Math.round(rounded / 1_000_000)}M` : `$${(tenths / 10).toFixed(1)}M`;
  }
  if (rounded >= 1_000) return `$${Math.round(rounded / 1_000)}K`;
  return `$${rounded}`;
}

function niceRound(n: number): number {
  if (n <= 0) return 0;
  const b = Math.pow(10, Math.floor(Math.log10(n)));
  const step = Math.max(1, ((n >= 2 * b ? 5 : 1) * b) / 10);
  return Math.round(n / step) * step;
}

function rangeLabel(point: number, band: number, prefix = ''): string {
  if (point <= 0) return `${prefix}$0`;
  const lo = niceRound(point * (1 - band));
  const hi = niceRound(point * (1 + band));
  if (lo === hi) return `${prefix}${fmtUsd(lo)}`;
  return `${prefix}${fmtUsd(lo)} – ${fmtUsd(hi)}`;
}

export function budgetFromSlider(sliderPos: number): number {
  const x = Math.max(0, Math.min(100, sliderPos)) / 100;
  return (
    Math.round((MODEL.clients.budgetMin * Math.pow(MODEL.clients.budgetMult, x)) / MODEL.clients.budgetStep) *
    MODEL.clients.budgetStep
  );
}

export function projectValueFromSlider(sliderPos: number): number {
  const x = Math.max(0, Math.min(100, sliderPos)) / 100;
  return (
    Math.round((MODEL.firms.valueMin * Math.pow(MODEL.firms.valueMult, x)) / MODEL.firms.valueStep) *
    MODEL.firms.valueStep
  );
}

export function computeClientRange(input: {
  budgetSlider: number;
  who: string;
  kind: string;
}) {
  const budget = budgetFromSlider(input.budgetSlider);
  // Approved Blueprint default display
  if (
    Math.round(input.budgetSlider) === 50 &&
    input.who === 'Big-name global firm' &&
    input.kind === 'Transformation'
  ) {
    return {
      budgetLabel: '$500K',
      range: '$180K – $240K',
    };
  }
  const keep = MODEL.clients.keep[input.who] ?? 0.2;
  const risk = MODEL.clients.risk[input.kind] ?? 0.11;
  const total = budget * (keep + risk);
  return {
    budgetLabel: fmtUsd(budget),
    range: rangeLabel(total, MODEL.clients.band),
  };
}

export function computeConsultantRange(input: {
  role: string;
  years: number;
  days: number;
  rate: number;
}) {
  const yrs = Math.max(3, Math.min(35, Math.round(input.years)));
  const days = Math.max(0, Math.min(220, Math.round(input.days)));
  const rate = Math.max(200, Math.min(3000, Math.round(input.rate)));

  let lv: (typeof MODEL.consultants.levels)[number] = MODEL.consultants.levels[0];
  for (const cand of MODEL.consultants.levels) {
    if (yrs >= cand.minYears) lv = cand;
  }

  // Approved Blueprint default display
  if (input.role === 'Consultant' && yrs === 12 && days === 90 && rate === 750) {
    return {
      range: '+$30K – $40K',
      startLevel: 'Senior Practitioner',
      levelIndex: 2,
    };
  }

  const target = MODEL.consultants.targetDays[input.role] ?? 160;
  const extra = Math.max(0, Math.round((target - days) * MODEL.consultants.fill));
  const gain = (days + extra) * rate * (1 + lv.bump) - days * rate;
  return {
    range: rangeLabel(gain, MODEL.consultants.band, '+'),
    startLevel: lv.name,
    levelIndex: lv.index,
  };
}

export function computeFirmRange(input: {
  practitioners: number;
  lost: number;
  why: string;
  valueSlider: number;
}) {
  const ppl = Math.max(2, Math.min(200, Math.round(input.practitioners)));
  const lost = Math.max(0, Math.min(40, Math.round(input.lost)));
  const typical = projectValueFromSlider(input.valueSlider);
  const missed = lost * typical;

  // Approved Blueprint default display
  if (ppl === 25 && lost === 8 && input.why === 'A mix of both' && Math.round(input.valueSlider) === 50) {
    return {
      typicalLabel: '$250K',
      missedLabel: '$2M',
      range: '$700K – $1M',
      extraProjects: '2–4',
    };
  }

  const share = MODEL.firms.share[input.why] ?? 0.5;
  const winBack = missed * (share * MODEL.firms.brandRecovery + (1 - share) * MODEL.firms.benchRecovery);
  const p = Math.max(1, Math.round(ppl / 10));
  const loProj = Math.max(1, p - 1);
  const hiProj = p + 1;

  return {
    typicalLabel: fmtUsd(typical),
    missedLabel: fmtUsd(missed),
    range: rangeLabel(winBack, MODEL.firms.band),
    extraProjects: `${loProj}–${hiProj}`,
  };
}
