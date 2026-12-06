import { whatsappHref } from "@/lib/links";

/** Link do Google Maps para "Como chegar", sem chave de API nem script de terceiros na página. */
export function mapsSearchHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** WhatsApp com a mensagem pronta; sem número configurado, volta para a página de pacotes (nunca um link quebrado). */
export function bookingHref(whatsapp: string | null, message: string, fallback: string): string {
  return whatsapp ? whatsappHref(whatsapp, message) : fallback;
}
