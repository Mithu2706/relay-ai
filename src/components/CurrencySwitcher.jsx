import { useRef, useLayoutEffect } from "react";
import { CURRENCIES } from "../data/pricingMatrix";

const CODES = Object.keys(CURRENCIES);

export default function CurrencySwitcher({ store }) {
  const containerRef = useRef(null);
  const pillRef = useRef(null);
  const buttonRefs = useRef([]);

  useLayoutEffect(() => {
    movePill(store.getState().currencyCode, false);
    const unsubscribe = store.subscribe((state) => movePill(state.currencyCode, true));
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function movePill(code, animate) {
    const index = CODES.indexOf(code);
    const btn = buttonRefs.current[index];
    const pill = pillRef.current;
    if (!btn || !pill) return;

    const { offsetLeft, offsetWidth } = btn;
    pill.style.transition = animate
      ? "transform 220ms cubic-bezier(0.4,0,0.2,1), width 220ms cubic-bezier(0.4,0,0.2,1)"
      : "none";
    pill.style.width = `${offsetWidth}px`;
    pill.style.transform = `translate3d(${offsetLeft}px, 0, 0)`;

    buttonRefs.current.forEach((b, i) => {
      if (!b) return;
      b.classList.toggle("text-noir", i === index);
      b.classList.toggle("text-powder/50", i !== index);
    });
  }

  function handleClick(code) {
    // direct store update, skips setState so nothing in the component
    // tree re-renders, only the subscriber callbacks fire
    store.setState({ currencyCode: code });
  }

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Select currency"
      className="relative inline-flex items-center gap-1 rounded-full border border-powder/15 bg-noir/40 p-1 font-mono text-xs"
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className="absolute left-0 top-1 bottom-1 rounded-full bg-forsythia"
        style={{ width: 0 }}
      />
      {CODES.map((code, i) => {
        const c = CURRENCIES[code];
        return (
          <button
            key={c.code}
            ref={(el) => (buttonRefs.current[i] = el)}
            type="button"
            data-currency={c.code}
            onClick={() => handleClick(c.code)}
            className="relative z-10 rounded-full px-3 py-1.5 transition-colors duration-150 ease-out hover:text-powder"
          >
            <span className="inline-block transition-transform duration-150 ease-out">
              {c.symbol} {c.code}
            </span>
          </button>
        );
      })}
    </div>
  );
}
