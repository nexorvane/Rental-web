import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { listings } from "@/lib/mock-data";
import { MapPin, Star, ChevronLeft, Calendar, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/listings/$id")({
  loader: ({ params }) => {
    const item = listings.find((l) => l.id === params.id);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.item.title ?? "Listing"} — RentalHub` }],
  }),
  component: ItemDetail,
  notFoundComponent: () => (
    <SiteShell>
      <div className="container-rh py-24 text-center">
        <h1 className="text-2xl font-bold">Listing not found</h1>
        <Link to="/browse" className="mt-4 inline-block text-primary text-sm font-semibold">
          Back to browse
        </Link>
      </div>
    </SiteShell>
  ),
  errorComponent: ({ reset }) => (
    <SiteShell>
      <div className="container-rh py-24 text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <Button onClick={reset} className="mt-4 font-semibold text-xs h-9">
          Try again
        </Button>
      </div>
    </SiteShell>
  ),
});

function ItemDetail() {
  const { item } = Route.useLoaderData();
  const [days, setDays] = useState(3);

  const subtotal = item.pricePerDay * days;
  const fee = Math.round(subtotal * 0.08);
  const total = subtotal + fee;

  return (
    <SiteShell>
      <div className="container-rh py-10 text-left">
        <Link
          to="/browse"
          className="inline-flex items-center gap-1 text-[11px] uppercase font-bold tracking-wider text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" /> Back to browse
        </Link>

        <div className="mt-6 grid lg:grid-cols-[1.5fr_1fr] gap-10">
          <div>
            <div className="rounded-xl overflow-hidden border border-border/50 bg-muted aspect-[4/3] shadow-soft">
              <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
            </div>

            <div className="mt-6">
              <div className="text-[10px] uppercase tracking-widest font-extrabold text-primary">
                {item.category}
              </div>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                {item.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground/80">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground/70" /> {item.location}
                </span>
                <span className="h-3 w-px bg-border/80" />
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-foreground">{item.rating}</span>
                  <span className="font-normal text-muted-foreground">
                    ({item.reviews} reviews)
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-base font-bold text-foreground tracking-tight uppercase tracking-wider text-[11px] text-muted-foreground/90">
                About this item
              </h2>
              <p className="mt-3.5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </div>

            <div className="mt-10 rounded-xl border border-border/50 bg-card p-6 shadow-soft">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/90">
                Availability
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {Array.from({ length: 28 }).map((_, i) => {
                  const off = [4, 5, 11, 17, 18];
                  const blocked = off.includes(i);
                  return (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-lg text-xs font-bold flex items-center justify-center border transition-all ${
                        blocked
                          ? "bg-secondary/40 text-muted-foreground/50 border-transparent line-through"
                          : "bg-background border-border/60 hover:bg-primary/10 hover:border-primary/30 text-foreground cursor-pointer"
                      }`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/90">
                Listed by
              </h2>
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-border/50 bg-card p-5 shadow-soft">
                <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg shadow-sm border border-primary/10 shrink-0">
                  {item.owner.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-foreground">{item.owner.name}</div>
                  <div className="text-xs font-medium text-muted-foreground mt-0.5">
                    Joined {item.owner.joined} · ★ {item.owner.rating}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="font-semibold text-xs rounded-lg px-4 h-8 shrink-0"
                >
                  Message
                </Button>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/90">
                Reviews ({item.reviews})
              </h2>
              <div className="mt-4 space-y-4">
                {[
                  {
                    n: "Sara K.",
                    r: 5,
                    c: "Perfect condition, exactly as described. Smooth handoff.",
                  },
                  { n: "James L.", r: 5, c: "Owner was responsive and the gear was top-quality." },
                  { n: "Maya P.", r: 4, c: "Great experience overall, would rent again." },
                ].map((rv, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border/50 bg-card p-5 shadow-soft"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm font-bold text-foreground">{rv.n}</div>
                      <div className="flex items-center gap-1 text-xs font-semibold bg-secondary/80 px-1.5 py-0.5 rounded text-foreground">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span>{rv.r}.0</span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs font-semibold text-muted-foreground leading-relaxed">
                      {rv.c}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-border/50 bg-card p-6 shadow-card">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <span className="text-3xl font-extrabold text-foreground">
                    ${item.pricePerDay}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {" "}
                    /day
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold bg-secondary/70 px-2 py-0.5 rounded text-foreground">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span>{item.rating}</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <DateField label="Start" />
                <DateField label="End" />
              </div>

              <div className="mt-4">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 px-1">
                  Days
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1.5 w-full border border-border/50 rounded-lg px-3.5 py-2.5 text-sm bg-background text-foreground outline-none focus:border-primary/45 focus:ring-1 focus:ring-primary/20 transition-all font-semibold"
                />
              </div>

              <div className="mt-6 space-y-3 text-xs font-semibold border-t border-border/40 pt-4">
                <Row l={`$${item.pricePerDay} × ${days} days`} v={`$${subtotal}`} />
                <Row l="Service fee (8%)" v={`$${fee}`} />
                <div className="pt-3 border-t border-border/40 flex justify-between text-sm font-bold text-foreground">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <Button
                disabled={!item.available}
                className="mt-6 w-full h-11 font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm shadow-primary/25 cursor-pointer"
              >
                {item.available ? "Book now" : "Currently unavailable"}
              </Button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/90">
                <Shield className="h-4 w-4 text-primary shrink-0" /> Protected by RentalHub
                Guarantee
              </div>
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}

function DateField({ label }: { label: string }) {
  return (
    <label className="border border-border/50 bg-card rounded-lg px-3 py-2 flex items-center gap-2 cursor-pointer focus-within:border-primary/45 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
      <Calendar className="h-4 w-4 text-muted-foreground/75 shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-[9px] font-bold uppercase text-muted-foreground/80 tracking-wider leading-none">
          {label}
        </div>
        <input
          className="w-full bg-transparent text-xs font-semibold text-foreground outline-none mt-0.5"
          placeholder="Add date"
        />
      </div>
    </label>
  );
}

function Row({ l, v }: { l: string; v: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{l}</span>
      <span className="text-foreground font-semibold">{v}</span>
    </div>
  );
}
