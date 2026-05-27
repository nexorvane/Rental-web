import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";

export const Route = createFileRoute("/dashboard/notifications")({
  head: () => ({ meta: [{ title: "Notifications — RentalHub" }] }),
  component: Notifications,
});

const items = [
  {
    t: "Your booking was approved",
    s: "Sony A7 IV · Alex Morgan",
    time: "2h ago",
    kind: "success",
  },
  { t: "New message from Priya", s: "Mid-Century Walnut Sofa", time: "5h ago", kind: "info" },
  { t: "Reminder: rental ends tomorrow", s: "Tesla Model 3", time: "1d ago", kind: "info" },
  {
    t: "Booking declined",
    s: "DeWalt Drill Set — owner unavailable",
    time: "3d ago",
    kind: "warn",
  },
];

const dot: Record<string, string> = {
  success: "bg-emerald-500",
  info: "bg-primary",
  warn: "bg-amber-500",
};

function Notifications() {
  return (
    <DashboardShell title="Notifications" sidebar={userSidebar} brandHref="/" brandLabel="Renter">
      <ul className="rounded-lg hairline bg-card divide-y divide-border">
        {items.map((n, i) => (
          <li key={i} className="px-5 py-4 flex items-start gap-3">
            <span className={`mt-1.5 h-2 w-2 rounded-full ${dot[n.kind]}`} />
            <div className="flex-1">
              <div className="text-sm font-medium">{n.t}</div>
              <div className="text-xs text-muted-foreground">{n.s}</div>
            </div>
            <div className="text-xs text-muted-foreground">{n.time}</div>
          </li>
        ))}
      </ul>
    </DashboardShell>
  );
}
