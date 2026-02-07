import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "917569529960";
  const message = encodeURIComponent("Hi Bhargav! I found your portfolio and would like to connect.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 hover:shadow-green-500/50 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="text-white" size={28} />

      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-secondary text-foreground text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
    </a>
  );
};

export default WhatsAppButton;
