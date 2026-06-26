import { useRef, useState } from "react";
import Icon from "../icons/Icon";

const FAQS = [
  {
    q: "What is the relay.ai platform?",
    a: "relay.ai is a workflow automation layer for building and deploying custom enterprise AI agents that orchestrate multi-step tasks across your existing tools without manual glue code.",
  },
  {
    q: "Does relay.ai provide pre-built agents?",
    a: "Yes — we ship a library of starter agents for common workflows, but every agent is fully customizable down to the prompt, tool access, and execution policy.",
  },
  {
    q: "How does it differ from a standard chatbot?",
    a: "A chatbot responds to messages. relay.ai agents take autonomous action — calling APIs, updating records, and chaining decisions — with guardrails you define once.",
  },
  {
    q: "Can I use my own custom domain?",
    a: "Yes, all paid tiers support custom domains for both your dashboard and any public-facing agent endpoints.",
  },
  {
    q: "Is there a limit to how many agents I can build?",
    a: "Starter caps at 3 active workflows. Growth and Enterprise tiers support unlimited workflows, scaled to your usage tier.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [query, setQuery] = useState("");
  const panelRefs = useRef([]);

  const filtered = FAQS.filter((f) =>
    f.q.toLowerCase().includes(query.toLowerCase())
  );

  function toggle(i) {
    const panel = panelRefs.current[i];
    const isOpening = openIndex !== i;
    setOpenIndex(isOpening ? i : null);

    if (!panel) return;
    if (isOpening) {
      const target = panel.scrollHeight;
      panel.style.height = "0px";
      panel.animate(
        [{ height: "0px" }, { height: `${target}px` }],
        { duration: 300, easing: "cubic-bezier(0.4,0,0.2,1)", fill: "forwards" }
      ).onfinish = () => {
        panel.style.height = "auto";
      };
    } else {
      const current = panel.scrollHeight;
      panel.style.height = `${current}px`;
      panel.animate(
        [{ height: `${current}px` }, { height: "0px" }],
        { duration: 300, easing: "cubic-bezier(0.4,0,0.2,1)", fill: "forwards" }
      ).onfinish = () => {
        panel.style.height = "0px";
      };
    }
  }

  return (
    <section id="faq" className="relative bg-noir py-24 sm:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-forsythia">FAQ</p>
          <h2 id="faq-heading" className="mt-3 text-3xl sm:text-4xl font-bold text-powder">
            Common inquiries
          </h2>
        </div>

        <div className="relative mt-8">
          <Icon
            name="search"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-powder/40"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-full border border-powder/15 bg-noir/60 py-3 pl-11 pr-4 text-sm text-powder placeholder:text-powder/35 focus:border-forsythia/50 focus:outline-none"
            aria-label="Search FAQ"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-powder/40 transition-colors duration-150 ease-out hover:text-powder"
              aria-label="Clear search"
            >
              <Icon name="x-mark" className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-8 divide-y divide-powder/10 rounded-2xl border border-powder/10">
          {filtered.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-powder/40">
              No questions match “{query}”.
            </p>
          )}
          {filtered.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium text-powder">{f.q}</span>
                  <Icon
                    name="chevron-down"
                    className={`h-4 w-4 flex-shrink-0 text-powder/50 transition-transform duration-200 ease-out ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  ref={(el) => (panelRefs.current[i] = el)}
                  style={{ height: "0px" }}
                  className="overflow-hidden px-5"
                >
                  <p className="pb-4 text-sm text-powder/60">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
