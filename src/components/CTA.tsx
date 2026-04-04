import { WHATSAPP_URL } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

const CTA = () => (
  <section id="cta" className="py-16 bg-gradient-to-r from-primary to-primary/90">
    <div className="container mx-auto px-4 text-center fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
        Ready to Take Care of Your Health?
      </h2>
      <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
        Schedule an appointment today and experience compassionate, expert healthcare
      </p>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-6 py-3 text-base font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover transition-colors shadow-lg"
      >
        <MessageCircle size={20} />
        Book Your Appointment
      </a>
    </div>
  </section>
);

export default CTA;
