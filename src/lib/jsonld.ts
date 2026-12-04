import { ADDRESS, SITE_NAME, SITE_URL } from "./site";
import { faqs, plans } from "./site-data";

// Every value below is also visible on the page (address, phone, hours, prices, FAQs).

export const professionalServiceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  telephone: "+91 7990244083",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    addressCountry: ADDRESS.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  areaServed: { "@type": "Country", name: "India" },
};

export const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Jewellery website design",
  serviceType: "Website design for jewellery businesses",
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "Country", name: "India" },
  offers: plans.map((p) => ({
    "@type": "Offer",
    name: `${p.name} package`,
    price: p.price.replace(/[^\d]/g, ""),
    priceCurrency: "INR",
    url: `${SITE_URL}/#packages`,
  })),
};

export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});
