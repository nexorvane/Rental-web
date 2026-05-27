import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — RentalHub" }] }),
  component: Login,
});

function Login() {
  return (
    <SiteShell>
      <div className="container-rh py-20 max-w-md">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to your RentalHub account.</p>

        <form className="mt-8 space-y-4">
          <Field label="Email" type="email" placeholder="you@example.com" />
          <Field label="Password" type="password" placeholder="••••••••" />
          <button className="w-full rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-medium hover:bg-primary/90">
            Sign in
          </button>
        </form>

        <div className="mt-6 text-sm text-muted-foreground text-center">
          New here?{" "}
          <Link to="/signup" className="text-foreground underline underline-offset-4">
            Create an account
          </Link>
        </div>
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
      <span className="text-xs text-muted-foreground">{label}</span>
      <input
        {...rest}
        className="mt-1.5 w-full hairline rounded-md px-3 py-2.5 text-sm bg-background outline-none focus:border-foreground/40 transition-colors"
      />
    </label>
  );
}
