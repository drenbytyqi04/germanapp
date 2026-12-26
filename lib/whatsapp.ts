/** A link that opens WhatsApp with the text typed in but not sent. */
export function whatsappLink(number: string, text?: string) {
  const url = `https://wa.me/${number.replace(/\D/g, "")}`;
  return text ? `${url}?text=${encodeURIComponent(text)}` : url;
}
