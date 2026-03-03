import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import LeadForm from "@/components/LeadForm";

const Audit = () => (
  <Layout>
    <SEOHead title="Book a Free Rental Audit" description="Get a free 20-minute rental audit for your Kampala property. We'll review your rent collection, tenant management, and maintenance — no obligation." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">
          Book Your Free <span className="text-amber">Rental Audit</span>
        </h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">
          In 20 minutes, we'll review your rent collection, tenant management, and maintenance approach — and show you exactly where you're leaving money on the table.
        </p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container">
        <LeadForm formType="audit" />
      </div>
    </section>
  </Layout>
);

export default Audit;
