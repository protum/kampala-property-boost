import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Contact = () => (
  <Layout>
    <SEOHead title="Contact Us" description="Get in touch with Astute Property Managers. Call, WhatsApp, or email us about property management in Kampala." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">Get In <span className="text-amber">Touch</span></h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">We're here to help. Reach out via phone, WhatsApp, or email.</p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container max-w-2xl">
        <div className="grid sm:grid-cols-2 gap-6">
          <a href="tel:+256752247354" className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow flex items-start gap-4">
            <Phone className="h-6 w-6 text-amber shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-lg mb-1">Call Us</h2>
              <p className="text-muted-foreground text-sm">0752-247354</p>
            </div>
          </a>
          <a href="https://wa.me/256752247354?text=Hello%2C%20I%20need%20help%20managing%20my%20rental%20property%20in%20Kampala." target="_blank" rel="noopener noreferrer" className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow flex items-start gap-4">
            <MessageCircle className="h-6 w-6 text-amber shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-lg mb-1">WhatsApp</h2>
              <p className="text-muted-foreground text-sm">0752-247354</p>
            </div>
          </a>
          <a href="mailto:prosper.tumwine.kahweza@gmail.com" className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow flex items-start gap-4">
            <Mail className="h-6 w-6 text-amber shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-lg mb-1">Email</h2>
              <p className="text-muted-foreground text-sm break-all">prosper.tumwine.kahweza@gmail.com</p>
            </div>
          </a>
          <div className="bg-card border rounded-lg p-6 flex items-start gap-4">
            <MapPin className="h-6 w-6 text-amber shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-lg mb-1">Location</h2>
              <p className="text-muted-foreground text-sm">Kampala, Uganda</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
