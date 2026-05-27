import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";
import { listings } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/bookings")({
  head: () => ({ meta: [{ title: "My Bookings — RentalHub" }] }),
  component: Bookings,
});

const data = [
  { item: listings[0], dates: "May 28 — Jun 1", status: "Active" as const },
  { item: listings[2], dates: "Jun 10 — Jun 12", status: "Upcoming" as const },
  { item: listings[6], dates: "Apr 02 — Apr 05", status: "Completed" as const },
];

const statusStyle: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Upcoming: "bg-blue-50 text-blue-700 border-blue-200",
  Completed: "bg-muted text-muted-foreground border-border",
};

function Bookings() {
  return (
    <DashboardShell title="My Bookings" sidebar={userSidebar} brandHref="/" brandLabel="Renter">
      <div className="rounded-lg hairline bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-xs text-muted-foreground">
            <tr>
              <th className="text-left font-medium px-5 py-3">Item</th>
              <th className="text-left font-medium px-5 py-3">Dates</th>
              <th className="text-left font-medium px-5 py-3">Status</th>
              <th className="text-right font-medium px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((b) => (
              <tr key={b.item.id}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md overflow-hidden bg-muted shrink-0">
                      <img
                        src={b.item.image}
                        alt={b.item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium">{b.item.title}</div>
                      <div className="text-xs text-muted-foreground">{b.item.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{b.dates}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs px-2 py-1 rounded-md border ${statusStyle[b.status]}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button className="text-xs px-3 py-1.5 rounded-md hairline hover:bg-muted">
                    View
                  </button>
                  {b.status !== "Completed" && (
                    <button className="ml-2 text-xs px-3 py-1.5 rounded-md hairline hover:bg-muted">
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
