import Icon from "../icons/Icon";

export default function Footer() {
  return (
    <footer className="relative bg-noir border-t border-powder/10">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-sm font-bold text-powder">
              relay<span className="text-forsythia">.ai</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-powder/50">
              Weekly insights on automation, AI workflows, and real builds. No
              fluff, just what works.
            </p>
            <form
              className="mt-4 flex max-w-sm gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@name.com"
                className="w-full rounded-full border border-powder/15 bg-noir/60 px-4 py-2.5 text-sm text-powder placeholder:text-powder/35 focus:border-forsythia/50 focus:outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-full bg-forsythia px-4 py-2.5 text-sm font-semibold text-noir transition-colors duration-150 ease-out hover:bg-saffron"
              >
                <Icon name="link" className="h-3.5 w-3.5" />
                Subscribe
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:flex sm:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-powder/40">
                Company
              </p>
              <ul className="mt-4 space-y-2 text-sm text-powder/60">
                <li><a href="#" className="transition-colors duration-150 ease-out hover:text-powder">About</a></li>
                <li><a href="#" className="transition-colors duration-150 ease-out hover:text-powder">Contact</a></li>
                <li><a href="#" className="transition-colors duration-150 ease-out hover:text-powder">Book a call</a></li>
                <li><a href="#" className="transition-colors duration-150 ease-out hover:text-powder">Articles</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-powder/40">
                Legal
              </p>
              <ul className="mt-4 space-y-2 text-sm text-powder/60">
                <li><a href="#" className="transition-colors duration-150 ease-out hover:text-powder">Terms &amp; Conditions</a></li>
                <li><a href="#" className="transition-colors duration-150 ease-out hover:text-powder">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-14 text-center text-[11px] text-powder/30">
          © 2026 relay.ai. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
