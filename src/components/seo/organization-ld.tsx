import { COMPANY, FOUNDERS } from "@/content/company";
import { CONTACT } from "@/content/site";
import { JsonLd } from "./json-ld";

/** schema.org ProfessionalService — only facts from the build document. */
export function OrganizationLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: COMPANY.name,
        url: "https://blueoasis.me",
        logo: "https://blueoasis.me/brand/blue-oasis-logo.png",
        image: "https://blueoasis.me/opengraph-image",
        description: COMPANY.whatWeAre,
        slogan: COMPANY.tagline,
        email: CONTACT.email,
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        areaServed: ["NG", "US", "GB", "CA", "AU"],
        founder: FOUNDERS.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.title })),
      }}
    />
  );
}
