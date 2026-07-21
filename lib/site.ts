export const site = {
  name: "Sainik Solar Energy",
  tagline: "सौर ऊर्जा अपनाएँ, बेहतर भविष्य बनाएं",
  taglineEn: "Smart Solar. Infinite Savings.",
  url: "https://sainiksolarenergy.in",
  owner: "Captain Vijay Kumar",
  ownerShort: "Captain Vijay",
  phone: "+91 9045592545",
  phoneHref: "tel:+919045592545",
  whatsapp: "https://wa.me/919045592545",
  whatsappMessage: (text: string) =>
    `https://wa.me/919045592545?text=${encodeURIComponent(text)}`,
  email: "info@sainiksolarenergy.in",
  address:
    "4-A, Mangla Vihar-2, 60 Feet Road, Tiranga Chauraha, Chakeri, Kanpur Nagar, Uttar Pradesh – 208015",
  addressShort: "Tiranga Chauraha, Chakeri, Kanpur Nagar, UP 208015",
  mapsEmbed:
    "https://www.google.com/maps?q=Tiranga+Chauraha,+Chakeri,+Kanpur+Nagar,+Uttar+Pradesh+208015&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Tiranga+Chauraha+Chakeri+Kanpur+Nagar+208015",
  socials: {
    facebook: "https://facebook.com/SainikSolarEnergy",
    instagram: "https://instagram.com/sainiksolarenergy",
    youtube: "https://youtube.com/@SainikSolarEnergy",
  },
} as const;

/* Poster reference figures (PM Surya Ghar style 3kW example) */
export const subsidyExample = {
  systemKw: 3,
  ongridRate: 190000,
  subsidy: 108000,
  finalPrice: 81000,
} as const;
