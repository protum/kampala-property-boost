import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import CTABlock from "@/components/CTABlock";
import { Target, Eye, ShieldCheck } from "lucide-react";

const About = () => (
  <Layout>
    <SEOHead title="About Us" description="Meet Astute Property Managers — Kampala's dedicated property management team focused on protecting landlords' rental income." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">About <span className="text-amber">Astute</span></h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">We exist for one reason: to make property ownership in Kampala stress-free and profitable.</p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container max-w-3xl space-y-8">
        <div className="prose prose-neutral max-w-none">
          <p className="text-lg leading-relaxed text-foreground/80">
            Astute Property Managers was founded with a clear mission — to bring professionalism, accountability, and transparency to rental property management in Kampala. Too many landlords lose income to late payments, unmanaged maintenance, and poor tenant relationships. We fix that.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            Our team is based in Kampala and understands the local rental market inside out. Whether you own a single apartment in Ntinda or a multi-unit block in Muyenga, we provide the same disciplined, responsive management approach.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 pt-4">
          {[
            { icon: Target, title: "Our Mission", text: "To make every landlord in Kampala feel confident, informed, and in control of their property investment." },
            { icon: Eye, title: "Our Vision", text: "To set the standard for professional property management in Uganda — trusted by landlords across the country." },
            { icon: ShieldCheck, title: "Our Values", text: "Transparency. Accountability. Speed. Every action we take is measured against these principles." },
          ].map((v) => (
            <div key={v.title} className="bg-card border rounded-lg p-5 text-center">
              <v.icon className="h-8 w-8 text-amber mx-auto mb-3" />
              <h3 className="font-display text-lg mb-1">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTABlock variant="light" />
  </Layout>
);

export default About;
