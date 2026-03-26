import { SITE } from "@/lib/constants";

export type InquiryPayload = {
  fullName: string;
  phone: string;
  eventType: string;
  guestCount: string;
  eventDate: string;
  message: string;
};

function buildInquiryMessage(data: InquiryPayload): string {
  const lines = [
    "New catering inquiry from the website:",
    "",
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Event type: ${data.eventType}`,
    `Guest count: ${data.guestCount}`,
    `Event date: ${data.eventDate || "Not specified"}`,
    "",
    "Message:",
    data.message || "(none)",
  ];
  return lines.join("\n");
}

export function buildInquiryWhatsAppUrl(data: InquiryPayload): string {
  const text = buildInquiryMessage(data);
  return `https://wa.me/${SITE.whatsappE164}?text=${encodeURIComponent(text)}`;
}
