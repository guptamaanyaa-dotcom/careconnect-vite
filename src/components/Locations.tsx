import { MapPin, Clock } from "lucide-react";
import { GOOGLE_MAPS_GURGAON, GOOGLE_MAPS_BADSHAHPUR } from "@/lib/constants";

const Locations = () => (
  <section id="locations" className="py-16 bg-card">
    <div className="container mx-auto px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10 fade-in">Clinic Locations & Working Hours</h2>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Gurgaon */}
        <div className="rounded-xl border bg-card p-6 shadow-sm fade-in">
          <div className="flex items-start gap-3 mb-4">
            <MapPin className="text-primary mt-1 shrink-0" size={20} />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Gurgaon Clinic</h3>
              <a href={GOOGLE_MAPS_GURGAON} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline">
                Bhim Nagar, Opposite Dusshera Ground<br />
                Near Aryan Hospital<br />
                Gurgaon, Haryana – 122001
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
        {/* Badshahpur */}
        <div className="rounded-xl border bg-card p-6 shadow-sm fade-in fade-in-delay-1">
          <div className="flex items-start gap-3 mb-4">
            <MapPin className="text-primary mt-1 shrink-0" size={20} />
            <div>
              <h3 className="font-semibold text-foreground mb-1">Badshahpur Clinic</h3>
              <a href={GOOGLE_MAPS_BADSHAHPUR} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-2 hover:underline">
                Sector 66, Teekli Road<br />
                Badshahpur<br />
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
);

export default Locations;
