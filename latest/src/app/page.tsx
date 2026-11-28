import { preload } from "react-dom";
import { Hero } from "@/components/sections/Hero";
import { HomeProducts } from "@/components/sections/HomeProducts";
import { Services } from "@/components/sections/Services";
import { RentResell } from "@/components/sections/RentResell";
import { FloLabsGroup } from "@/components/sections/FloLabsGroup";
import { Blog } from "@/components/sections/Blog";
import { Footer } from "@/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";

const HERO_POSTER = "/assets/hero-lunar-year.webp";

export const metadata = pageMetadata({
  title: "Buy, Rent & Resell Robots | RoboCollective.ai",
  absoluteTitle: true,
  description:
    "Buy robots for sale from trusted makers worldwide, professionally delivered, set up, and fully supported. Explore industrial, service, and educational robots at RoboCollective.ai.",
  path: "/",
});

export default function Home() {
  preload(HERO_POSTER, { as: "image", fetchPriority: "high" });

  return (
    <main className="bg-background">
      <Hero />
      <HomeProducts />
      <Services />
      <RentResell />
      <FloLabsGroup />
      <Blog />
      <Footer />
    </main>
  );
}
