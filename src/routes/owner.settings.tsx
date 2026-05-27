import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";

export const Route = createFileRoute("/owner/settings")({
  head: () => ({ meta: [{ title: "Profile Settings — Owner" }] }),
  component: OwnerSettings,
});

function OwnerSettings() {
  return (
    <DashboardShell
      title="Profile Settings"
      sidebar={ownerSidebar}
      brandHref="/"
      brandLabel="Owner"
    >
      <div className="rounded-lg hairline bg-card p-6 max-w-2xl">
        <form className="space-y-4">
          <Field label="Display name" defaultValue="Alex Morgan" />
          <Field label="Email" defaultValue="alex@example.com" />
          <Field label="Payout method" defaultValue="Bank •••• 4421" />
          <Field label="New password" type="password" placeholder="Leave blank to keep current" />
          <div className="pt-2">
            <button className="rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90">
              Save changes
            </button>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}

function Field({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <input
        {...rest}
        className="mt-1.5 w-full hairline rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:border-foreground/40 transition-colors"
      />
    </label>
  );
}
