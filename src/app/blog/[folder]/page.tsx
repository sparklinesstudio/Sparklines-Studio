import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeaderNavigation } from "@/components/Home Page Components/HeaderNavigation";
import { BrandFooterBanner } from "@/components/Home Page Components/BrandFooterBanner";
import { BlogList } from "@/components/blog/BlogList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { pageGraph, absoluteUrl } from "@/lib/structuredData";
import { listPublicBlogs, listPublicSubcategories } from "@/lib/blog/public";
import { blogPostPath, getBlogFolderMeta, isBlogFolder } from "@/lib/blog/taxonomy";
import { serviceMetadata } from "@/lib/serviceMetadata";
import "@/components/blog/blog.css";
import "@/components/blog/journal.css";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ folder: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { folder } = await params;
  if (!isBlogFolder(folder)) {
    return { title: "Blog category not found", robots: { index: false, follow: true } };
  }
  const meta = getBlogFolderMeta(folder);
  return serviceMetadata(
    { title: meta.title, description: meta.description, slug: `blog/${folder}` },
    { title: meta.title, description: meta.description },
  );
}

export default async function BlogFolderPage({ params, searchParams }: Props) {
  const { folder } = await params;
  if (!isBlogFolder(folder)) notFound();

  const resolvedSearch = await searchParams;
  const rawCategory = resolvedSearch.category;
  const initialSubcategory = Array.isArray(rawCategory) ? rawCategory[0] || "" : rawCategory || "";

  const meta = getBlogFolderMeta(folder);
  const posts = await listPublicBlogs(folder);
  const subcategories = await listPublicSubcategories(folder, posts);
  const path = `/blog/${folder}`;
  const graph = pageGraph(path, meta.label, "CollectionPage");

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
                name: `${meta.label} articles`,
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
        <BlogList
          posts={posts.map((post) => ({ ...post, contentHtml: "" }))}
          activeFolder={folder}
          subcategories={subcategories}
          initialSubcategory={initialSubcategory}
        />
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: meta.label, path },
          ]}
        />
      </main>
      <BrandFooterBanner />
    </div>
  );
}
