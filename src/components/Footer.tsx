import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl mb-3">
            Astute<span className="text-amber"> Property</span>
          </h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
            Kampala's trusted property management partner — clear reporting, reliable rent collection, and fast maintenance coordination.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg mb-3">Quick Links</h4>
          <nav className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/services" className="hover:text-amber transition-colors">Services</Link>
            <Link to="/packages" className="hover:text-amber transition-colors">Packages</Link>
            <Link to="/areas" className="hover:text-amber transition-colors">Areas We Serve</Link>
            <Link to="/results" className="hover:text-amber transition-colors">Results</Link>
            <Link to="/audit" className="hover:text-amber transition-colors">Book Free Rental Audit</Link>
            <Link to="/kit" className="hover:text-amber transition-colors">Get Rent Booster Kit</Link>
          </nav>
        </div>

        <div>
          <h4 className="font-display text-lg mb-3">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <a href="tel:+256752247354" className="flex items-center gap-2 hover:text-amber transition-colors">
              <Phone className="h-4 w-4 shrink-0" /> 0752-247354
            </a>
            <a href="mailto:prosper.tumwine.kahweza@gmail.com" className="flex items-center gap-2 hover:text-amber transition-colors">
              <Mail className="h-4 w-4 shrink-0" /> prosper.tumwine.kahweza@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" /> Kampala, Uganda
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Astute Property Managers. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
