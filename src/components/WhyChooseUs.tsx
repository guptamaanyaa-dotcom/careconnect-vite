import { ShieldCheck, Clock, Users, ThumbsUp } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "20+ Years Experience", desc: "Decades of trusted clinical expertise" },
  { icon: Users, title: "Patient-First Approach", desc: "Your health and comfort is our priority" },
  { icon: Clock, title: "Convenient Timings", desc: "Flexible hours across two locations" },
  { icon: ThumbsUp, title: "Evidence-Based Care", desc: "Modern treatment protocols and diagnostics" },
];

const WhyChooseUs = () => (
  <section className="py-16 bg-section-alt">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 fade-in">Why Choose Us</h2>
      <p className="text-muted-foreground mb-10 max-w-2xl mx-auto fade-in">
        Dedicated to providing exceptional healthcare with a focus on respiratory health and overall wellness
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((r) => (
          <div key={r.title} className="rounded-xl bg-card p-6 shadow-sm hover:shadow-md transition-shadow fade-in">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <r.icon size={22} />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{r.title}</h3>
            <p className="text-sm text-muted-foreground">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
