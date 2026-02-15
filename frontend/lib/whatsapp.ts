export const WHATSAPP_PHONE = "5521999999999";

export function whatsappUrl(message: string, phone: string = WHATSAPP_PHONE) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}

