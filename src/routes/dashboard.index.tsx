import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell, StatCard } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";
import { listings } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Dashboard — RentalHub" }] }),
  component: UserOverview,
});

function UserOverview() {
  return (
    <DashboardShell
      title="Welcome back, Jane"
      subtitle="Here's what's happening with your rentals."
      sidebar={userSidebar}
      brandHref="/"
      brandLabel="Renter"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Bookings" value="2" hint="1 ending soon" />
        <StatCard label="Upcoming Rentals" value="3" hint="Next: Friday" />
        <StatCard label="Saved Items" value="14" />
        <StatCard label="Messages" value="4" hint="2 unread" />
      </div>

      <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div className="rounded-lg hairline bg-card">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold">Upcoming bookings</h2>
          </div>
          <ul className="divide-y divide-border">
            {listings.slice(0, 3).map((l) => (
              <li key={l.id} className="px-5 py-4 flex items-center gap-4">
                <div className="h-12 w-12 rounded-md overflow-hidden bg-muted shrink-0">
                  <img src={l.image} alt={l.title} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{l.title}</div>
                  <div className="text-xs text-muted-foreground">
                    May 28 — Jun 1 · ${l.pricePerDay}/day
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-md hairline text-muted-foreground">
                  Confirmed
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg hairline bg-card p-5">
          <h2 className="text-sm font-semibold">Activity</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              "Booking confirmed for Sony A7 IV",
              "Owner sent a message about pickup",
              "Saved Tesla Model 3 — Weekend",
              "Review request from Marcus",
            ].map((a, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="text-muted-foreground">{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}
