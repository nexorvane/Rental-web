import { Link } from "@tanstack/react-router";

const cols = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/" },
      { label: "Careers", to: "/" },
      { label: "Press", to: "/" },
      { label: "Blog", to: "/" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Electronics", to: "/browse" },
      { label: "Furniture", to: "/browse" },
      { label: "Vehicles", to: "/browse" },
      { label: "Tools", to: "/browse" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", to: "/" },
      { label: "Trust & Safety", to: "/" },
      { label: "Contact", to: "/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", to: "/" },
      { label: "Privacy", to: "/" },
      { label: "Cookies", to: "/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-secondary/25">
      <div className="container-rh py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-sm tracking-tight">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-[11px] font-extrabold shadow-sm shadow-primary/25">
                R
              </span>
              RentalHub
            </Link>
            <p className="mt-4 text-xs font-medium text-muted-foreground leading-relaxed max-w-xs">
              The professional way to rent, list, and manage anything. Built for time-conscious
              people.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/90">
                {c.title}
              </div>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-6 border-t border-border/50 flex flex-col md:flex-row justify-between gap-3 text-[11px] font-semibold text-muted-foreground/80 tracking-wide uppercase">
          <div>© {new Date().getFullYear()} RentalHub, Inc.</div>
          <div>Made for modern renters.</div>
        </div>
      </div>
    </footer>
  );
}
