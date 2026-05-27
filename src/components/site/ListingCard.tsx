import { Link } from "@tanstack/react-router";
import { MapPin, Star } from "lucide-react";
import type { Listing } from "@/lib/mock-data";

export function ListingCard({ item }: { item: Listing }) {
  return (
    <Link
      to="/listings/$id"
      params={{ id: item.id }}
      className="group block rounded-xl overflow-hidden border border-border/50 bg-card shadow-soft hover:shadow-card hover:border-border/80 transition-all duration-300 hover:-translate-y-0.5"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted relative">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute top-3 right-3">
          {item.available ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-white/95 backdrop-blur-md dark:text-emerald-400 dark:bg-zinc-900/90 px-2.5 py-0.5 rounded-full shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground bg-white/90 backdrop-blur-md dark:bg-zinc-900/80 px-2.5 py-0.5 rounded-full shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60" />
              Booked
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground/80">
              {item.category}
            </div>
            <h3 className="mt-1 font-semibold text-sm truncate text-foreground group-hover:text-primary transition-colors tracking-tight">
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0 font-medium bg-secondary/60 px-1.5 py-0.5 rounded">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-foreground">{item.rating}</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
            <MapPin className="h-3 w-3 shrink-0 text-muted-foreground/70" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="text-sm shrink-0">
            <span className="font-bold text-foreground">${item.pricePerDay}</span>
            <span className="text-muted-foreground text-xs">/day</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
