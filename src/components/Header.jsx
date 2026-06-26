import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-in-out ${
        scrolled
          ? "border-powder/10 bg-noir/85 backdrop-blur-md"
          : "border-powder/5 bg-noir/40 backdrop-blur-sm"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        <a href="#" className="flex items-center gap-2 font-mono text-sm font-bold text-powder">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-forsythia text-noir">
            ◆
          </span>
          relay<span className="text-forsythia">.ai</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm text-powder/70 md:flex">
          <li><a href="#features" className="nav-link transition-colors duration-150 ease-out hover:text-powder">Platform</a></li>
          <li><a href="#stats" className="nav-link transition-colors duration-150 ease-out hover:text-powder">Results</a></li>
          <li><a href="#pricing" className="nav-link transition-colors duration-150 ease-out hover:text-powder">Pricing</a></li>
          <li><a href="#faq" className="nav-link transition-colors duration-150 ease-out hover:text-powder">FAQ</a></li>
        </ul>

        <a
          href="#pricing"
          className="rounded-full bg-forsythia px-5 py-2 text-sm font-semibold text-noir transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-saffron"
        >
          Start free trial
        </a>
      </nav>
    </header>
  );
}
