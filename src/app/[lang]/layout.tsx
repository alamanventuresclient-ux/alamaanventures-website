import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Almarai, Geist, Noto_Naskh_Arabic } from "next/font/google";
import { getDict, isLang, langs, pageMeta } from "@/i18n";
import { site } from "@/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd, WhatsAppFab } from "@/components/ui";
import { ScrollReveal } from "@/components/motion";
import "../globals.css";

// Geist is a variable font (all weights in one file). It has no Arabic glyphs, so Arabic uses Almarai.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
// Almarai ships 300/400/700/800 only: medium falls back to 400, semibold to 700.
const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

// Naskh is only used for the decorative calligraphic word on the About page.
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["500", "600", "700"], variable: "--font-naskh", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    ...pageMeta(lang, "", t.seo.home.title, t.seo.home.description),
    title: { default: t.seo.home.title, template: `%s | ${lang === "ar" ? site.nameAr : site.name}` },
    icons: { icon: { url: "/icon.png", type: "image/png", sizes: "192x192" }, apple: "/apple-touch-icon.png" },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: site.nameAr,
    description: t.seo.home.description,
    url: `${site.url}/${lang}/`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/${lang === "ar" ? "og-ar" : "og"}.png`,
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office 28, Floor 3, Alluqmani Business Centre, Souq Al Madina, Al Faili, Al Fath",
      addressLocality: "Madinah",
      addressCountry: "SA",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapUrl,
    areaServed: "SA",
    knowsLanguage: ["ar", "en", "ur"],
    foundingDate: "2026",
    identifier: { "@type": "PropertyValue", propertyID: "Commercial Registration (CR)", value: "7054056481" },
    founder: { "@type": "Person", name: t.about.founder.name, jobTitle: t.about.founder.role },
  };

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning // data-motion is added by the inline script below before hydration
      className={`${geist.variable} ${almarai.variable} ${naskh.variable} antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-motion','')",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={jsonLd} />
        <Header lang={lang} nav={t.nav} />
        <main id="main" className="grow">
          {children}
        </main>
        <Footer lang={lang} t={t} />
        <ScrollReveal />
        <WhatsAppFab label={t.cta.whatsapp} message={t.contact.waMessage} />
        <Analytics />
        <SpeedInsights/>
      </body>
    </html>
  );
}
