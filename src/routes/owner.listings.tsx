import { createFileRoute, Link } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";
import { listings } from "@/lib/mock-data";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/owner/listings")({
  head: () => ({ meta: [{ title: "My Listings — Owner — RentalHub" }] }),
  component: OwnerListings,
});

function OwnerListings() {
  return (
    <DashboardShell title="My Listings" sidebar={ownerSidebar} brandHref="/" brandLabel="Owner">
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-muted-foreground">{listings.length} total listings</p>
        <Link
          to="/owner/new"
          className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> Add new
        </Link>
      </div>

      <div className="rounded-lg hairline bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-xs text-muted-foreground">
            <tr>
              <th className="text-left font-medium px-5 py-3">Item</th>
              <th className="text-left font-medium px-5 py-3">Price</th>
              <th className="text-left font-medium px-5 py-3">Status</th>
              <th className="text-right font-medium px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {listings.map((l) => (
              <tr key={l.id}>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md overflow-hidden bg-muted shrink-0">
                      <img src={l.image} alt={l.title} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <div className="font-medium">{l.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {l.category} · {l.location}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">${l.pricePerDay}/day</td>
                <td className="px-5 py-3">
                  {l.available ? (
                    <span className="text-xs px-2 py-1 rounded-md border bg-emerald-50 text-emerald-700 border-emerald-200">
                      Active
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-1 rounded-md border bg-muted text-muted-foreground border-border">
                      Booked
                    </span>
                  )}
                </td>
                <td className="px-5 py-3 text-right">
                  <button className="text-xs px-3 py-1.5 rounded-md hairline hover:bg-muted">
                    Edit
                  </button>
                  <button className="ml-2 text-xs px-3 py-1.5 rounded-md hairline hover:bg-muted text-destructive">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
