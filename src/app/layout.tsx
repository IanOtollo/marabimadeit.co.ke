import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/layout/Shell";
import { site } from "@/data/site";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Zoho Implementors in Nairobi, Kenya | ${site.name}`, template: `%s | ${site.name}` },
  description:
    "Zoho implementors in Nairobi, Kenya. Marabi Made It sets up Zoho CRM, Books, Inventory and Zoho One, and also builds websites, e-commerce stores and custom software.",
  keywords: ["Zoho implementors Kenya", "Zoho implementation Nairobi", "Zoho CRM Kenya", "Zoho Books Kenya", "Zoho One implementation", "Zoho consultant Nairobi", "websites Nairobi", "e-commerce Kenya", "custom software Kenya"],
  alternates: { canonical: "/" },
  applicationName: site.name,
  openGraph: {
    title: site.name,
    description: "Zoho implementation, websites, e-commerce and software.",
    type: "website",
    locale: "en_KE",
    siteName: site.name,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: site.name, description: "Zoho implementation, websites, e-commerce and software." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: ["Marabi Made It", "MarabiMadeIt", "marabimadeit.co.ke"],
      inLanguage: "en-KE",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      email: site.email,
      logo: `${site.url}/icon.png`,
      areaServed: "KE",
    },
  ],
};

export const viewport: Viewport = { themeColor: "#0b0d10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
