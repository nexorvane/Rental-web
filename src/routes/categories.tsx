import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { categories, listings } from "@/lib/mock-data";
import { Laptop, Sofa, Car, Wrench, PartyPopper, Shirt } from "lucide-react";

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "Categories — RentalHub" }] }),
  component: Categories,
});

const iconMap = { Laptop, Sofa, Car, Wrench, PartyPopper, Shirt } as const;

function Categories() {
  return (
    <SiteShell>
      <div className="container-rh py-12 text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">All categories</h1>
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Explore everything available on RentalHub.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((c) => {
            const Icon = iconMap[c.icon as keyof typeof iconMap];
            const sample = listings.filter((l) => l.category === c.name).slice(0, 3);
            return (
              <Link
                key={c.name}
                to="/browse"
                className="rounded-xl border border-border/50 bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 hover:border-border/80 transition-all duration-300 block"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/15 text-primary flex items-center justify-center shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded">
                    {c.count.toLocaleString()} items
                  </span>
                </div>
                <div className="mt-5 font-bold text-sm text-foreground tracking-tight">
                  {c.name}
                </div>
                <div className="mt-5 flex items-center -space-x-2.5">
                  {sample.map((s) => (
                    <div
                      key={s.id}
                      className="h-9 w-9 rounded-lg overflow-hidden border border-border/60 bg-card shadow-sm transition-transform group-hover:translate-x-1 duration-300"
                    >
                      <img src={s.image} alt={s.title} className="h-full w-full object-cover" />
                    </div>
                  ))}
                  <div className="text-[10px] font-bold text-muted-foreground/80 pl-4 uppercase tracking-wider">
                    Preview items
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
