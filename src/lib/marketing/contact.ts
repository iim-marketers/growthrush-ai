export const SUPPORT_EMAIL = "hello@growthrush.ai";

const whatsappNumber = (process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP ?? "").replace(
  /\D/g,
  "",
);

export type ContactChannel = {
  channel: "whatsapp" | "email";
  href: string;
  label: string;
};

export function contactChannel(message: string): ContactChannel {
  if (whatsappNumber) {
    return {
      channel: "whatsapp",
      href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      label: "Chat on WhatsApp",
    };
  }
  return {
    channel: "email",
    href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(message)}`,
    label: "Email our team",
  };
}

export const company = {
  legalName: "Estrellingent Technology Private Limited",
  cin: "U74909WB2023PTC265098",
  address: "A-60 Brahmapur South, Kolkata, West Bengal 700096, India",
} as const;
