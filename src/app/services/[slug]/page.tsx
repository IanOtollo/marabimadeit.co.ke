import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { doors, services, site } from "@/data/site";
import { WorldFrame } from "@/components/worlds/WorldFrame";
import { WebsitesWorld } from "@/components/worlds/WebsitesWorld";
import { EcommerceWorld } from "@/components/worlds/EcommerceWorld";
import { SoftwareWorld } from "@/components/worlds/SoftwareWorld";
import { CrmErpWorld } from "@/components/worlds/CrmErpWorld";

const worlds: Record<string, () => JSX.Element> = {
  websites: WebsitesWorld,
  ecommerce: EcommerceWorld,
  software: SoftwareWorld,
  "zoho-implementation": CrmErpWorld,
};

export function generateStaticParams() {
  return doors.map((d) => ({ slug: d.id }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = doors.find((x) => x.id === params.slug);
  const s = services[params.slug];
  if (!d || !s) return {};
  const title = d.id === "zoho-implementation" ? "Zoho Implementation in Nairobi, Kenya" : d.title;
  if (d.id === "zoho-implementation") {
    const description = "Marabi Made It implements Zoho CRM, Books, Inventory and Zoho One for businesses in Nairobi and across Kenya: process mapping, configuration, Deluge scripting, data migration and training.";
    const url = `/services/${d.id}`;
    return {
      title,
      description,
      keywords: ["Zoho implementation Kenya", "Zoho implementors", "Zoho implementation partner Nairobi", "Zoho CRM implementation", "Zoho Books setup", "Zoho One implementation", "Zoho Inventory", "Deluge scripting", "Zoho consultant Nairobi"],
      alternates: { canonical: url },
      openGraph: { title: `${title} | Marabi Made It`, description, type: "website", url, locale: "en_KE" },
      twitter: { card: "summary_large_image", title: `${title} | Marabi Made It`, description },
    };
  }
  return { title, description: s.intro.slice(0, 155), alternates: { canonical: `/services/${d.id}` } };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const door = doors.find((x) => x.id === params.slug);
  const service = services[params.slug];
  const World = worlds[params.slug];
  if (!door || !service || !World) notFound();
  const jsonLd =
    door.id === "zoho-implementation"
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${site.url}/services/${door.id}#service`,
              name: "Zoho Implementation",
              serviceType: "Zoho implementation",
              description: service.intro,
              url: `${site.url}/services/${door.id}`,
              areaServed: [{ "@type": "Country", name: "Kenya" }, { "@type": "City", name: "Nairobi" }],
              provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Zoho services",
                itemListElement: service.deliverables.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.text } })),
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }
      : null;
  return (
    <WorldFrame door={door} service={service}>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <World />
    </WorldFrame>
  );
}
