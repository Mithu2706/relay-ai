import { useState, useRef, useEffect } from "react";
import { useBreakpoint } from "../hooks/useBreakpoint";
import Icon from "../icons/Icon";
import { FEATURES } from "../data/features";

const MOBILE_QUERY = "(max-width: 767px)";

export default function BentoAccordion() {
  const isMobile = useBreakpoint(MOBILE_QUERY);

  // same activeIndex drives both desktop bento and mobile accordion -
  // that's basically the whole trick for the context-lock requirement,
  // nothing needs to get "transferred" since they already share state
  const [activeIndex, setActiveIndex] = useState(0);

  const panelRefs = useRef([]);
  const hasMounted = useRef(false);

  // animate the accordion panel open when we resize into mobile mid-interaction
  // (skip animating on first mount, just show it open)
  const prevIsMobile = useRef(isMobile);
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      prevIsMobile.current = isMobile;
      return;
    }
    if (prevIsMobile.current !== isMobile && isMobile) {
      requestAnimationFrame(() => {
        const el = panelRefs.current[activeIndex];
        if (el) animateOpenPanel(el);
      });
    }
    prevIsMobile.current = isMobile;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  function handleSelect(index) {
    setActiveIndex(index);
  }

  return (
    <section
      id="features"
      className="relative bg-noir py-24 sm:py-32"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-forsythia">
            Platform
          </p>
          <h2 id="features-heading" className="mt-3 text-3xl sm:text-4xl font-bold text-powder">
            Built for autonomy at scale
          </h2>
          <p className="mt-4 text-powder/60">
            One engine, two layouts. The same focus carries across breakpoints —
            resize mid-interaction and the active panel follows you.
          </p>
        </div>

        {isMobile ? (
          <AccordionList
            features={FEATURES}
            activeIndex={activeIndex}
            onSelect={handleSelect}
            panelRefs={panelRefs}
          />
        ) : (
          <BentoGrid
            features={FEATURES}
            activeIndex={activeIndex}
            onSelect={handleSelect}
          />
        )}
      </div>
    </section>
  );
}

function BentoGrid({ features, activeIndex, onSelect }) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {/* below 768px this whole component swaps to AccordionList instead */}
      {features.map((f, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={f.id}
            type="button"
            onMouseEnter={() => onSelect(i)}
            onFocus={() => onSelect(i)}
            className={`group relative flex flex-col rounded-2xl border p-6 text-left transition-all duration-200 ease-out hover:-translate-y-1 ${
              isActive
                ? "border-forsythia/50 bg-nocturnal scale-[1.02]"
                : "border-powder/10 bg-noir/60 hover:border-powder/25"
            }`}
            style={{ minHeight: i === 0 || i === 3 ? "220px" : "180px" }}
          >
            <span
              className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-xl transition-colors duration-200 ease-out ${
                isActive ? "bg-forsythia text-noir" : "bg-powder/10 text-forsythia"
              }`}
            >
              <Icon name={f.icon} className="h-5 w-5" />
            </span>
            <h3 className="font-semibold text-powder">{f.title}</h3>
            <p className="mt-2 text-sm text-powder/55">
              {isActive ? f.body : f.short}
            </p>
          </button>
        );
      })}
    </div>
  );
}

function AccordionList({ features, activeIndex, onSelect, panelRefs }) {
  const prevActiveIndex = useRef(activeIndex);

  // animate open/close on click too, not just on resize transfer
  useEffect(() => {
    const prev = prevActiveIndex.current;
    if (prev !== activeIndex) {
      if (prev !== null && panelRefs.current[prev]) {
        animateClose(panelRefs.current[prev]);
      }
      if (panelRefs.current[activeIndex]) {
        animateOpenPanel(panelRefs.current[activeIndex]);
      }
    }
    prevActiveIndex.current = activeIndex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <div className="mt-14 divide-y divide-powder/10 rounded-2xl border border-powder/10">
      {features.map((f, i) => {
        const isOpen = i === activeIndex;
        return (
          <div key={f.id}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-base transition-colors duration-150 ease-out ${
                    isOpen ? "bg-forsythia text-noir" : "bg-powder/10 text-forsythia"
                  }`}
                >
                  <Icon name={f.icon} className="h-4 w-4" />
                </span>
                <span className="font-medium text-powder">{f.title}</span>
              </span>
              <Icon
                name="chevron-down"
                className={`h-4 w-4 text-powder/50 transition-transform duration-200 ease-out ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              ref={(el) => (panelRefs.current[i] = el)}
              style={{ height: isOpen ? undefined : "0px" }}
              className="overflow-hidden px-5"
            >
              <p className="pb-4 text-sm text-powder/60">{f.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function animateOpenPanel(el) {
  const target = el.scrollHeight;
  el.style.height = "0px";
  el.animate(
    [{ height: "0px" }, { height: `${target}px` }],
    { duration: 350, easing: "cubic-bezier(0.4,0,0.2,1)", fill: "forwards" }
  ).onfinish = () => {
    el.style.height = "auto";
  };
}

function animateClose(el) {
  const current = el.scrollHeight;
  el.style.height = `${current}px`;
  el.animate(
    [{ height: `${current}px` }, { height: "0px" }],
    { duration: 350, easing: "cubic-bezier(0.4,0,0.2,1)", fill: "forwards" }
  ).onfinish = () => {
    el.style.height = "0px";
  };
}
