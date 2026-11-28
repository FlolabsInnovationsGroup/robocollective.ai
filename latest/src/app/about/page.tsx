import { AboutHero, AboutStory, AboutFeatures, AboutValues, Footer } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "About Us",
    description: "Learn about RoboCollective.ai and our mission to make robotics practical, accessible, and designed for real people.",
    path: "/about",
});

export default function AboutPage() {
    return (
        <main className="bg-background min-h-screen">
            <AboutHero />
            <AboutStory />
            <AboutFeatures />
            <AboutValues />
            <Footer />
        </main>
    );
}
