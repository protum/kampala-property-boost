import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, CheckCircle } from "lucide-react";

const ThankYou = () => (
  <Layout>
    <SEOHead title="Thank You" description="Thanks for reaching out to Astute Property Managers. We'll be in touch soon." />

    <section className="py-24 bg-background">
      <div className="container text-center max-w-lg">
        <CheckCircle className="h-16 w-16 text-amber mx-auto mb-6" />
        <h1 className="font-display text-4xl mb-3">Thank You!</h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          We've received your details. A member of our team will reach out within 24 hours to schedule your session.
        </p>

        <h2 className="font-display text-xl mb-4">What Happens Next?</h2>
        <ol className="text-left space-y-3 mb-8 text-sm">
          <li className="flex gap-3"><span className="font-semibold text-amber">1.</span> We review your property details</li>
          <li className="flex gap-3"><span className="font-semibold text-amber">2.</span> We call or WhatsApp you to confirm a convenient time</li>
          <li className="flex gap-3"><span className="font-semibold text-amber">3.</span> You get a clear, no-obligation breakdown of how we can help</li>
        </ol>

        <p className="text-sm text-muted-foreground mb-4">Can't wait? Reach out now:</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="tel:+256752247354">
            <Button className="bg-amber hover:bg-amber-dark text-accent-foreground font-semibold gap-2">
              <Phone className="h-4 w-4" /> Call 0752-247354
            </Button>
          </a>
          <a href="https://wa.me/256752247354?text=Hello%2C%20I%20just%20submitted%20my%20details%20on%20your%20website." target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="font-semibold gap-2">
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  </Layout>
);

export default ThankYou;
