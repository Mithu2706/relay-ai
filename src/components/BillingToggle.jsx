import { useRef, useLayoutEffect } from "react";
import { BILLING_CYCLES } from "../data/pricingMatrix";

export default function BillingToggle({ store }) {
  const trackRef = useRef(null);
  const knobRef = useRef(null);
  const monthlyLabelRef = useRef(null);
  const annualLabelRef = useRef(null);

  useLayoutEffect(() => {
    sync(store.getState().cycleId);
    const unsubscribe = store.subscribe((state) => sync(state.cycleId));
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sync(cycleId) {
    const isAnnual = cycleId === "annual";
    if (knobRef.current) {
      knobRef.current.style.transform = isAnnual ? "translateX(24px)" : "translateX(0px)";
    }
    if (monthlyLabelRef.current) {
      monthlyLabelRef.current.classList.toggle("text-powder", !isAnnual);
      monthlyLabelRef.current.classList.toggle("text-powder/40", isAnnual);
    }
    if (annualLabelRef.current) {
      annualLabelRef.current.classList.toggle("text-powder", isAnnual);
      annualLabelRef.current.classList.toggle("text-powder/40", !isAnnual);
    }
  }

  function handleToggle() {
    const current = store.getState().cycleId;
    const next = current === "monthly" ? "annual" : "monthly";
    store.setState({ cycleId: next });
  }

  return (
    <div className="inline-flex items-center gap-3 font-mono text-sm">
      <span ref={monthlyLabelRef} className="text-powder transition-colors duration-150 ease-out">
        {BILLING_CYCLES.monthly.label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked="false"
        onClick={handleToggle}
        ref={trackRef}
        className="relative h-6 w-12 rounded-full bg-noir/60 border border-powder/20 transition-colors duration-150 ease-out"
      >
        <span
          ref={knobRef}
          className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-forsythia transition-transform duration-200 ease-out"
          style={{ transform: "translateX(0px)" }}
        />
      </button>
      <span ref={annualLabelRef} className="text-powder/40 transition-colors duration-150 ease-out">
        {BILLING_CYCLES.annual.label}
        <span className="ml-1.5 rounded-full bg-forsythia/15 px-2 py-0.5 text-[10px] text-forsythia">
          -20%
        </span>
      </span>
    </div>
  );
}
