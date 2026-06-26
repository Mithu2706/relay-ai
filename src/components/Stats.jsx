import Icon from "../icons/Icon";

const STATS = [
  { label: "Avg. inference latency", value: "12ms", icon: "arrow-path" },
  { label: "Increase in manual task speed", value: "10x", icon: "arrow-trending-up" },
  { label: "Uptime for critical infrastructure", value: "99.97%", icon: "chart-pie" },
];

const LOGOS = ["Cigna", "Aetna", "Anthem", "Cvs Health"];

export default function Stats() {
  return (
    <section id="stats" className="relative bg-nocturnal/40 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-powder/10 bg-noir/40 p-6 text-center"
            >
              <Icon name={s.icon} className="mx-auto h-5 w-5 text-forsythia" />
              <p className="mt-4 font-mono text-3xl font-bold text-powder">{s.value}</p>
              <p className="mt-1 text-sm text-powder/50">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-powder/40">
            Trusted by teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-powder/40">
            {LOGOS.map((l) => (
              <span key={l} className="text-lg font-semibold">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
