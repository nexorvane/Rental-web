import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";
import { listings } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/history")({
  head: () => ({ meta: [{ title: "Rental History — RentalHub" }] }),
  component: History,
});

function History() {
  return (
    <DashboardShell title="Rental History" sidebar={userSidebar} brandHref="/" brandLabel="Renter">
      <div className="rounded-lg hairline bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface text-xs text-muted-foreground">
            <tr>
              <th className="text-left font-medium px-5 py-3">Item</th>
              <th className="text-left font-medium px-5 py-3">Date</th>
              <th className="text-left font-medium px-5 py-3">Total</th>
              <th className="text-left font-medium px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {listings.slice(3, 8).map((l, i) => (
              <tr key={l.id}>
                <td className="px-5 py-4 font-medium">{l.title}</td>
                <td className="px-5 py-4 text-muted-foreground">{`0${i + 1}`} Apr 2025</td>
                <td className="px-5 py-4">${l.pricePerDay * 3}</td>
                <td className="px-5 py-4 text-muted-foreground">Completed</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
