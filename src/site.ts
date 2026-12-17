// All company contact details live here. Values marked TODO are placeholders
// until the client supplies the real ones.
export const site = {
  name: "Alaman Ventures",
  nameAr: "الأمان للاستثمار",
  // Vercel sets this at build time to the production domain (the custom domain once added, else *.vercel.app),
  // so canonical/OG/sitemap URLs always point at a live host.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://alamaanventures.vercel.app",
  email: "info@alamanventures.com", // TODO: confirm the mailbox exists
  phone: "+966 50 000 0000", // TODO
  whatsapp: "966500000000", // TODO: digits only, with country code
  addressEn: "Office 28, Floor 3, Alluqmani Business Centre, Souq Al Madina, Al Faili, Al Fath, Al Madinah Al Munawwarah, Saudi Arabia",
  addressAr: "مكتب 28، الطابق 3، مركز اللقماني للأعمال، سوق المدينة، الفيلي، الفتح، المدينة المنورة، المملكة العربية السعودية", // TODO: confirm Arabic spelling of the building and street names
  geo: { lat: 24.483001708984375, lng: 39.59672927856445 },
  mapUrl: "https://www.google.com/maps?q=24.483001708984375,39.59672927856445&z=17",
  social: {
    linkedin: "", // TODO
    x: "", // TODO
    instagram: "", // TODO
  },
};

/**
 * Photos: drop files into /public/images/ and set the path, e.g. "/images/hero.jpg".
 * null shows a styled placeholder with the hint text, so the layout is final either way.
 * TODO: current values are free Unsplash stock photos (Unsplash License) used as dummies; swap for the client's own.
 */
export const photos: Record<string, { src: string | null; hint: string }> = {
  // Kingdom Centre at golden hour, by Ibrahim Abdullah (Unsplash License): unsplash.com/photos/_UxsPARhtOg
  hero: { src: "https://images.unsplash.com/photo-1694018359679-49465b4c0d61?auto=format&fit=crop&w=2000&q=80", hint: "Modern Riyadh skyline, landscape" },
  about: { src: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=1600&q=80", hint: "Advisors meeting a client in a modern office" },
  office: { src: "https://images.unsplash.com/photo-1758448721205-8465cebc26af?auto=format&fit=crop&w=1600&q=80", hint: "Alaman office interior / reception, portrait 4:5" },
  contact: { src: "https://images.unsplash.com/photo-1784637729389-f24e1d2a8b22?auto=format&fit=crop&w=1600&q=80", hint: "Riyadh cityscape, landscape" },
  why: { src: "https://images.unsplash.com/photo-1681505531034-8d67054e07f6?auto=format&fit=crop&w=1600&q=80", hint: "Saudi businessman signing documents / handshake" },
  "business-setup": { src: "https://images.unsplash.com/photo-1746173098013-6ae3c31e073f?auto=format&fit=crop&w=1600&q=80", hint: "Documents, stamp, commercial registration" },
  "real-estate": { src: "https://images.unsplash.com/photo-1699023654953-ce7fd12741fb?auto=format&fit=crop&w=1600&q=80", hint: "Modern Riyadh office tower or villa exterior" },
  // Airplane wing at sunset, by Mario Scheibl (Unsplash License): unsplash.com/photos/SlUODFQLzTg
  travel: { src: "https://images.unsplash.com/photo-1775214593108-5d577e88d219?auto=format&fit=crop&w=1600&q=80", hint: "Airplane wing through window, sunset" },
};

/** Hero photo sized for the 1200×630 share cards. JPG because the OG renderer can't decode WebP/AVIF. */
export const ogPhoto = `${photos.hero.src!.split("?")[0]}?fm=jpg&fit=crop&w=1200&h=630&q=75`;

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
