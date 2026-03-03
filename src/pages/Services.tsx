import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import CTABlock from "@/components/CTABlock";
import { Shield, Banknote, Wrench, ClipboardCheck, FileBarChart } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { icon: Banknote, title: "Rent Collection & Arrears Control", desc: "We follow up with tenants systematically, track arrears, and escalate professionally. You stop chasing — we handle it." },
  { icon: Shield, title: "Tenant Onboarding & Lease Administration", desc: "From screening and reference checks to lease preparation and move-in coordination. Start every tenancy right." },
  { icon: Wrench, title: "Maintenance Coordination", desc: "Tenants report issues to us. We get quotes, supervise repairs, and keep you informed — fast." },
  { icon: ClipboardCheck, title: "Routine Inspections & Compliance Follow-ups", desc: "Regular property visits to check condition, ensure lease compliance, and catch problems before they escalate." },
  { icon: FileBarChart, title: "Landlord Reporting", desc: "Monthly financial statement plus incident log. No guesswork — just clear, actionable data on your property." },
];

const fade = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const Services = () => (
  <Layout>
    <SEOHead title="Property Management Services" description="Rent collection, tenant management, maintenance coordination, inspections, and monthly reporting — all handled for Kampala landlords." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">Our <span className="text-amber">Services</span></h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">Everything you need to protect your rental income and your property — without the stress.</p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container space-y-8 max-w-3xl">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fade}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="flex gap-5 items-start bg-card border rounded-lg p-6"
          >
            <s.icon className="h-10 w-10 text-amber shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-xl mb-1">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>

    <CTABlock variant="light" />
  </Layout>
);

export default Services;
