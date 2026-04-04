import { Award, Heart, ClipboardCheck } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "Experienced Pulmonologist & General Physician",
    desc: "Over 20+ years of clinical expertise in respiratory health and general medicine",
  },
  {
    icon: Heart,
    title: "Trusted Patient-Centric Healthcare",
    desc: "Compassionate care focused on your individual health needs and wellbeing",
  },
  {
    icon: ClipboardCheck,
    title: "Professional Diagnostics & Follow-Up Care",
    desc: "Comprehensive testing and continuous monitoring for optimal health outcomes",
  },
];

const Highlights = () => (
  <section className="py-16 bg-card">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 fade-in">Key Highlights</h2>
      <p className="text-muted-foreground mb-10 fade-in">Excellence in healthcare with a patient-first approach</p>
      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((h, i) => (
          <div
            key={h.title}
            className={`rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow fade-in fade-in-delay-${i + 1}`}
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <h.icon size={24} />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{h.title}</h3>
            <p className="text-sm text-muted-foreground">{h.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Highlights;
