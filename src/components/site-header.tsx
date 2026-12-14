import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Brand } from "@/components/brand";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "The Vibe", href: "#vibe" },
  { label: "Location", href: "#location" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/8 bg-background/92 backdrop-blur-xl">
      <div className="section-shell relative flex h-[76px] items-center justify-between gap-5">
        <a
          href="#home"
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          onClick={() => setIsOpen(false)}
        >
          <Brand />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-3 text-[0.82rem] font-semibold text-coffee-muted transition-colors hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
              <span className="absolute right-0 bottom-1 left-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <a
          href="#location"
          className="btn-primary hidden min-h-10 px-5 py-2 text-xs lg:inline-flex"
        >
          Visit us
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-espresso/15 text-espresso transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute top-[68px] right-5 left-5 animate-fade-up rounded-3xl border border-espresso/10 bg-background p-3 shadow-lift sm:right-8 sm:left-8 lg:hidden"
          >
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-semibold text-espresso transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-ring"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
                <span className="font-sans text-xs font-bold text-primary">0{index + 1}</span>
              </a>
            ))}
            <a
              href="#location"
              className="btn-primary mt-2 w-full"
              onClick={() => setIsOpen(false)}
            >
              Plan your visit
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
