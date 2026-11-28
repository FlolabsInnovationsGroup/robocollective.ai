import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { RentHero } from "@/components/sections/RentHero";
import { RentProcess } from "@/components/sections/RentProcess";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const RENT_DESCRIPTION =
  "Rent robots for events, temporary projects, or pilot programs without the capital investment. Deploy advanced hardware with RoboCollective.ai.";

export const metadata = pageMetadata({
  title: "Robot Rentals for Events, Projects & Pilots",
  description: RENT_DESCRIPTION,
  path: "/rent",
});

const rentSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Robot Rental",
  serviceType: "Robot rental",
  description: RENT_DESCRIPTION,
  url: absoluteUrl("/rent"),
  provider: { "@id": ORGANIZATION_ID },
};

export default function RentPage() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={rentSchema} />
      <Nav />
      <RentHero />
      <RentProcess />
      <Footer />
    </main>
  );
}
