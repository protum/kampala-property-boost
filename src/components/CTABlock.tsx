import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CTABlockProps {
  headline?: string;
  subtext?: string;
  variant?: "light" | "dark";
}

const CTABlock = ({
  headline = "Ready to Stop Chasing Rent?",
  subtext = "Book a free 20-minute Rental Audit — no obligation, just clarity.",
  variant = "dark",
}: CTABlockProps) => {
  const isDark = variant === "dark";
  return (
    <section className={`py-16 ${isDark ? "bg-primary" : "bg-secondary"}`}>
      <div className="container text-center">
        <h2 className={`font-display text-3xl md:text-4xl mb-3 ${isDark ? "text-primary-foreground" : "text-foreground"}`}>
          {headline}
        </h2>
        <p className={`mb-6 max-w-lg mx-auto ${isDark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {subtext}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/audit">
            <Button className="bg-amber hover:bg-amber-dark text-accent-foreground font-semibold px-8 py-3 text-base">
              Book Free Rental Audit
            </Button>
          </Link>
          <Link to="/kit">
            <Button variant="outline" className={`px-8 py-3 text-base font-semibold ${isDark ? "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" : ""}`}>
              Get Free Rent Booster Kit
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTABlock;
