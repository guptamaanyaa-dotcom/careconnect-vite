import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import {
  PHONE_NUMBER,
  EMAIL,
  WHATSAPP_URL,
  GOOGLE_MAPS_GURGAON,
  GOOGLE_MAPS_BADSHAHPUR,
  GURGAON_BOOKING_NAME,
  GURGAON_BOOKING_PHONE,
  BADSHAHPUR_BOOKING_NAME,
  BADSHAHPUR_BOOKING_PHONE,
} from "@/lib/constants";

const Contact = () => (
  <>
    <Navbar />
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-secondary via-background to-section-alt">
        <div className="container mx-auto px-4 text-center max-w-3xl fade-in">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-muted-foreground text-lg">
            Get in touch with us for appointments, inquiries, or any questions.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6 fade-in">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone size={18} />
                </div>
                <h3 className="font-semibold text-foreground">Contact</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Dr. Rajneesh Gupta</p>
              <a href={`tel:${PHONE_NUMBER}`} className="text-primary hover:underline font-medium">{PHONE_NUMBER}</a>
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Mail size={18} />
                </div>
                <h3 className="font-semibold text-foreground">Email</h3>
              </div>
              <a href={`mailto:${EMAIL}`} className="text-primary hover:underline font-medium break-all">{EMAIL}</a>
            </div>
          </div>

          {/* Booking */}
          <div className="mt-6 rounded-xl border bg-card p-6 shadow-sm fade-in">
            <h3 className="font-semibold text-foreground mb-4">Appointment Booking</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-foreground mb-1">Gurugram Clinic</p>
                <p className="text-sm text-muted-foreground mb-1">For booking appointments, please call:</p>
                <a href={`tel:${GURGAON_BOOKING_PHONE}`} className="text-primary hover:underline font-medium">
                  {GURGAON_BOOKING_NAME} – {GURGAON_BOOKING_PHONE}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground mb-1">Badshahpur Clinic</p>
                <p className="text-sm text-muted-foreground mb-1">For booking appointments, please call:</p>
                <a href={`tel:${BADSHAHPUR_BOOKING_PHONE}`} className="text-primary hover:underline font-medium">
                  {BADSHAHPUR_BOOKING_NAME} – {BADSHAHPUR_BOOKING_PHONE}
                </a>
              </div>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-whatsapp px-5 py-2.5 text-sm font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover transition-colors shadow-sm"
            >
              <MessageCircle size={18} />
              Book via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 bg-section-alt">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10 fade-in">Clinic Locations & Working Hours</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border bg-card p-6 shadow-sm fade-in">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Clinic 1 — Bhim Nagar</h3>
                  <a href={GOOGLE_MAPS_GURGAON} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline">
                    C/O Dr. Rajneesh Gupta Clinic<br />
                    Opposite Dusshera Ground<br />
                    Near Aryan Hospital<br />
                    Bhim Nagar, Gurgaon<br />
                    Haryana – 122001
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-primary mt-1 shrink-0" size={20} />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Monday to Saturday</p>
                  <p>9:30 AM – 11:00 AM</p>
                  <p>6:00 PM – 8:00 PM</p>
                  <p className="mt-1 font-medium text-destructive">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm fade-in">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Clinic 2 — Sector 66</h3>
                  <a href={GOOGLE_MAPS_BADSHAHPUR} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline">
                    Teekli Road<br />
                    Sector 66, Badshahpur<br />
                    Gurugram, Haryana – 122101
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="text-primary mt-1 shrink-0" size={20} />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Monday to Saturday</p>
                  <p>11:30 AM – 2:30 PM</p>
                  <p className="mt-1 font-medium text-destructive">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
);

export default Contact;
