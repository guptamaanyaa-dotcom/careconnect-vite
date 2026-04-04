import { Wind, Microscope, Activity, Stethoscope } from "lucide-react";

const services = [
  { icon: Wind, title: "Asthma & COPD Management", desc: "Expert diagnosis and personalized treatment plans for chronic respiratory conditions" },
  { icon: Microscope, title: "Tuberculosis & Chest Disease Diagnosis", desc: "Specialized care for TB and other chest diseases with comprehensive testing" },
  { icon: Activity, title: "Lung Function Tests & Follow-Up Care", desc: "Advanced pulmonary function testing with ongoing monitoring and support" },
  { icon: Stethoscope, title: "General Health Consultation", desc: "Comprehensive primary care for all your general health concerns and preventive care" },
];

const Services = () => (
  <section id="services" className="py-16 bg-card">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 fade-in">Featured Services</h2>
      <p className="text-muted-foreground mb-10 fade-in">Comprehensive healthcare services tailored to your needs</p>
      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {services.map((s) => (
          <div key={s.title} className="rounded-xl border bg-card p-6 text-left shadow-sm hover:shadow-md transition-shadow fade-in">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <s.icon size={22} />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
