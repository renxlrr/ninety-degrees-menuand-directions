import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Armchair,
  Check,
  Clock3,
  Coffee,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import heroImage from "@/assets/cafe-hero.webp";
import interiorImage from "@/assets/cafe-interior.png.asset.json";
import { Brand } from "@/components/brand";
import { MenuSection } from "@/components/menu-section";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "90 degrees | Custom coffee & good company in Asyut" },
      {
        name: "description",
        content:
          "Visit 90 degrees in Taksim Al Bitroul, Asyut for custom-made coffee, iced drinks and a cozy place to catch up with friends.",
      },
      { property: "og:title", content: "90 degrees | Coffee made your way" },
      {
        property: "og:description",
        content: "Custom coffee, cozy corners and good company in Taksim Al Bitroul, Asyut.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features: { icon: LucideIcon; number: string; title: string; description: string }[] = [
  {
    icon: Coffee,
    number: "01",
    title: "Custom-made coffee",
    description:
      "Your usual, your new favourite or something in between. We’ll make it the way you like it.",
  },
  {
    icon: Armchair,
    number: "02",
    title: "Cozy & casual",
    description:
      "Comfortable corners, warm light and zero pressure to rush. Settle in and stay a while.",
  },
  {
    icon: UsersRound,
    number: "03",
    title: "Better together",
    description:
      "A laid-back space built for study breaks, group catch-ups and one more round of coffee.",
  },
];

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=90+degrees+Taksim+Al+Bitroul+Asyut+2";

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        <section id="home" className="hero-surface scroll-mt-20 overflow-hidden">
          <div className="section-shell grid items-center gap-14 py-14 sm:py-18 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:py-24">
            <div className="min-w-0 animate-fade-up">
              <p className="eyebrow text-primary">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Taksim Al Bitroul · Asyut
              </p>
              <h1 className="hero-title mt-7 text-espresso">
                Good coffee.
                <span className="mt-2 block text-primary">Your way.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-coffee-muted sm:text-lg">
                Thoughtful coffee made just how you like it, in a laid-back corner of Asyut where
                friends become regulars and one cup turns into an afternoon.
              </p>
              <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
                <a href="#menu" className="btn-primary">
                  View menu
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn-outline">
                  Get directions
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-coffee-muted">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  Freshly made
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  Custom requests welcome
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  Groups welcome
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px] animate-fade-up [animation-delay:120ms] lg:mx-0">
              <span
                className="absolute -top-5 -left-5 z-10 h-16 w-16 border-t-2 border-l-2 border-primary sm:-top-7 sm:-left-7 sm:h-20 sm:w-20"
                aria-hidden="true"
              />
              <span
                className="absolute -right-4 -bottom-4 h-16 w-16 border-r-2 border-b-2 border-primary sm:-right-6 sm:-bottom-6 sm:h-20 sm:w-20"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-lift sm:rounded-[2.5rem]">
                <img
                  src={heroImage}
                  alt="A custom iced latte and espresso on a wooden table in a warm, cozy café"
                  width="1152"
                  height="1440"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                <div className="photo-shade absolute inset-0" aria-hidden="true" />
                <div className="absolute top-5 right-5 grid h-20 w-20 rotate-6 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift sm:h-24 sm:w-24">
                  <span className="font-display text-2xl font-bold tracking-[-0.05em] sm:text-3xl">
                    90°
                  </span>
                </div>
                <div className="absolute right-6 bottom-6 left-6 text-cream sm:right-8 sm:bottom-8 sm:left-8">
                  <p className="eyebrow text-cream/70">Coffee · Company · Comfort</p>
                  <p className="mt-3 max-w-sm font-display text-2xl leading-tight font-semibold tracking-[-0.035em] sm:text-3xl">
                    Your favourite corner is right here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="vibe" className="scroll-mt-20 bg-sand py-20 sm:py-24 lg:py-32">
          <div className="section-shell">
            <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,400px)]">
              <div className="min-w-0">
                <p className="eyebrow text-primary">
                  <span className="h-px w-7 bg-primary" aria-hidden="true" />
                  Why 90 degrees
                </p>
                <h2 className="display-heading mt-5">More than a coffee stop.</h2>
              </div>
              <p className="text-sm leading-7 text-coffee-muted sm:text-base">
                It’s the little things: a drink made your way, a table that fits everyone and a
                space that always feels easy to walk into.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.number}
                    className="group relative overflow-hidden rounded-3xl border border-espresso/8 bg-background p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8"
                  >
                    <span
                      className="absolute top-0 right-0 h-10 w-10 border-b border-l border-espresso/10 transition-colors group-hover:border-primary"
                      aria-hidden="true"
                    />
                    <div className="flex items-start justify-between gap-5">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-semibold text-coffee-muted/65">
                        {feature.number}
                      </span>
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.035em] text-espresso">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-coffee-muted">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-14 grid overflow-hidden rounded-[2rem] bg-espresso text-cream shadow-lift lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[500px]">
                <img
                  src={interiorImage.url}
                  alt="A cozy corner at 90 degrees with wooden tables, warm pendant lights and plants"
                  width="828"
                  height="690"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  className="absolute bottom-5 left-5 h-14 w-14 border-b-2 border-l-2 border-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <Sparkles className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-6 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.05em] text-balance sm:text-5xl">
                  Come for the coffee. Stay for the company.
                </h3>
                <p className="mt-5 text-sm leading-7 text-cream/65 sm:text-base">
                  From a quiet study session to the whole group dropping by, there’s always room for
                  one more story—and one more cup.
                </p>
                <a
                  href="#location"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-sm text-sm font-bold text-cream transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  Find your table
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <MenuSection />

        <section
          id="location"
          className="scroll-mt-20 bg-espresso py-20 text-cream sm:py-24 lg:py-32"
        >
          <div className="section-shell">
            <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-8 sm:flex sm:flex-wrap sm:justify-between">
              <div className="min-w-0">
                <p className="eyebrow text-primary">
                  <span className="h-px w-7 bg-primary" aria-hidden="true" />
                  Come by
                </p>
                <h2 className="display-heading mt-5 text-cream">Your corner in Asyut.</h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-cream/62 sm:text-base">
                  Bring your friends, your notebook or just yourself. We’ll take care of the coffee.
                </p>
              </div>
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn-light w-fit">
                Get directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
              <div className="rounded-[2rem] border border-dark-line bg-cream/4 p-7 sm:p-9">
                <div className="flex items-start gap-4 border-b border-dark-line pb-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold tracking-[0.14em] text-cream/50 uppercase">
                      Find us
                    </h3>
                    <p className="mt-2 font-display text-xl leading-7 font-medium tracking-[-0.025em] text-cream">
                      Taksim Al Bitroul, Asyut 2,
                      <br />
                      Assiut Governorate
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-dark-line py-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold tracking-[0.14em] text-cream/50 uppercase">
                      Call us
                    </h3>
                    <a
                      href="tel:+201023703706"
                      className="mt-2 inline-block rounded-sm font-display text-xl font-medium tracking-[-0.025em] text-cream transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                      dir="ltr"
                    >
                      01023703706
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
                    <Clock3 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold tracking-[0.14em] text-cream/50 uppercase">
                      Opening hours
                    </h3>
                    <p className="mt-2 font-display text-xl font-medium tracking-[-0.025em] text-cream">
                      Open daily
                    </p>
                    <p className="mt-1 text-sm text-cream/65">10:00 AM — 2:00 AM</p>
                    <p className="mt-3 text-xs leading-5 text-cream/45">Holiday hours may vary.</p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-dark-line bg-sand">
                <iframe
                  title="Map showing 90 degrees in Taksim Al Bitroul, Asyut"
                  src="https://www.google.com/maps?q=90%20degrees%20Taksim%20Al%20Bitroul%20Asyut%202&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="pointer-events-none absolute right-4 bottom-4 left-4 rounded-2xl bg-espresso/94 p-4 text-cream shadow-lift backdrop-blur-md sm:right-auto sm:left-6 sm:bottom-6 sm:max-w-xs sm:p-5">
                  <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    90 degrees
                  </p>
                  <p className="mt-2 text-sm leading-6 text-cream/72">Taksim Al Bitroul, Asyut 2</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-dark-line bg-espresso text-cream">
        <div className="section-shell py-9">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 sm:flex sm:flex-wrap sm:justify-between">
            <a
              href="#home"
              className="w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              <Brand inverted />
            </a>
            <nav
              className="order-3 col-span-2 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-cream/55 sm:order-none sm:col-span-auto"
              aria-label="Footer navigation"
            >
              <a href="#home" className="transition-colors hover:text-cream">
                Home
              </a>
              <a href="#menu" className="transition-colors hover:text-cream">
                Menu
              </a>
              <a href="#vibe" className="transition-colors hover:text-cream">
                The Vibe
              </a>
              <a href="#location" className="transition-colors hover:text-cream">
                Location
              </a>
            </nav>
            <div className="flex items-center gap-2" aria-label="Social media links">
              <a
                href="https://www.instagram.com/90speciality?lqvp=bWxuNjNpOG9pdjE0"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-dark-line text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/share/1QkXUPqVzu/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-dark-line text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dark-line pt-6 text-[0.7rem] text-cream/40">
            <p>© 2026 90 degrees. Made for your everyday.</p>
            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-sm font-bold tracking-[0.12em] uppercase transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
