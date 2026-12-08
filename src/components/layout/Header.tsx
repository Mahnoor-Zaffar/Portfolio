import { useEffect, useState } from "react";
import { nav, profile } from "@/content/site";
import { trackEvent } from "@/lib/posthog";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-hairline bg-canvas/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="shell flex h-16 min-w-0 items-center justify-between" aria-label="Primary">
        <a href="#home" className="group flex min-h-11 min-w-0 items-center gap-3 font-mono text-fluid-sm font-medium text-ink">
          <span className="grid h-8 w-8 place-items-center border border-accent/60 bg-accent/10 font-display text-xs font-bold text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent [clip-path:polygon(0_0,100%_0,100%_70%,70%_100%,0_100%)]">MZ</span>
          <span className="hidden sm:inline">{profile.handle}</span>
          <span className="status-dot" aria-hidden />
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={() => trackEvent("contact_click", { source: "header" })}
            className="pill-primary hidden sm:inline-flex"
          >
            Start a transmission
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center border border-hairline-strong bg-surface-card lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-0.5 w-4 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-4 bg-ink transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-4 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-canvas/95 backdrop-blur-xl lg:hidden">
          <ul className="shell flex flex-col gap-1 py-3">
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-l border-transparent px-3 py-3 font-mono text-fluid-sm uppercase tracking-wider text-body transition-colors hover:border-accent hover:bg-accent/5 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => {
                  setOpen(false);
                  trackEvent("contact_click", { source: "header" });
                }}
                className="pill-primary mt-2 w-full"
              >
                Start a transmission
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
