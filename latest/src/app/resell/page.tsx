import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { ResellHero } from "@/components/sections/ResellHero";
import { ResellContent } from "@/components/sections/ResellContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const RESELL_DESCRIPTION =
  "Recover capital and move idle robots to trusted buyers. List your underused robots with a partner who understands specs, compatibility, and ideal buyers across industries.";

export const metadata = pageMetadata({
  title: "Resell Your Robots to Trusted Buyers",
  description: RESELL_DESCRIPTION,
  path: "/resell",
});

const resellSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Robot Resale",
  serviceType: "Robot resale",
  description: RESELL_DESCRIPTION,
  url: absoluteUrl("/resell"),
  provider: { "@id": ORGANIZATION_ID },
};

export default function ResellPage() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={resellSchema} />
      <Nav />
      <ResellHero />
      <ResellContent />
      <Footer />
    </main>
  );
}
