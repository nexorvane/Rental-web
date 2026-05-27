import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { userSidebar } from "@/components/dashboard/sidebars";

export const Route = createFileRoute("/dashboard/profile")({
  head: () => ({ meta: [{ title: "Profile — RentalHub" }] }),
  component: Profile,
});

function Profile() {
  return (
    <DashboardShell
      title="Profile Settings"
      sidebar={userSidebar}
      brandHref="/"
      brandLabel="Renter"
    >
      <div className="rounded-lg hairline bg-card p-6 max-w-2xl">
        <form className="space-y-4">
          <Field label="Full name" defaultValue="Jane Doe" />
          <Field label="Email" defaultValue="jane@example.com" />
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
