import { MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/site-data";

/**
 * Botón flotante de WhatsApp, fijo en pantallas móviles y también visible en escritorio.
 * REEMPLAZAR: el número de WhatsApp se configura en lib/site-data.ts (whatsappNumber).
 */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
