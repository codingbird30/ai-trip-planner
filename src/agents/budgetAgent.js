// Budget Agent
// Estimates trip cost breakdown and total.

export function budgetAgent({ days, budget, style }) {
  const perDayRates = {
    Low: { stay: 1500, food: 600, transport: 400, activities: 500 },
    Medium: { stay: 4000, food: 1500, transport: 1000, activities: 1500 },
    High: { stay: 10000, food: 3500, transport: 2500, activities: 4000 },
  };

  const styleMultiplier = { Relaxed: 1.0, Adventure: 1.15, Cultural: 1.05 };
  const rates = perDayRates[budget] || perDayRates.Medium;
  const mult = styleMultiplier[style] || 1;

  const breakdown = {
    stay: Math.round(rates.stay * days * mult),
    food: Math.round(rates.food * days * mult),
    transport: Math.round(rates.transport * days * mult),
    activities: Math.round(rates.activities * days * mult),
  };

  const total = Object.values(breakdown).reduce((a, b) => a + b, 0);

  return { breakdown, total, currency: '₹' };
}
