import { NextResponse, type NextRequest } from "next/server";
import { goneHtmlResponse, LEGACY_GONE_BLOG_SLUGS } from "@/lib/blog/gone";
import { isBlogGoneInDb } from "@/lib/blog/store";
import { isBlogFolder } from "@/lib/blog/taxonomy";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/blog/")) {
    return NextResponse.next();
  }

  const segments = pathname.slice("/blog/".length).split("/").filter(Boolean);
  if (segments.length === 1) {
    const [segment] = segments;
    if (
      !isBlogFolder(segment) &&
      (LEGACY_GONE_BLOG_SLUGS.has(segment) || (await isBlogGoneInDb(segment)))
    ) {
      return goneHtmlResponse(segment);
    }
  } else if (segments.length === 2) {
    const [folder, slug] = segments;
    if (isBlogFolder(folder) && (await isBlogGoneInDb(slug, folder))) {
      return goneHtmlResponse(slug);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:path*"],
};
