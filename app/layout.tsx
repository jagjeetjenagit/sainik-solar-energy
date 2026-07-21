import type { Metadata } from "next";
import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Sainik Solar Energy — Solar Panel Installation in Kanpur | Captain Vijay Kumar",
    template: "%s | Sainik Solar Energy, Kanpur",
  },
  description:
    "Ex-Army owned solar company in Kanpur Nagar. On-grid, off-grid & hybrid solar, water pumps, EV chargers & AMC. Govt. subsidy available — save ₹12 lakh+ over 25 years. Call +91 9045592545.",
  keywords: [
    "solar panel installation Kanpur",
    "solar company Kanpur Nagar",
    "on grid solar Kanpur",
    "solar subsidy UP",
    "PM Surya Ghar Kanpur",
    "solar water pump Kanpur",
    "EV charger installation Kanpur",
    "Sainik Solar Energy",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Sainik Solar Energy — सौर ऊर्जा अपनाएँ, बेहतर भविष्य बनाएं",
    description:
      "Ex-Army owned solar installation company in Kanpur. Govt. subsidy available. 25 saal mein ₹12,00,000+ ki bachat. Call +91 9045592545.",
    images: [
      {
        url: "/images/poster-main.jpg",
        width: 1536,
        height: 1024,
        alt: "Sainik Solar Energy — Captain Vijay Kumar, Kanpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sainik Solar Energy — Solar Installation in Kanpur",
    description:
      "Ex-Army owned solar company. Govt. subsidy available. Save ₹12 lakh+ over 25 years.",
    images: ["/images/poster-main.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  image: `${site.url}/images/poster-main.jpg`,
  telephone: site.phone,
  url: site.url,
  founder: { "@type": "Person", name: site.owner },
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "4-A, Mangla Vihar-2, 60 Feet Road, Tiranga Chauraha, Chakeri",
    addressLocality: "Kanpur Nagar",
    addressRegion: "Uttar Pradesh",
    postalCode: "208015",
    addressCountry: "IN",
  },
  sameAs: [
    site.socials.facebook,
    site.socials.instagram,
    site.socials.youtube,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${notoDevanagari.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
