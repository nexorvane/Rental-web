import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";
import { listings } from "@/lib/mock-data";

export const Route = createFileRoute("/owner/bookings")({
  head: () => ({ meta: [{ title: "Bookings Received — RentalHub" }] }),
  component: OwnerBookings,
});

const rows = [
  { item: listings[0], user: "Jane Doe", dates: "May 28 — Jun 1", status: "Pending" },
  { item: listings[2], user: "Mark T.", dates: "Jun 4 — Jun 6", status: "Accepted" },
  { item: listings[4], user: "Lisa C.", dates: "Jun 10 — Jun 12", status: "Pending" },
  { item: listings[6], user: "Tom B.", dates: "Apr 02 — Apr 05", status: "Completed" },
];

const style: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Completed: "bg-muted text-muted-foreground border-border",
};

function OwnerBookings() {
  return (
    <DashboardShell
      title="Bookings Received"
      sidebar={ownerSidebar}
      brandHref="/"
      brandLabel="Owner"
    >
      <div className="rounded-lg hairline bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-xs text-muted-foreground">
            <tr>
              <th className="text-left font-medium px-5 py-3">Item</th>
              <th className="text-left font-medium px-5 py-3">User</th>
              <th className="text-left font-medium px-5 py-3">Dates</th>
              <th className="text-left font-medium px-5 py-3">Status</th>
              <th className="text-right font-medium px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="px-5 py-3 font-medium">{r.item.title}</td>
                <td className="px-5 py-3 text-muted-foreground">{r.user}</td>
                <td className="px-5 py-3 text-muted-foreground">{r.dates}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-1 rounded-md border ${style[r.status]}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  {r.status === "Pending" ? (
                    <>
                      <button className="text-xs px-3 py-1.5 rounded-md bg-primary text-primary-foreground">
                        Accept
                      </button>
                      <button className="ml-2 text-xs px-3 py-1.5 rounded-md hairline hover:bg-muted">
                        Reject
                      </button>
                    </>
                  ) : (
                    <button className="text-xs px-3 py-1.5 rounded-md hairline hover:bg-muted">
                      View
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
