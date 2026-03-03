import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/256752247354?text=Hello%2C%20I%20need%20help%20managing%20my%20rental%20property%20in%20Kampala."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[hsl(145,60%,40%)] hover:bg-[hsl(145,60%,35%)] text-[hsl(0,0%,100%)] rounded-full p-4 shadow-lg transition-transform hover:scale-110"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="h-6 w-6" />
  </a>
);

export default WhatsAppButton;
