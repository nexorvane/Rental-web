import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";
import { ListingCard } from "@/components/site/ListingCard";
import { listings } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/saved")({
  head: () => ({ meta: [{ title: "Saved Items — RentalHub" }] }),
  component: Saved,
});

function Saved() {
  return (
    <DashboardShell title="Saved Items" sidebar={userSidebar} brandHref="/" brandLabel="Renter">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {listings.slice(0, 6).map((l) => (
          <ListingCard key={l.id} item={l} />
        ))}
      </div>
    </DashboardShell>
  );
}
