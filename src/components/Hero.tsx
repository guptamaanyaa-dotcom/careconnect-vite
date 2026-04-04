import { WHATSAPP_URL } from "@/lib/constants";
import { Stethoscope } from "lucide-react";

const Hero = () => (
  <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-secondary via-background to-section-alt">
    <div className="container mx-auto px-4 text-center max-w-3xl fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
        <Stethoscope size={16} />
        Respiratory & General Health Care
      </div>
      <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-4">
        Welcome to Dr. Rajneesh Gupta Clinic – Expert Care in Respiratory & General Health
      </h1>
      <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-2xl mx-auto">
        Compassionate, personalized care backed by decades of clinical experience.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-whatsapp px-6 py-3 text-base font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover transition-colors shadow-md"
        >
          Book Appointment
        </a>
        <a
          href="#about"
          className="rounded-lg border border-primary bg-card px-6 py-3 text-base font-semibold text-primary hover:bg-secondary transition-colors"
        >
          Learn More
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
