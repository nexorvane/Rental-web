import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ownerSidebar } from "@/components/dashboard/sidebars";

export const Route = createFileRoute("/owner/new")({
  head: () => ({ meta: [{ title: "Add New Item — RentalHub" }] }),
  component: NewItem,
});

function NewItem() {
  return (
    <DashboardShell title="Add New Item" sidebar={ownerSidebar} brandHref="/" brandLabel="Owner">
      <div className="rounded-lg hairline bg-card p-6 max-w-2xl">
        <form className="space-y-5">
          <Field label="Title" placeholder="Sony A7 IV Mirrorless Camera" />
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Category" placeholder="Electronics" />
            <Field label="Price per day (USD)" type="number" placeholder="45" />
          </div>
          <Field label="Location" placeholder="Brooklyn, NY" />
          <label className="block">
            <span className="text-xs text-muted-foreground">Description</span>
            <textarea
              rows={5}
              placeholder="Describe the item, what's included, condition."
              className="mt-1.5 w-full hairline rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:border-foreground/40 resize-none"
            />
          </label>
          <label className="block">
            <span className="text-xs text-muted-foreground">Photos</span>
            <div className="mt-1.5 hairline rounded-lg p-8 text-center text-sm text-muted-foreground hover:bg-muted/40 cursor-pointer">
              Drag and drop, or click to upload
            </div>
          </label>
          <div className="pt-2">
            <button className="rounded-lg bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-primary/90">
              Publish listing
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
