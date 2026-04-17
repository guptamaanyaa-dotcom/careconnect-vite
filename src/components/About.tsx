import { GraduationCap, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { LINKEDIN_URL } from "@/lib/constants";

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
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/about"
            className="inline-block rounded-lg border border-primary px-6 py-2.5 text-sm font-semibold text-primary hover:bg-secondary transition-colors"
          >
            Learn More About Dr. Gupta
          </Link>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Linkedin size={16} />
            View LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default About;
