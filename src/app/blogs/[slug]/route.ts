import { goneHtmlResponse, LEGACY_GONE_BLOG_SLUGS } from "@/lib/blog/gone";
import { isBlogGoneInDb } from "@/lib/blog/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (LEGACY_GONE_BLOG_SLUGS.has(slug) || (await isBlogGoneInDb(slug))) {
    return goneHtmlResponse(slug);
  }
  return new Response("Not Found", { status: 404 });
}
