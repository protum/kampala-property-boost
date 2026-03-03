import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import CTABlock from "@/components/CTABlock";
import { MapPin } from "lucide-react";

const areas = [
  { name: "Ntinda", desc: "A busy residential and commercial hub — high tenant demand and strong rental returns." },
  { name: "Naguru", desc: "Upmarket neighbourhood with growing apartment developments and professional tenants." },
  { name: "Bukoto", desc: "Popular with expats and young professionals; steady rental market." },
  { name: "Naalya", desc: "Fast-growing residential area with modern estates and family housing." },
  { name: "Kira / Kiira", desc: "Expanding suburbs with affordable housing and good occupancy rates." },
  { name: "Najjera", desc: "Emerging neighbourhood with new builds and value-oriented tenants." },
  { name: "Kiwatule", desc: "Well-connected area popular for mid-range rentals." },
  { name: "Muyenga", desc: "Premium hillside location favoured by diplomats and corporate tenants." },
  { name: "Kansanga", desc: "Vibrant area with a mix of residential and commercial property." },
  { name: "Ggaba", desc: "Lakeside suburb with peaceful living and growing rental potential." },
  { name: "Lubowa", desc: "Upscale new developments along the Entebbe Road corridor." },
  { name: "Entebbe Road Corridor", desc: "Rapid development zone with high-rise apartments and commercial spaces." },
  { name: "Nansana", desc: "Affordable suburban area with high tenant density." },
  { name: "Wakiso (Select Zones)", desc: "Strategic locations within Wakiso offering value investment opportunities." },
];

const Areas = () => (
  <Layout>
    <SEOHead title="Areas We Serve in Kampala" description="Property management services in Ntinda, Naguru, Bukoto, Naalya, Kira, Muyenga, Kansanga, and more Kampala neighbourhoods." />

    <section className="py-20 bg-primary">
      <div className="container text-center">
        <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-3">Areas We <span className="text-amber">Serve</span></h1>
        <p className="text-primary-foreground/70 max-w-lg mx-auto">We manage properties across Kampala's most active rental neighbourhoods.</p>
      </div>
    </section>

    <section className="py-16 bg-background">
      <div className="container grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
        {areas.map((a) => (
          <div key={a.name} className="bg-card border rounded-lg p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-amber" />
              <h2 className="font-display text-lg">{a.name}</h2>
            </div>
            <p className="text-sm text-muted-foreground">{a.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <CTABlock variant="light" headline="Own property in one of these areas?" subtext="Let's talk about how we can help protect your rental income." />
  </Layout>
);

export default Areas;
