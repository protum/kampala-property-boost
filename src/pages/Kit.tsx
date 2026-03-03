import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import LeadForm from "@/components/LeadForm";

const Kit = () => (
  <Layout>
    <SEOHead title="Free Kampala Landlord Rent Booster Kit" description="Download the free Kampala Landlord Rent Booster Kit — practical tips to improve rent collection, reduce vacancies, and protect your investment." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">
          Free <span className="text-amber">Rent Booster Kit</span>
        </h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">
          Get the Kampala Landlord Rent Booster Kit (PDF) — practical, no-fluff tips to collect rent faster, reduce vacancies, and protect your property.
        </p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container">
        <LeadForm formType="kit" />
      </div>
    </section>
  </Layout>
);

export default Kit;
