import { useState } from "react";
import { Coffee, Sparkles } from "lucide-react";

import { filterMenuItems, menuCategories, type MenuFilter } from "@/data/menu";
import drinksImage from "@/assets/cafe-drinks.webp";

export function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>("All");
  const visibleItems = filterMenuItems(activeFilter);

  return (
    <section id="menu" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
      <div className="section-shell">
        <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)]">
          <div className="min-w-0">
            <p className="eyebrow text-primary">
              <span className="h-px w-7 bg-primary" aria-hidden="true" />
              The menu
            </p>
            <h2 className="display-heading mt-5">Find your new usual.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-coffee-muted sm:text-base">
            Familiar favourites, cold classics and house creations—each one made fresh, with room to
            make it yours.
          </p>
        </div>

        <div
          className="hide-scrollbar mt-10 flex snap-x gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible"
          aria-label="Filter drinks by category"
        >
          {menuCategories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(category)}
                className={`min-h-11 shrink-0 snap-start rounded-full border px-5 text-xs font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-soft"
                    : "border-espresso/12 bg-transparent text-coffee-muted hover:border-primary/50 hover:text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleItems.length} drinks in {activeFilter}.
        </p>

        <div
          key={activeFilter}
          className="mt-7 grid animate-menu-in gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item, index) => (
            <article
              key={item.id}
              className="group relative min-h-56 overflow-hidden rounded-3xl border border-espresso/9 bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lift sm:p-7"
            >
              <span
                className="absolute top-0 right-0 h-8 w-8 border-b border-l border-espresso/10 transition-colors group-hover:border-primary/60"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-4">
                <span className="text-[0.65rem] font-bold tracking-[0.14em] text-primary uppercase">
                  {item.category}
                </span>
                <span className="font-display text-xs font-semibold text-coffee-muted/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.035em] text-espresso">
                {item.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-coffee-muted">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[2rem] bg-espresso text-cream md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-64 overflow-hidden md:min-h-80">
            <img
              src={drinksImage}
              alt="An iced latte and espresso arranged on a sunlit cream stone table"
              width="1472"
              height="1104"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <span
              className="absolute top-6 right-6 h-10 w-10 border-t border-r border-primary"
              aria-hidden="true"
            />
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 max-w-lg font-display text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-4xl">
              Your drink. Your rules.
            </h3>
            <p className="mt-4 max-w-lg text-sm leading-7 text-cream/68 sm:text-base">
              Extra shot, less sweet, a different milk or something completely off-menu? Tell us
              what you’re in the mood for. Custom drink requests are always welcome.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-cream/85 uppercase">
              <Coffee className="h-4 w-4 text-primary" aria-hidden="true" />
              Made to order, every time
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
