import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalogData, categories } from "@/data/catalog";
import { getProductDetails } from "@/data/products";
import { ProductHero } from "@/components/sections/product/ProductHero";
import { ProductSpecs } from "@/components/sections/product/ProductSpecs";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRODUCT_IMAGES } from "@/data/productGallery";
import { getProductImage } from "@/data/productImages";
import { breadcrumbList, ORGANIZATION_ID, pageMetadata, productMetaDescription } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

// Flatten all products from the catalog for lookup
function getAllProducts() {
    return Object.entries(catalogData).flatMap(([categoryId, subs]) =>
        subs.flatMap(sub =>
            sub.products.map(p => ({
                ...p,
                categoryId,
                subCategoryTitle: sub.title,
                colorClass: categories.find(c => c.id === categoryId)?.color ?? "from-neutral-400 to-neutral-600",
                categoryTitle: categories.find(c => c.id === categoryId)?.title ?? "Products",
            }))
        )
    );
}

export async function generateStaticParams() {
    return getAllProducts().map(p => ({ id: p.id }));
}

// The shop listing "h1" and the educational listing "g1" show the same Unitree G1 page.
const CANONICAL_PRODUCT_ID: Record<string, string> = { h1: "g1" };

function productImageUrls(id: string): string[] {
    const gallery = PRODUCT_IMAGES[id];
    if (gallery && gallery.length > 0) return gallery;
    const single = getProductImage(id);
    return single ? [single] : [];
}

/** Numeric price from strings like "$1,200"; undefined for "Quote" or missing prices. */
function numericPrice(price: unknown): string | undefined {
    if (typeof price !== "string") return undefined;
    const match = price.trim().match(/^\$\s?([0-9][0-9,]*(?:\.[0-9]{1,2})?)$/);
    return match ? match[1].replace(/,/g, "") : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const all = getAllProducts();
    const product = all.find(p => p.id === id);
    if (!product) return { title: "Product Not Found", robots: { index: false } };
    const path = `/products/${id}`;
    const canonicalId = CANONICAL_PRODUCT_ID[id];
    const images = productImageUrls(id).slice(0, 1).map(url => ({ url, alt: product.name }));
    return pageMetadata({
        title: product.name,
        description: productMetaDescription(product.name, product.description, product.categoryTitle),
        path,
        canonicalPath: canonicalId ? `/products/${canonicalId}` : undefined,
        images,
    });
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const all = getAllProducts();
    const catalogProduct = all.find(p => p.id === id);

    if (!catalogProduct) notFound();

    const productDetails = getProductDetails(
        id,
        catalogProduct.name,
        catalogProduct.description,
        catalogProduct.categoryTitle,
        catalogProduct.colorClass,
        catalogProduct.price,
    );

    const productPath = `/products/${CANONICAL_PRODUCT_ID[id] ?? id}`;
    const price = numericPrice(catalogProduct.price);
    const productSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Product",
                "@id": `${absoluteUrl(productPath)}#product`,
                name: productDetails.name,
                description: productDetails.description,
                category: catalogProduct.categoryTitle,
                // Some gallery file names contain spaces; percent-encode them so each image is a valid URL.
                image: productImageUrls(id).map(src => absoluteUrl(encodeURI(src))),
                url: absoluteUrl(productPath),
                ...(price
                    ? {
                        offers: {
                            "@type": "Offer",
                            price,
                            priceCurrency: "USD",
                            url: absoluteUrl(productPath),
                            seller: { "@id": ORGANIZATION_ID },
                        },
                    }
                    : {}),
            },
            breadcrumbList([
                { name: "Home", path: "/" },
                { name: "Shop", path: "/shop" },
                { name: productDetails.name, path: productPath },
            ]),
        ],
    };

    return (
        <main className="product-page bg-black min-h-screen">
            <JsonLd data={productSchema} />
            <ProductHero product={productDetails} />
            {productDetails.specs.length > 0 && <ProductSpecs product={productDetails} />}
            <Footer />
        </main>
    );
}
