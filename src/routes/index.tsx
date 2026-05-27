import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  MapPin,
  Calendar,
  ArrowRight,
  Laptop,
  Sofa,
  Car,
  Wrench,
  PartyPopper,
  Shirt,
  Check,
  BarChart3,
  ShieldCheck,
  Star,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { ListingCard } from "@/components/site/ListingCard";
import { Button } from "@/components/ui/button";
import { categories, listings, popularTags } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RentalHub — Rent Anything, Effortlessly" },
      {
        name: "description",
        content: "Discover, list, and manage rentals in one professional platform.",
      },
      { property: "og:title", content: "RentalHub — Rent Anything, Effortlessly" },
      {
        property: "og:description",
        content: "Discover, list, and manage rentals in one professional platform.",
      },
    ],
  }),
  component: Home,
});

const iconMap = { Laptop, Sofa, Car, Wrench, PartyPopper, Shirt } as const;

function Home() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="border-b border-border/50 bg-gradient-to-b from-background to-secondary/10">
        <div className="container-rh pt-20 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div className="text-left">
            <div className="reveal inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-muted-foreground/80 border border-border/60 rounded-full px-3.5 py-1.5 bg-background/50 shadow-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Trusted by 5,000+ renters
            </div>
            <h1 className="reveal reveal-delay-1 mt-6 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] text-foreground">
              Rent Anything,
              <br />
              Effortlessly.
            </h1>
            <p className="reveal reveal-delay-2 mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              Discover, list, and manage rentals in one place. A calm, professional marketplace
              built for people who value their time.
            </p>

            {/* Search bar */}
            <div className="reveal reveal-delay-3 mt-8 bg-background/90 backdrop-blur-md border border-border/60 rounded-xl p-2 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr_auto] gap-2 shadow-card focus-within:border-primary/30 transition-all">
              <Field
                icon={<Search className="h-4 w-4 text-muted-foreground/70" />}
                label="What do you need?"
                placeholder="Camera, drill, sofa..."
              />
              <Field
                icon={<MapPin className="h-4 w-4 text-muted-foreground/70" />}
                label="Location"
                placeholder="Brooklyn, NY"
              />
              <Field
                icon={<Calendar className="h-4 w-4 text-muted-foreground/70" />}
                label="Dates"
                placeholder="Add dates"
              />
              <Button
                asChild
                size="lg"
                className="h-11 rounded-lg px-6 font-semibold shadow-sm shadow-primary/25"
              >
                <Link to="/browse">
                  Search <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="reveal reveal-delay-4 mt-6 flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground/80">
              <span className="uppercase tracking-wider">Popular:</span>
              {["Camera", "Bike", "Projector", "Drill"]
                .map((t) => (
                  <Link
                    key={t}
                    to="/browse"
                    className="hover:text-foreground text-muted-foreground transition-colors font-semibold"
                  >
                    {t}
                  </Link>
                ))
                .reduce<React.ReactNode[]>((acc, el, i, arr) => {
                  acc.push(el);
                  if (i < arr.length - 1)
                    acc.push(
                      <span key={`s${i}`} className="text-muted-foreground/40 font-normal">
                        ·
                      </span>,
                    );
                  return acc;
                }, [])}
            </div>
          </div>

          {/* Right visual: Bento Grid */}
          <div className="reveal reveal-delay-2 w-full mt-8 lg:mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:h-[680px]">
              {/* Card 1: Featured Electronics */}
              <Link
                to={`/listings/${listings[0].id}`}
                className="relative overflow-hidden rounded-xl border border-border/50 bg-card group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:col-span-2 lg:col-span-2 lg:row-span-2 flex flex-col justify-end min-h-[280px]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent z-10" />
                <img
                  src={listings[0].image}
                  alt={listings[0].title}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 z-20">
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-[10px] uppercase tracking-wider bg-primary text-primary-foreground px-2.5 py-0.5 rounded font-bold shadow-sm shadow-primary/25">
                      {listings[0].category}
                    </span>
                    <span className="text-xs backdrop-blur-md bg-white/10 text-white border border-white/20 px-2.5 py-0.5 rounded-full font-bold">
                      ${listings[0].pricePerDay}/day
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight text-left leading-snug">
                    {listings[0].title}
                  </h3>
                  <p className="text-xs text-white/80 mt-1.5 line-clamp-2 text-left leading-relaxed">
                    {listings[0].description}
                  </p>
                  <div className="flex items-center gap-1.5 mt-4 text-xs font-semibold text-white/95">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{listings[0].rating}</span>
                    <span className="text-white/60 font-normal">
                      ({listings[0].reviews} reviews)
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card 2: Laptop */}
              <Link
                to={`/listings/${listings[2].id}`}
                className="relative overflow-hidden rounded-xl border border-border/50 bg-card group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:col-span-1 lg:col-span-1 lg:row-span-1 flex flex-col min-h-[160px]"
              >
                <div className="relative h-28 overflow-hidden bg-muted">
                  <img
                    src={listings[2].image}
                    alt={listings[2].title}
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 right-2.5 text-[10px] backdrop-blur-md bg-background/90 text-foreground border border-border/50 px-2.5 py-0.5 rounded-full font-bold shadow-sm">
                    ${listings[2].pricePerDay}/day
                  </span>
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div className="text-left">
                    <div className="text-[10px] text-muted-foreground/80 uppercase tracking-wider font-semibold">
                      {listings[2].category}
                    </div>
                    <h3 className="text-xs font-bold text-foreground mt-1 truncate group-hover:text-primary transition-colors tracking-tight">
                      {listings[2].title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-2.5 text-[10px] text-muted-foreground font-medium">
                    <span className="truncate max-w-[80px]">{listings[2].location}</span>
                    <span className="flex items-center gap-0.5 font-semibold text-foreground bg-secondary/80 px-1 py-0.5 rounded">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                      {listings[2].rating}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card 3: Projector */}
              <Link
                to={`/listings/${listings[3].id}`}
                className="relative overflow-hidden rounded-xl border border-border/50 bg-card group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:col-span-1 lg:col-span-1 lg:row-span-1 flex flex-col min-h-[160px]"
              >
                <div className="relative h-28 overflow-hidden bg-muted">
                  <img
                    src={listings[3].image}
                    alt={listings[3].title}
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 right-2.5 text-[10px] backdrop-blur-md bg-background/90 text-foreground border border-border/50 px-2.5 py-0.5 rounded-full font-bold shadow-sm">
                    ${listings[3].pricePerDay}/day
                  </span>
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div className="text-left">
                    <div className="text-[10px] text-muted-foreground/80 uppercase tracking-wider font-semibold">
                      {listings[3].category}
                    </div>
                    <h3 className="text-xs font-bold text-foreground mt-1 truncate group-hover:text-primary transition-colors tracking-tight">
                      {listings[3].title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-2.5 text-[10px] text-muted-foreground font-medium">
                    <span className="truncate max-w-[80px]">{listings[3].location}</span>
                    <span className="flex items-center gap-0.5 font-semibold text-foreground bg-secondary/80 px-1 py-0.5 rounded">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                      {listings[3].rating}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card 4: Drone (Tall Card) */}
              <Link
                to={`/listings/${listings[1].id}`}
                className="relative overflow-hidden rounded-xl border border-border/50 bg-card group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:col-span-1 lg:col-span-1 lg:row-span-2 flex flex-col justify-between min-h-[280px]"
              >
                <div className="relative flex-1 min-h-[160px] bg-muted overflow-hidden">
                  <img
                    src={listings[1].image}
                    alt={listings[1].title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <span className="absolute top-3 right-3 text-[10px] backdrop-blur-md bg-background/90 text-foreground border border-border/50 px-2.5 py-0.5 rounded-full font-bold shadow-sm">
                    ${listings[1].pricePerDay}/day
                  </span>
                </div>
                <div className="p-4 bg-card border-t border-border/50 text-left">
                  <div className="text-[10px] text-muted-foreground/80 uppercase tracking-wider font-semibold">
                    {listings[1].category}
                  </div>
                  <h3 className="text-sm font-bold text-foreground mt-1.5 tracking-tight group-hover:text-primary transition-colors">
                    {listings[1].title}
                  </h3>
                  <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                    {listings[1].description}
                  </p>
                  <div className="flex items-center justify-between mt-3.5 pt-2.5 border-t border-border/40 text-[10px] text-muted-foreground font-medium">
                    <span>{listings[1].location}</span>
                    <span className="flex items-center gap-0.5 font-semibold text-foreground bg-secondary/85 px-1 py-0.5 rounded">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                      {listings[1].rating}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card 5: Headphones (Wide Card) */}
              <Link
                to={`/listings/${listings[4].id}`}
                className="relative overflow-hidden rounded-xl border border-border/50 bg-card group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:col-span-2 lg:col-span-2 lg:row-span-1 flex flex-col sm:flex-row min-h-[160px]"
              >
                <div className="relative w-full sm:w-2/5 h-32 sm:h-full overflow-hidden bg-muted">
                  <img
                    src={listings[4].image}
                    alt={listings[4].title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between bg-card text-left">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground/80 uppercase tracking-wider font-semibold">
                        {listings[4].category}
                      </span>
                      <span className="text-xs font-bold text-primary">
                        ${listings[4].pricePerDay}/day
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground mt-1.5 tracking-tight group-hover:text-primary transition-colors">
                      {listings[4].title}
                    </h3>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                      {listings[4].description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2.5 text-[10px] text-muted-foreground border-t border-border/40 pt-2.5 font-medium">
                    <span>{listings[4].location}</span>
                    <span className="flex items-center gap-0.5 font-semibold text-foreground bg-secondary/85 px-1 py-0.5 rounded">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                      {listings[4].rating}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card 6: Sofa (Wide Card) */}
              <Link
                to={`/listings/${listings[5].id}`}
                className="relative overflow-hidden rounded-xl border border-border/50 bg-card group shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:col-span-2 lg:col-span-2 lg:row-span-1 flex flex-col sm:flex-row min-h-[160px]"
              >
                <div className="p-4 flex-1 flex flex-col justify-between bg-card order-2 sm:order-1 text-left">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-muted-foreground/80 uppercase tracking-wider font-semibold">
                        {listings[5].category}
                      </span>
                      <span className="text-xs font-bold text-primary">
                        ${listings[5].pricePerDay}/day
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground mt-1.5 tracking-tight group-hover:text-primary transition-colors">
                      {listings[5].title}
                    </h3>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed line-clamp-2">
                      {listings[5].description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2.5 text-[10px] text-muted-foreground border-t border-border/40 pt-2.5 font-medium">
                    <span>{listings[5].location}</span>
                    <span className="flex items-center gap-0.5 font-semibold text-foreground bg-secondary/85 px-1 py-0.5 rounded">
                      <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                      {listings[5].rating}
                    </span>
                  </div>
                </div>
                <div className="relative w-full sm:w-2/5 h-32 sm:h-full overflow-hidden bg-muted order-1 sm:order-2">
                  <img
                    src={listings[5].image}
                    alt={listings[5].title}
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <Section>
        <SectionHead
          eyebrow="Categories"
          title="Browse Categories"
          subtitle="Find exactly what you need across every category."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((c) => {
            const Icon = iconMap[c.icon as keyof typeof iconMap];
            return (
              <Link
                key={c.name}
                to="/browse"
                className="group rounded-lg hairline bg-card p-5 hover:border-foreground/20 transition-colors"
              >
                <Icon className="h-5 w-5 text-foreground" />
                <div className="mt-6 text-sm font-medium">{c.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {c.count.toLocaleString()} items
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* FEATURED */}
      <Section className="bg-surface">
        <SectionHead
          eyebrow="Featured"
          title="Recommended for You"
          subtitle="Hand-picked listings based on what people are renting this week."
          action={{ label: "View all", to: "/browse" }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {listings.slice(0, 4).map((l) => (
            <ListingCard key={l.id} item={l} />
          ))}
        </div>
      </Section>

      {/* SMART DISCOVERY */}
      <Section>
        <SectionHead
          eyebrow="Discover"
          title="Popular Near You"
          subtitle="Trending items renters in your area are booking right now."
        />
        <div className="flex flex-wrap gap-2 mb-8">
          {popularTags.map((t) => (
            <button
              key={t}
              className="text-xs px-3 py-1.5 rounded-full hairline hover:border-foreground/30 transition-colors"
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {listings.slice(4, 8).map((l) => (
            <ListingCard key={l.id} item={l} />
          ))}
        </div>
      </Section>

      {/* OWNER CTA */}
      <Section className="bg-secondary/15 border-y border-border/40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">
              For Owners
            </div>
            <h2 className="mt-3.5 text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              Earn from what you own.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-lg">
              Turn idle items into income. List in minutes, manage bookings in one dashboard, and
              get paid securely.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "List items in under two minutes",
                "Manage bookings and messages in one place",
                "Secure payments and identity verification",
              ].map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-3 text-sm text-foreground/90 font-medium"
                >
                  <span className="h-5 w-5 rounded-full border border-border/60 inline-flex items-center justify-center bg-background shrink-0">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                asChild
                size="lg"
                className="rounded-lg px-6 font-semibold bg-foreground text-background hover:bg-foreground/90 shadow-sm transition-all"
              >
                <Link to="/owner">
                  Open owner dashboard <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="rounded-xl border border-border/50 bg-background shadow-card overflow-hidden">
            <div className="px-4 py-3 border-b border-border/50 flex items-center gap-2 bg-muted/20">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/40" />
              <div className="ml-3 text-[11px] font-semibold text-muted-foreground/75 lowercase">
                owner.rentalhub.app
              </div>
            </div>
            <div className="p-6 grid grid-cols-3 gap-4">
              {[
                { l: "Listings", v: "24" },
                { l: "Active", v: "11" },
                { l: "Earnings", v: "$3,482" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-lg border border-border/50 bg-card p-3.5 shadow-soft hover:border-border transition-colors"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground/80">
                    {s.l}
                  </div>
                  <div className="mt-1 font-bold text-lg text-foreground">{s.v}</div>
                </div>
              ))}
              <div className="col-span-3 rounded-xl border border-border/50 bg-card p-4 shadow-soft">
                <div className="text-xs text-muted-foreground mb-3">Monthly Earnings</div>
                <div className="flex items-end gap-1.5 h-24">
                  {[40, 65, 55, 80, 70, 95, 88].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-primary/15 rounded-sm"
                      style={{ height: `${h}%` }}
                    >
                      <div className="w-full bg-primary rounded-sm" style={{ height: "30%" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section>
        <SectionHead
          eyebrow="How it works"
          title="Search. Book. Use."
          subtitle="Three steps from finding to renting."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              n: "01",
              t: "Search",
              d: "Browse thousands of items by category, location, and availability.",
            },
            { n: "02", t: "Book", d: "Select your dates and book instantly with secure payment." },
            { n: "03", t: "Use", d: "Pick up or get it delivered. Return when you're done." },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-xl border border-border/50 bg-card p-8 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300 text-left"
            >
              <div className="text-[10px] font-extrabold tracking-widest text-primary uppercase">
                {s.n}
              </div>
              <div className="mt-4 text-lg font-bold text-foreground tracking-tight">{s.t}</div>
              <p className="mt-2 text-xs font-semibold text-muted-foreground leading-relaxed">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* TRUST */}
      <Section className="bg-secondary/15 border-t border-border/40">
        <div className="grid md:grid-cols-4 gap-8 text-left">
          {[
            { v: "10,000+", l: "Items listed", i: BarChart3 },
            { v: "5,000+", l: "Active users", i: ShieldCheck },
            { v: "98%", l: "Approval rate", i: Check },
            { v: "4.9", l: "Average rating", i: Star },
          ].map((s) => (
            <div key={s.l} className="flex flex-col">
              <s.i className="h-5 w-5 text-primary shrink-0" />
              <div className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-none">
                {s.v}
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}

function Field({
  icon,
  label,
  placeholder,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
}) {
  return (
    <label className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-muted/50 transition-colors cursor-text">
      <span className="text-muted-foreground">{icon}</span>
      <span className="flex-1 min-w-0">
        <span className="block text-[11px] text-muted-foreground">{label}</span>
        <input
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          placeholder={placeholder}
        />
      </span>
    </label>
  );
}

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`section ${className}`}>
      <div className="container-rh">{children}</div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: { label: string; to: string };
}) {
  return (
    <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{eyebrow}</div>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-3 text-muted-foreground max-w-xl">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="text-sm inline-flex items-center gap-1 hover:gap-2 transition-all"
        >
          {action.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
