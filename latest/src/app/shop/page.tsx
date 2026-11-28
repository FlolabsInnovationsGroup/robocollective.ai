import { ShopHero, ShopCategories, ShopScrollRestoration, Footer } from "@/components/sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbList, pageMetadata, WEBSITE_ID } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const SHOP_DESCRIPTION = "Browse our full catalog of humanoid robots, robodogs, industrial arms, drones, and more.";

export const metadata = pageMetadata({
    title: "Shop Humanoid Robots, Robodogs & Drones",
    description: SHOP_DESCRIPTION,
    path: "/shop",
});

const shopSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Shop",
    description: SHOP_DESCRIPTION,
    url: absoluteUrl("/shop"),
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
    ]),
};

export default function ShopPage() {
    return (
        <main className="bg-black min-h-screen selection:bg-[#00DBFF]/30 selection:text-white">
            <JsonLd data={shopSchema} />
            <ShopScrollRestoration />
            <ShopHero />
            <ShopCategories />
            <Footer />
        </main>
    );
}
