import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up — RentalHub" }] }),
  component: Signup,
});

function Signup() {
  return (
    <SiteShell>
      <div className="container-rh py-20 max-w-md">
        <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">Start renting or listing in minutes.</p>

        <form className="mt-8 space-y-4">
          <Field label="Full name" placeholder="Jane Doe" />
          <Field label="Email" type="email" placeholder="you@example.com" />
          <Field label="Password" type="password" placeholder="At least 8 characters" />
          <button className="w-full rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-medium hover:bg-primary/90">
            Create account
          </button>
          <p className="text-xs text-muted-foreground">
            By signing up, you agree to our Terms and Privacy Policy.
          </p>
        </form>

        <div className="mt-6 text-sm text-muted-foreground text-center">
          Already a member?{" "}
          <Link to="/login" className="text-foreground underline underline-offset-4">
            Sign in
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
