import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const navLinks = [
  { to: "/browse", label: "Browse" },
  { to: "/categories", label: "Categories" },
  { to: "/list-item", label: "List Item" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/60 h-14 shadow-soft"
          : "bg-transparent h-16",
      )}
    >
      <div className="container-rh h-full flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-bold text-sm tracking-tight text-foreground hover:opacity-90 transition-opacity"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-[11px] font-extrabold shadow-sm shadow-primary/25">
            R
          </span>
          <span>RentalHub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors tracking-wide uppercase"
              activeProps={{ className: "text-foreground font-bold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" className="font-semibold text-xs h-8 px-3">
            <Link to="/login">Login</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="font-semibold text-xs h-8 px-3.5 bg-foreground text-background hover:bg-foreground/90 transition-all shadow-sm"
          >
            <Link to="/signup">Sign up</Link>
          </Button>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-border"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-md shadow-soft">
          <div className="container-rh py-5 flex flex-col gap-3">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-1 text-sm font-semibold text-muted-foreground hover:text-foreground tracking-wide uppercase"
                activeProps={{ className: "text-foreground font-bold" }}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2.5 pt-3 border-t border-border/40">
              <Button
                asChild
                variant="outline"
                className="flex-1 text-xs font-semibold h-9 rounded-lg"
              >
                <Link to="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
              </Button>
              <Button
                asChild
                className="flex-1 text-xs font-semibold h-9 rounded-lg bg-foreground text-background hover:bg-foreground/90"
              >
                <Link to="/signup" onClick={() => setOpen(false)}>
                  Sign up
                </Link>
              </Button>
            </div>
            <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-1">
              <span className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                Theme
              </span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
