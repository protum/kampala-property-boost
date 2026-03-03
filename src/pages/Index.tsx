import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import CTABlock from "@/components/CTABlock";
import heroImg from "@/assets/hero-kampala.jpg";
import { Shield, Clock, FileText, Wrench, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  { icon: CheckCircle, title: "Consistent Rent Collection", text: "Systematic follow-up and arrears tracking so you get paid on time." },
  { icon: Shield, title: "Tenant Screening & Onboarding", text: "We vet tenants and handle leases — reducing disputes from day one." },
  { icon: Wrench, title: "Fast Maintenance Coordination", text: "Issues reported, quoted, and resolved quickly. No more midnight calls." },
  { icon: FileText, title: "Clear Monthly Reporting", text: "You get a statement, incident log, and full visibility every month." },
  { icon: Clock, title: "Routine Inspections", text: "Regular property checks to protect your investment and catch issues early." },
];

const fade = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const Index = () => (
  <Layout>
    <SEOHead
      title="Property Management in Kampala"
      description="Astute Property Managers — Kampala-based rent collection, tenant management, maintenance coordination. Book a free rental audit today."
    />

    {/* Hero */}
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Kampala properties at sunset" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
      </div>
      <div className="container relative z-10 py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fade}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-primary-foreground leading-tight mb-5">
            Stop Chasing Rent.{" "}
            <span className="text-amber">Start Collecting It.</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl leading-relaxed">
            Kampala-based property management that improves rent collection, reduces tenant stress, and protects your property — with clear reporting and fast maintenance coordination.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/audit">
              <Button className="bg-amber hover:bg-amber-dark text-accent-foreground font-semibold px-8 py-3 text-base animate-pulse-glow">
                Book a Free Rental Audit
              </Button>
            </Link>
            <Link to="/kit">
              <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-3 text-base font-semibold">
                Get the Free Rent Booster Kit
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-20 bg-background">
      <div className="container">
        <h2 className="font-display text-3xl md:text-4xl text-center mb-3">
          Why Kampala Landlords <span className="text-amber">Choose Us</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">
          We handle the headaches. You keep the income.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fade}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <b.icon className="h-8 w-8 text-amber mb-3" />
              <h3 className="font-display text-lg mb-1">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Social Proof snippet */}
    <section className="py-16 bg-secondary">
      <div className="container text-center">
        <h2 className="font-display text-3xl md:text-4xl mb-8">
          Trusted by <span className="text-amber">Kampala Landlords</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            { quote: "Since they took over, I haven't had a single month of missed rent. The reporting alone is worth it.", author: "Landlord, Ntinda" },
            { quote: "I live abroad and finally feel confident that my property is being looked after properly.", author: "Diaspora Investor, Muyenga" },
          ].map((t) => (
            <blockquote key={t.author} className="bg-card border rounded-lg p-6 text-left">
              <p className="italic text-foreground/80 mb-3">"{t.quote}"</p>
              <cite className="text-sm font-semibold text-amber not-italic">— {t.author}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>

    <CTABlock />
  </Layout>
);

export default Index;
