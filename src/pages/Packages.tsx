import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import CTABlock from "@/components/CTABlock";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const packages = [
  {
    name: "Core Collection",
    tag: "For landlords who just need reliable rent follow-up",
    features: [
      "Rent follow-up & reminders",
      "Arrears tracking & escalation",
      "Monthly financial statement",
      "Tenant communication for payments",
    ],
  },
  {
    name: "Full Management",
    tag: "The complete package for hands-off landlords",
    highlight: true,
    features: [
      "Everything in Core Collection",
      "Maintenance coordination",
      "Routine inspections",
      "Tenant onboarding & lease admin",
      "Incident handling & documentation",
    ],
  },
  {
    name: "Diaspora / VIP",
    tag: "For overseas owners who need extra visibility",
    features: [
      "Everything in Full Management",
      "Video walkthrough inspection updates",
      "Dedicated WhatsApp reporting cadence",
      "Priority maintenance response coordination",
    ],
  },
];

const fade = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const Packages = () => (
  <Layout>
    <SEOHead title="Management Packages" description="Choose from Core Collection, Full Management, or Diaspora/VIP packages for your Kampala rental property. Backed by our Clarity Guarantee." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">Our <span className="text-amber">Packages</span></h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">Pick the level that fits your property. Every package includes our Clarity Guarantee.</p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container grid md:grid-cols-3 gap-6 max-w-5xl">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fade}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`rounded-lg border p-6 flex flex-col ${pkg.highlight ? "border-amber ring-2 ring-amber/30 bg-card shadow-lg" : "bg-card"}`}
          >
            {pkg.highlight && (
              <span className="text-xs font-semibold bg-amber text-accent-foreground px-3 py-1 rounded-full self-start mb-3">Most Popular</span>
            )}
            <h2 className="font-display text-2xl mb-1">{pkg.name}</h2>
            <p className="text-sm text-muted-foreground mb-5">{pkg.tag}</p>
            <ul className="space-y-2.5 flex-1">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-amber mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Clarity Guarantee */}
      <div className="container mt-12 max-w-2xl">
        <div className="bg-secondary rounded-lg p-6 text-center border">
          <h3 className="font-display text-xl mb-2">🛡️ Clarity Guarantee</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            If your first monthly statement and arrears report is not delivered by the agreed date, we discount the management fee for that month. No excuses.
          </p>
        </div>
      </div>
    </section>

    <CTABlock />
  </Layout>
);

export default Packages;
