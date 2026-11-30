import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { BlogList } from "@/components/blog/BlogList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { pageGraph, absoluteUrl } from "@/lib/structuredData";
import { listPublicBlogs } from "@/lib/blog/public";
import { blogPostPath } from "@/lib/blog/taxonomy";
import { serviceMetadata } from "@/lib/serviceMetadata";
import "@/components/blog/blog.css";
import "@/components/blog/journal.css";

export const dynamic = "force-dynamic";
export const metadata = serviceMetadata({
  title: "Blog & Studio Notes",
  description: "Explore video marketing, SEO, and paid ads insights from Sparklines Studio, Kolkata.",
  slug: "blog",
});

export default async function BlogPage() {
  const posts = await listPublicBlogs();
  const graph = pageGraph("/blog", "Blog", "CollectionPage");

  return (
    <div className="blog-page">
      <HeaderNavigation />
      <main id="main-content">
        <StructuredData
          data={{
            ...graph,
            "@graph": [
              ...graph["@graph"],
              {
                "@type": "ItemList",
                name: "Studio articles",
                itemListElement: posts.map((post, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  url: absoluteUrl(blogPostPath(post)),
                  name: post.title,
                })),
              },
            ],
          }}
        />
        <BlogList posts={posts.map((post) => ({ ...post, contentHtml: "" }))} />
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
      </main>
      <BrandFooterBanner />
    </div>
  );
}
