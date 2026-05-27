import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { ArrowRight, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/list-item")({
  head: () => ({ meta: [{ title: "List your item — RentalHub" }] }),
  component: ListItem,
});

function ListItem() {
  return (
    <SiteShell>
      <div className="container-rh py-16 max-w-xl text-left">
        <div className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground/80">
          For Owners
        </div>
        <h1 className="mt-2.5 text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
          List a new item
        </h1>
        <p className="mt-3 text-sm font-semibold text-muted-foreground leading-relaxed">
          Fill out the basics — you can edit anytime from your owner dashboard.
        </p>

        <form className="mt-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
          <Field label="Title" placeholder="e.g. Sony A7 IV Mirrorless Camera" />

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Category" placeholder="Electronics" />
            <Field label="Price per day (USD)" type="number" placeholder="45" />
          </div>

          <Field label="Location" placeholder="Brooklyn, NY" />

          <label className="block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 px-1">
              Description
            </span>
            <textarea
              rows={5}
              placeholder="Describe the item, what's included, condition, and any pickup notes."
              className="mt-1.5 w-full border border-border/50 rounded-lg px-3.5 py-2.5 text-sm bg-background text-foreground outline-none focus:border-primary/45 focus:ring-1 focus:ring-primary/20 transition-all resize-none font-semibold leading-relaxed placeholder:text-muted-foreground/60"
            />
          </label>

          <label className="block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 px-1">
              Photos
            </span>
            <div className="mt-1.5 border border-dashed border-border hover:border-primary/40 bg-secondary/15 hover:bg-secondary/25 rounded-xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 group">
              <UploadCloud className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <div className="text-xs font-bold text-foreground">
                Drag and drop, or click to upload
              </div>
              <div className="text-[10px] font-semibold text-muted-foreground/75">
                PNG, JPG, or WEBP up to 10MB
              </div>
            </div>
          </label>

          <div className="pt-4 flex items-center gap-4">
            <Button
              size="lg"
              className="rounded-lg font-bold text-xs uppercase tracking-wider h-11 px-6 shadow-sm shadow-primary/25 cursor-pointer"
            >
              Publish listing <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="rounded-lg font-bold text-xs uppercase tracking-wider h-11 text-muted-foreground hover:text-foreground"
            >
              <Link to="/owner">Cancel</Link>
            </Button>
          </div>
        </form>
      </div>
    </SiteShell>
  );
}

function Field({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 px-1">
        {label}
      </span>
      <input
        {...rest}
        className="mt-1.5 w-full border border-border/50 rounded-lg px-3.5 py-2.5 text-sm bg-background text-foreground outline-none focus:border-primary/45 focus:ring-1 focus:ring-primary/20 transition-all font-semibold placeholder:text-muted-foreground/50"
      />
    </label>
  );
}
