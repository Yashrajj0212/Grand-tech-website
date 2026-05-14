import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phone = "918936882288";
  const message = encodeURIComponent(
    "Hello, I would like to book a home appliance repair service."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="h-8 w-8" />
    </a>
  );
}