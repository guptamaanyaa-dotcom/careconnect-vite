import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/constants";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Reviews", to: "/#reviews" },
  { label: "Contact Us", to: "/contact" },
  { label: "Appointment", to: "/#cta" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const renderLink = (link: { label: string; to: string }, onClick?: () => void) => {
    const [path, hash] = link.to.split("#");
    // If we're already on the target path and link has a hash, use anchor for smooth scroll
    if (hash && location.pathname === (path || "/")) {
      return (
        <a
          key={link.to}
          href={`#${hash}`}
          onClick={onClick}
          className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
        >
          {link.label}
        </a>
      );
    }
    return (
      <Link
        key={link.to}
        to={link.to}
        onClick={onClick}
        className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
      >
        {link.label}
      </Link>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex flex-col">
          <span className="text-lg font-bold text-foreground">Dr. Rajneesh Gupta Clinic</span>
          <span className="text-xs text-muted-foreground">Respiratory & General Health Care</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => renderLink(link))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover transition-colors"
          >
            Book Appointment
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground" aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-card border-t px-4 pb-4 space-y-3 pt-3">
          {navLinks.map((link) => (
            <div key={link.to} className="block py-1">
              {renderLink(link, () => setOpen(false))}
            </div>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-whatsapp-foreground text-center hover:bg-whatsapp-hover transition-colors"
          >
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
