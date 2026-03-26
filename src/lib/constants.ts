export const SITE = {
  name: "Flavour Art Caterers & Events",
  shortName: "Flavour Art Caterers",
  location: "Ranchi, Jharkhand",
  phoneDisplay: "8809971945",
  phoneTel: "+918809971945",
  whatsappE164: "918809971945",
  instagramHandle: "flavourartcaterers_",
  instagramUrl: "https://www.instagram.com/flavourartcaterers_/",
} as const;

export const SECTION_IDS = {
  about: "about",
  services: "services",
  cuisines: "cuisines",
  gallery: "gallery",
  testimonials: "testimonials",
  contact: "contact",
} as const;

/** Pre-encoded default messages (prompt) */
export const WHATSAPP_URLS = {
  quote: `https://wa.me/${SITE.whatsappE164}?text=${encodeURIComponent("Hi, I'd like to get a quote for catering services")}`,
  interest: `https://wa.me/${SITE.whatsappE164}?text=${encodeURIComponent("Hi, I'm interested in your catering services")}`,
  menuDiscuss: `https://wa.me/${SITE.whatsappE164}?text=${encodeURIComponent("Hi, I'd like to discuss a customized menu for my event.")}`,
} as const;
