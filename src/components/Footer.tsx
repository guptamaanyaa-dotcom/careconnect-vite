import { Link } from "react-router-dom";
import { GOOGLE_MAPS_GURGAON, GOOGLE_MAPS_BADSHAHPUR, LINKEDIN_URL } from "@/lib/constants";
import { Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-12">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 text-sm">
        {/* Brand */}
        <div>
          <h3 className="font-bold text-lg mb-2">Dr. Rajneesh Gupta Clinic</h3>
          <p className="text-primary-foreground/70">Expert Care in Respiratory & General Health</p>
        </div>
        {/* Locations */}
        <div>
          <h4 className="font-semibold mb-2">Clinic Locations</h4>
          <a href={GOOGLE_MAPS_GURGAON} target="_blank" rel="noopener noreferrer" className="block text-primary-foreground/70 hover:text-primary-foreground mb-3 transition-colors">
            Bhim Nagar, Opp. Dusshera Ground, Nr. Aryan Hospital, Gurgaon – 122001
          </a>
          <a href={GOOGLE_MAPS_BADSHAHPUR} target="_blank" rel="noopener noreferrer" className="block text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            Sector 66, Teekli Road, Badshahpur, Gurugram – 122101
          </a>
        </div>
        {/* Hours */}
        <div>
          <h4 className="font-semibold mb-2">Working Hours</h4>
          <p className="text-primary-foreground/70 mb-1"><span className="font-medium text-primary-foreground/90">Gurgaon:</span> Mon–Sat 9:30–11 AM, 6–8 PM</p>
          <p className="text-primary-foreground/70"><span className="font-medium text-primary-foreground/90">Badshahpur:</span> Mon–Sat 11:30 AM–2:30 PM</p>
        </div>
        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <div className="flex flex-col gap-1.5">
            <Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">About Us</Link>
            <a href="/#reviews" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Patient Reviews</a>
            <a href="/#cta" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Book Appointment</a>
            <Link to="/contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contact Us</Link>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <Linkedin size={14} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Dr. Rajneesh Gupta Clinic. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
