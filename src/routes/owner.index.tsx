import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell, StatCard } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";
import { listings } from "@/lib/mock-data";

export const Route = createFileRoute("/owner/")({
  head: () => ({ meta: [{ title: "Owner Dashboard — RentalHub" }] }),
  component: OwnerOverview,
});

function OwnerOverview() {
  return (
    <DashboardShell
      title="Overview"
      subtitle="A snapshot of your rental business."
      sidebar={ownerSidebar}
      brandHref="/"
      brandLabel="Owner"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Listings" value="24" hint="3 drafts" />
        <StatCard label="Active Bookings" value="11" hint="2 ending soon" />
        <StatCard label="Earnings (MTD)" value="$3,482" hint="+12% vs last month" />
        <StatCard label="Requests" value="6" hint="2 awaiting reply" />
      </div>

      <div className="mt-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div className="rounded-lg hairline bg-card">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-sm font-semibold">Earnings — last 7 months</h2>
            <span className="text-xs text-muted-foreground">USD</span>
          </div>
          <div className="p-5">
            <div className="flex items-end gap-2 h-44">
              {[820, 1240, 980, 1650, 1320, 2120, 1980].map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-primary/15 rounded-sm relative"
                    style={{ height: `${(v / 2200) * 100}%` }}
                  >
                    <div
                      className="w-full bg-primary rounded-sm absolute bottom-0"
                      style={{ height: "55%" }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    {["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg hairline bg-card">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-sm font-semibold">Latest requests</h2>
          </div>
          <ul className="divide-y divide-border">
            {listings.slice(0, 4).map((l, i) => (
              <li key={l.id} className="px-5 py-3 flex items-center gap-3">
                <div className="h-9 w-9 rounded-md overflow-hidden bg-muted shrink-0">
                  <img src={l.image} alt={l.title} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{l.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {["Jane", "Mark", "Lisa", "Tom"][i]} · 3 days
                  </div>
                </div>
                <button className="text-xs px-2.5 py-1 rounded-md bg-primary text-primary-foreground">
                  Accept
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}
