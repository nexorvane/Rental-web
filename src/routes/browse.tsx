import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { ListingCard } from "@/components/site/ListingCard";
import { categories, listings } from "@/lib/mock-data";
import { Search } from "lucide-react";

export const Route = createFileRoute("/browse")({
  head: () => ({ meta: [{ title: "Browse — RentalHub" }] }),
  component: Browse,
});

function Browse() {
  const [cat, setCat] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState(200);
  const [availOnly, setAvailOnly] = useState(false);
  const [q, setQ] = useState("");

  const filtered = listings.filter((l) => {
    if (cat && l.category !== cat) return false;
    if (l.pricePerDay > maxPrice) return false;
    if (availOnly && !l.available) return false;
    if (q && !l.title.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <SiteShell>
      <div className="container-rh py-12">
        <div className="mb-10 text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Browse listings
          </h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {filtered.length} results found
          </p>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          <aside className="lg:sticky lg:top-20 lg:self-start space-y-6 pb-6 text-left">
            <Filter label="Search">
              <div className="flex items-center gap-2 border border-border/50 bg-card rounded-lg px-3.5 py-2.5 shadow-soft focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
                <Search className="h-4 w-4 text-muted-foreground/75" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search items"
                  className="bg-transparent text-sm text-foreground outline-none w-full placeholder:text-muted-foreground/70"
                />
              </div>
            </Filter>

            <Filter label="Category">
              <div className="space-y-1 bg-card border border-border/50 rounded-xl p-2 shadow-soft">
                <button
                  onClick={() => setCat(null)}
                  className={`block text-[11px] font-bold uppercase tracking-wider w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${!cat ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25" : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"}`}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setCat(c.name)}
                    className={`block text-[11px] font-bold uppercase tracking-wider w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${cat === c.name ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25" : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </Filter>

            <Filter label={`Max price · $${maxPrice}/day`}>
              <div className="bg-card border border-border/50 rounded-xl p-4 shadow-soft">
                <input
                  type="range"
                  min={10}
                  max={200}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-muted-foreground/80 mt-1 uppercase tracking-wide">
                  <span>$10</span>
                  <span>$200</span>
                </div>
              </div>
            </Filter>

            <Filter label="Availability">
              <div className="bg-card border border-border/50 rounded-xl p-4 shadow-soft">
                <label className="flex items-center gap-2.5 text-xs font-semibold text-foreground/90 uppercase tracking-wide cursor-pointer">
                  <input
                    type="checkbox"
                    checked={availOnly}
                    onChange={(e) => setAvailOnly(e.target.checked)}
                    className="h-4 w-4 accent-primary rounded border-border"
                  />
                  Available now
                </label>
              </div>
            </Filter>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="rounded-xl border border-border/50 bg-card p-16 text-center text-muted-foreground font-semibold text-xs uppercase tracking-wider shadow-soft">
                No listings match your filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((l) => (
                  <ListingCard key={l.id} item={l} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

function Filter({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest font-extrabold text-muted-foreground/90 mb-2.5 px-1">
        {label}
      </div>
      {children}
    </div>
  );
}
