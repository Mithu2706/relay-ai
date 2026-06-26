import { useRef, useLayoutEffect } from "react";
import { computePrice, formatMoney } from "../data/pricingMatrix";

// renders the price once, then updates via refs on store changes.
// doing it this way (not useState) so toggling currency/billing doesn't
// re-render the whole pricing tree - needed for the state isolation requirement
export default function IsolatedPrice({ tierId, store }) {
  const perMonthRef = useRef(null);
  const suffixRef = useRef(null);
  const billedRef = useRef(null);

  useLayoutEffect(() => {
    // Initial paint
    applyPrice(store.getState());
    const unsubscribe = store.subscribe(applyPrice);
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function applyPrice(state) {
    const result = computePrice(tierId, state.currencyCode, state.cycleId);
    if (!result) return;
    const { perMonth, billedTotal, currency, cycle } = result;

    const el = perMonthRef.current;
    if (el) {
      // fade out -> swap text -> fade in
      el.style.transition = "opacity 120ms ease-out";
      el.style.opacity = "0";
      setTimeout(() => {
        el.textContent = formatMoney(perMonth, currency);
        el.style.transition = "opacity 150ms ease-in";
        el.style.opacity = "1";
      }, 120);
    }
    if (suffixRef.current) {
      suffixRef.current.textContent = cycle.suffix;
    }
    if (billedRef.current) {
      billedRef.current.textContent =
        cycle.id === "annual"
          ? `${formatMoney(billedTotal, currency)} billed annually`
          : `${formatMoney(billedTotal, currency)} billed monthly`;
    }
  }

  return (
    <div data-isolated-price-node="true">
      <div className="flex items-baseline gap-1.5">
        <span ref={perMonthRef} className="text-4xl font-bold text-powder font-mono tabular-nums">
          —
        </span>
        <span ref={suffixRef} className="text-sm text-powder/60">
          /mo
        </span>
      </div>
      <p ref={billedRef} className="mt-1 text-xs text-powder/40 font-mono whitespace-nowrap">
        —
      </p>
    </div>
  );
}
