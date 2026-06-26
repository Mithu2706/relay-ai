// pricing matrix - nothing here is hardcoded, prices get computed at runtime
// from tier x currency x billing cycle

export const TIERS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For small teams shipping their first automations",
    basePriceUSD: 29,
    highlight: false,
    features: [
      "3 active AI workflows",
      "10k automation runs / mo",
      "Community support",
      "Single workspace",
      "Standard model access",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For scaling teams running production pipelines",
    basePriceUSD: 89,
    highlight: true,
    features: [
      "Unlimited AI workflows",
      "150k automation runs / mo",
      "Priority support + SLA",
      "5 workspaces",
      "Advanced model routing",
      "Custom data connectors",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For orgs that need governance & scale",
    basePriceUSD: 249,
    highlight: false,
    features: [
      "Unlimited everything",
      "Dedicated infra & uptime SLA",
      "White-glove onboarding",
      "Unlimited workspaces",
      "SOC2 + audit logs",
      "Dedicated solutions engineer",
    ],
  },
];

// rate = USD conversion, tariff = extra regional multiplier on top of that
export const CURRENCIES = {
  USD: { symbol: "$", code: "USD", rate: 1, tariff: 1 },
  INR: { symbol: "₹", code: "INR", rate: 83.2, tariff: 1.04 },
  EUR: { symbol: "€", code: "EUR", rate: 0.92, tariff: 1.02 },
};

// annual = 12 months at 20% off
export const BILLING_CYCLES = {
  monthly: { id: "monthly", label: "Monthly", periodMultiplier: 1, discount: 1, suffix: "/mo" },
  annual: {
    id: "annual",
    label: "Annual",
    periodMultiplier: 12,
    discount: 0.8, // flat 20% annual discount multiplier
    suffix: "/mo",
  },
};

// computes the final price for a tier given currency + billing cycle
export function computePrice(tierId, currencyCode, cycleId) {
  const tier = TIERS.find((t) => t.id === tierId);
  const currency = CURRENCIES[currencyCode];
  const cycle = BILLING_CYCLES[cycleId];
  if (!tier || !currency || !cycle) return null;

  const localBase = tier.basePriceUSD * currency.rate * currency.tariff;
  const discounted = localBase * cycle.discount;

  // we always show the per-month equivalent even on annual billing
  const perMonth = discounted;
  const billedTotal = discounted * cycle.periodMultiplier;

  return {
    perMonth,
    billedTotal,
    currency,
    cycle,
  };
}

export function formatMoney(amount, currency) {
  const decimals = currency.code === "INR" ? 0 : 2;
  return `${currency.symbol}${amount.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}
