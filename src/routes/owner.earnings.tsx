import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell, StatCard } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";

export const Route = createFileRoute("/owner/earnings")({
  head: () => ({ meta: [{ title: "Earnings — RentalHub" }] }),
  component: Earnings,
});

const months = [
  { m: "Nov", v: 820 },
  { m: "Dec", v: 1240 },
  { m: "Jan", v: 980 },
  { m: "Feb", v: 1650 },
  { m: "Mar", v: 1320 },
  { m: "Apr", v: 2120 },
  { m: "May", v: 1980 },
];

function Earnings() {
  return (
    <DashboardShell title="Earnings" sidebar={ownerSidebar} brandHref="/" brandLabel="Owner">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="This month" value="$1,980" hint="+12% vs Apr" />
        <StatCard label="Pending payout" value="$420" hint="Next on Jun 1" />
        <StatCard label="Lifetime" value="$18,420" />
        <StatCard label="Avg / booking" value="$142" />
      </div>

      <div className="mt-8 rounded-lg hairline bg-card p-6">
        <h2 className="text-sm font-semibold mb-6">Monthly summary</h2>
        <div className="flex items-end gap-3 h-56">
          {months.map((m) => (
            <div key={m.m} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-primary/15 rounded-sm"
                style={{ height: `${(m.v / 2200) * 100}%` }}
              >
                <div className="w-full bg-primary rounded-sm" style={{ height: "55%" }} />
              </div>
              <span className="text-[11px] text-muted-foreground">{m.m}</span>
              <span className="text-[11px]">${m.v}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
