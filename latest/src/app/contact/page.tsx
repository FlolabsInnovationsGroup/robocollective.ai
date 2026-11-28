import type { Metadata } from 'next';
import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactHero, ContactForm, ContactInfo } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: 'Contact Us',
    description: 'Get in touch with RoboCollective to find the perfect robot or accessories for your home or business. We are here to help.',
    path: '/contact',
});

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black overflow-x-hidden selection:bg-[#00DBFF]/30 selection:text-white pb-32">
            <Nav />
            <ContactHero />

            <section className="relative w-full py-16 bg-black">
                <div className="site-container flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10">
                    <ContactForm />
                    <ContactInfo />
                </div>
            </section>

            <Footer />
        </main>
    );
}
