import { GraduationCap } from "lucide-react";

const About = () => (
  <section id="about" className="py-16 bg-section-alt">
    <div className="container mx-auto px-4 max-w-3xl fade-in">
      <div className="rounded-2xl bg-card p-8 md:p-10 shadow-sm text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <GraduationCap size={28} />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Meet Dr. Rajneesh Gupta</h2>
        <p className="text-muted-foreground mb-4 leading-relaxed">
          Dr. Rajneesh Gupta is a highly experienced Pulmonologist and General Physician with over 20+ years of clinical experience. He specializes in respiratory health, chest diseases, asthma, COPD, tuberculosis care, and patient-centered treatment.
        </p>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          With qualifications including MBBS and a Diploma in Tuberculosis & Chest Diseases, Dr. Gupta is committed to providing thorough, empathetic care with clear communication and evidence-based treatment.
        </p>
        <a
          href="#locations"
          className="inline-block rounded-lg border border-primary px-6 py-2.5 text-sm font-semibold text-primary hover:bg-secondary transition-colors"
        >
          Learn More About Dr. Gupta
        </a>
      </div>
    </div>
  </section>
);

export default About;
