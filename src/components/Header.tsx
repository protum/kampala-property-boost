import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Packages" },
  { to: "/areas", label: "Areas" },
  { to: "/results", label: "Results" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-primary border-b border-navy-light/30">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="font-display text-xl text-primary-foreground tracking-tight">
          Astute<span className="text-amber"> Property</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === l.to
                  ? "text-amber"
                  : "text-primary-foreground/80 hover:text-amber"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+256752247354" className="text-primary-foreground/80 hover:text-amber transition-colors">
            <Phone className="h-4 w-4" />
          </a>
          <Link to="/audit">
            <Button className="bg-amber hover:bg-amber-dark text-accent-foreground font-semibold text-sm px-5 animate-pulse-glow">
              Book Free Audit
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary border-t border-navy-light/30 pb-4">
          <nav className="container flex flex-col gap-3 pt-3">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium py-1.5 ${
                  location.pathname === l.to
                    ? "text-amber"
                    : "text-primary-foreground/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link to="/audit" onClick={() => setMobileOpen(false)}>
              <Button className="bg-amber hover:bg-amber-dark text-accent-foreground font-semibold text-sm w-full mt-2">
                Book Free Audit
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
