import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg hover:bg-whatsapp-hover hover:scale-110 transition-all"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);

export default FloatingWhatsApp;
