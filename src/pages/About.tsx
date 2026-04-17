import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { GraduationCap, Linkedin, Stethoscope, HeartPulse, ShieldCheck } from "lucide-react";
import { LINKEDIN_URL } from "@/lib/constants";

const expertise = [
  "Respiratory Health & Chest Diseases",
  "Asthma Management",
  "COPD Treatment",
  "Tuberculosis Care",
  "General Medicine",
  "Preventive Healthcare",
];

const approach = [
  { icon: HeartPulse, title: "Personalized Care", desc: "Every patient receives individualized attention and treatment plans tailored to their specific needs." },
  { icon: Stethoscope, title: "Thorough Examination", desc: "Comprehensive assessments to accurately diagnose and effectively treat health conditions." },
  { icon: ShieldCheck, title: "Empathetic Care", desc: "Compassionate approach that prioritizes patient comfort and understanding." },
];

const About = () => (
  <>
    <Navbar />
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-secondary via-background to-section-alt">
        <div className="container mx-auto px-4 text-center max-w-3xl fade-in">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">About Dr. Rajneesh Gupta</h1>
          <p className="text-muted-foreground text-lg">
            Dedicated to providing exceptional respiratory and general healthcare with compassion and expertise.
          </p>
        </div>
      </section>

      {/* Biography */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-3xl fade-in">
          <div className="rounded-2xl bg-card border p-8 md:p-10 shadow-sm">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Professional Biography</h2>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                <Linkedin size={16} />
                View LinkedIn Profile
              </a>
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Dr. Rajneesh Gupta is a distinguished Pulmonologist and General Physician with over 20+ years of clinical experience. He specializes in respiratory health, chest diseases, asthma, COPD, tuberculosis care, and patient-centered treatment.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Throughout his career, Dr. Gupta has been committed to providing personalized, thorough, and empathetic care to each patient. His approach combines evidence-based medicine with a deep understanding of individual patient needs, ensuring the best possible outcomes.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Areas of Expertise</h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {expertise.map((item) => (
                <li key={item} className="flex items-center gap-2 text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-section-alt">
        <div className="container mx-auto px-4 max-w-3xl fade-in">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Education & Qualifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="font-semibold text-foreground mb-2">MBBS</h3>
              <p className="text-sm text-muted-foreground">Bachelor of Medicine, Bachelor of Surgery — Foundation in medical science and clinical practice.</p>
            </div>
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="font-semibold text-foreground mb-2">Diploma in Tuberculosis & Chest Diseases</h3>
              <p className="text-sm text-muted-foreground">Specialized training in respiratory medicine and chest diseases.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-5xl fade-in">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Treatment Approach</h2>
            <p className="text-muted-foreground">Dr. Gupta's philosophy centers on personalized, thorough, and empathetic care.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {approach.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border bg-card p-6 shadow-sm text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
);

export default About;
