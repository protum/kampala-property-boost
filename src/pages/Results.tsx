import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import CTABlock from "@/components/CTABlock";

const testimonials = [
  { quote: "Before Astute took over, I was constantly calling tenants for late rent. Now I just check my monthly statement and everything is handled. It's been a massive relief.", author: "Landlord, Ntinda — 8-unit apartment block" },
  { quote: "I moved to the UK three years ago and managing my property from here was a nightmare. The video walkthroughs and WhatsApp updates give me peace of mind I never had before.", author: "Diaspora Investor, Muyenga — 4-unit residential" },
];

const caseStudies = [
  {
    title: "6-Unit Apartment Block, Naguru",
    problem: "Owner was experiencing persistent late payments from 3 out of 6 tenants. No formal lease agreements in place. Maintenance requests were going unanswered, leading to tenant frustration.",
    actions: ["Drafted and executed proper lease agreements with all tenants", "Implemented structured rent follow-up with documented reminders", "Set up a maintenance reporting and coordination process", "Started monthly landlord statements"],
    results: "Within three months, all tenants were paying within the first week of the month. Maintenance turnaround improved significantly, and the owner reported feeling in control of their property for the first time.",
  },
  {
    title: "12-Unit Mixed-Use Building, Kiwatule",
    problem: "High turnover among tenants. Owner had no formal onboarding process and was losing income during vacancy periods. No records of inspections or incidents.",
    actions: ["Introduced a structured tenant onboarding process with proper screening", "Conducted an initial full inspection and documented findings", "Created incident logs and began routine quarterly inspections", "Improved listing and marketing during vacancies"],
    results: "Turnover reduced noticeably over six months. The owner now receives clear documentation after each inspection and has a reliable record of property condition and tenant compliance.",
  },
];

const Results = () => (
  <Layout>
    <SEOHead title="Results & Testimonials" description="Real results from Kampala landlords who trust Astute Property Managers with their rental properties." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">Real <span className="text-amber">Results</span></h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">Don't take our word for it — see what our clients say and how we've helped Kampala landlords.</p>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16 bg-background">
      <div className="container max-w-3xl space-y-6">
        <h2 className="font-display text-2xl mb-6 text-center">What Landlords Say</h2>
        {testimonials.map((t) => (
          <blockquote key={t.author} className="bg-card border rounded-lg p-6">
            <p className="italic text-foreground/80 mb-3 leading-relaxed">"{t.quote}"</p>
            <cite className="text-sm font-semibold text-amber not-italic">— {t.author}</cite>
          </blockquote>
        ))}
      </div>
    </section>

    {/* Case Studies */}
    <section className="py-16 bg-secondary">
      <div className="container max-w-3xl space-y-8">
        <h2 className="font-display text-2xl mb-6 text-center">Case Studies</h2>
        {caseStudies.map((cs) => (
          <div key={cs.title} className="bg-card border rounded-lg p-6">
            <h3 className="font-display text-xl text-amber mb-3">{cs.title}</h3>
            <div className="space-y-3 text-sm">
              <div><strong className="text-foreground">Problem:</strong> <span className="text-muted-foreground">{cs.problem}</span></div>
              <div>
                <strong className="text-foreground">Actions Taken:</strong>
                <ul className="list-disc list-inside text-muted-foreground mt-1 space-y-1">
                  {cs.actions.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
              <div><strong className="text-foreground">Results:</strong> <span className="text-muted-foreground">{cs.results}</span></div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <CTABlock />
  </Layout>
);

export default Results;
