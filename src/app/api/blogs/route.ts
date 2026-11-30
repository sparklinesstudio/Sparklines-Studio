import { NextResponse } from "next/server";
import { listPublicBlogs } from "@/lib/blog/public";
import { blogApiError } from "@/lib/blog/api";
import { isBlogFolder } from "@/lib/blog/taxonomy";

export async function GET(request: Request) {
  try {
    const folderParam = new URL(request.url).searchParams.get("folder");
    const folder = folderParam && isBlogFolder(folderParam) ? folderParam : undefined;
    const blogs = await listPublicBlogs(folder);
    return NextResponse.json(
      { blogs: blogs.map((post) => ({ ...post, contentHtml: undefined })) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return blogApiError(error);
  }
}
