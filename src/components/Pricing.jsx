import { useRef } from "react";
import { TIERS } from "../data/pricingMatrix";
import { createPriceStore } from "../data/priceStore";
import IsolatedPrice from "./IsolatedPrice";
import CurrencySwitcher from "./CurrencySwitcher";
import BillingToggle from "./BillingToggle";

export default function Pricing() {
  // Created once, lives for the lifetime of this section, never touches
  // React state. This is the single source of truth for currency + cycle.
  const storeRef = useRef(
    createPriceStore({ currencyCode: "USD", cycleId: "monthly" })
  );
  const store = storeRef.current;

  return (
    <section id="pricing" className="relative bg-noir py-24 sm:py-32" aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-forsythia">
            Pricing
          </p>
          <h2 id="pricing-heading" className="mt-3 text-3xl sm:text-4xl font-bold text-powder">
            Simple, transparent, scales with you
          </h2>
          <p className="mt-4 text-powder/60">
            Switch currencies and billing cycles instantly — every figure below
            is computed live from a single pricing matrix, never hardcoded.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <CurrencySwitcher store={store} />
          <BillingToggle store={store} />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col rounded-2xl border p-8 transition-transform duration-300 ease-in-out hover:-translate-y-1 ${
                tier.highlight
                  ? "border-forsythia/60 bg-nocturnal shadow-[0_0_60px_-15px_rgba(255,200,1,0.35)]"
                  : "border-powder/10 bg-noir/60"
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 right-8 rounded-full bg-forsythia px-3 py-1 text-[10px] font-mono font-semibold text-noir">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-lg font-semibold text-powder">{tier.name}</h3>
              <p className="mt-1 text-sm text-powder/50">{tier.tagline}</p>

              <div className="mt-6">
                <IsolatedPrice tierId={tier.id} store={store} />
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-powder/70">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-forsythia" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-colors duration-150 ease-out ${
                  tier.highlight
                    ? "bg-forsythia text-noir hover:bg-saffron"
                    : "bg-powder/10 text-powder hover:bg-powder/20"
                }`}
              >
                Get started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
