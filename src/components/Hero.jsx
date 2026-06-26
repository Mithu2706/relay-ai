import Icon from "../icons/Icon";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-noir pt-40 pb-12 sm:pt-48 sm:pb-16">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-nocturnal opacity-60 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div
          className="inline-flex items-center gap-2 rounded-full border border-powder/15 bg-noir/60 px-4 py-1.5 text-xs font-mono text-powder/70 opacity-0 animate-fade-up"
          style={{ animationDelay: "0ms" }}
        >
          <Icon name="cube-16-solid" className="h-3.5 w-3.5 text-forsythia" />
          Now orchestrating 40M+ automation runs / week
        </div>

        <h1
          className="mt-6 text-4xl font-bold leading-[1.05] text-powder sm:text-6xl opacity-0 animate-fade-up"
          style={{ animationDelay: "60ms" }}
        >
          Automate the work,
          <br />
          <span className="text-forsythia">not just the tasks.</span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl text-base text-powder/60 sm:text-lg opacity-0 animate-fade-up"
          style={{ animationDelay: "130ms" }}
        >
          Deploy autonomous AI agents that connect your tools, reason over your
          data, and execute multi-step workflows — without writing a line of
          orchestration code.
        </p>

        <div
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row opacity-0 animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <a
            href="#pricing"
            className="w-full rounded-full bg-forsythia px-7 py-3.5 text-sm font-semibold text-noir transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-saffron sm:w-auto"
          >
            Start building free
          </a>
          <a
            href="#features"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-powder/20 px-7 py-3.5 text-sm font-semibold text-powder transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-powder/40 sm:w-auto"
          >
            <Icon name="arrow-trending-up" className="h-4 w-4" />
            See it in action
          </a>
        </div>
      </div>
    </section>
  );
}
