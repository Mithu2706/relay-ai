# relay.ai - landing page

Submission for Frontend Battle Phase 1 (Next-Gen AI Platform Speed Run).

Built with React + Vite + Tailwind. No UI/animation libraries used for
the bento/accordion part (per the rules).

## running it

```
npm install
npm run dev
```

## notes on how I did the two required features

**pricing / currency switcher** - all the numbers come from
`src/data/pricingMatrix.js`, nothing is hardcoded. the tricky part was
making sure switching currency/billing doesn't re-render the whole pricing
section. I used a small store outside of React state (`priceStore.js`) and
the price component just writes directly to the DOM via refs instead of
using setState. checked it in devtools with "highlight updates" and only
the price text flashes, nothing else.

**bento -> accordion** - both layouts share the same `activeIndex` state in
`BentoAccordion.jsx`, so when you resize across the breakpoint there's
nothing to "transfer", they're already reading from the same place. used
`matchMedia` to detect the breakpoint and `element.animate()` for the
accordion open/close (native WAAPI, no libraries).

## assets

used the provided SVGs, fonts (Inter + JetBrains Mono) and color palette
from the asset pack.

Colors:
- Arctic Powder #F1F6F4
- Forsythia #FFC801
- Nocturnal Expedition #114C5A
- Mystic Mint #D9E8E2
- Deep Saffron #FF9932
- Oceanic Noir #172B36
