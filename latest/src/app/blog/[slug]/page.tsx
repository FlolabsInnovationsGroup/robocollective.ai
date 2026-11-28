import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/sections/Footer";
import { BlogPostHero } from "@/components/sections/BlogPostHero";
import { BlogPostContent } from "@/components/sections/BlogPostContent";
import { getBlogPost, blogPosts } from "@/data/blog";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbList, DEFAULT_OG_IMAGE, metaTitle, ORGANIZATION_ID, pageMetadata, toIsoDate, WEBSITE_ID } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post Not Found", robots: { index: false } };
  return pageMetadata({
    title: post.seoTitle ?? metaTitle(post.title),
    description: post.excerpt,
    path: `/blog/${slug}`,
    type: "article",
    publishedTime: toIsoDate(post.date),
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const postUrl = absoluteUrl(`/blog/${slug}`);
  const postSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        articleSection: post.category,
        datePublished: toIsoDate(post.date),
        url: postUrl,
        mainEntityOfPage: postUrl,
        image: absoluteUrl(DEFAULT_OG_IMAGE.url),
        inLanguage: "en",
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${slug}` },
      ]),
    ],
  };
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={postSchema} />
      <Nav />
      <BlogPostHero post={post} />
      <BlogPostContent post={post} />
      <Footer />
    </main>
  );
}
