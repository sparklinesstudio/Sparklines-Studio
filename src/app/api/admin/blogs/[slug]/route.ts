import { NextResponse } from "next/server";
import { authorize, blogApiError, readBody } from "@/lib/blog/api";
import { blogsCollection, findBlog, markBlogGone, saveBlog, validateBlog } from "@/lib/blog/store";
import { normalizeBlogFolder } from "@/lib/blog/taxonomy";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Context) {
  const denied = await authorize(request);
  if (denied) return denied;
  try {
    const post = await findBlog((await params).slug, true);
    return NextResponse.json(post ? { post } : { error: "Article not found." }, {
      status: post ? 200 : 404,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return blogApiError(error);
  }
}

export async function PUT(request: Request, { params }: Context) {
  const denied = await authorize(request, true);
  if (denied) return denied;
  try {
    const input = validateBlog(await readBody(request));
    const slug = await saveBlog(input, (await params).slug);
    return NextResponse.json({ slug, status: input.status });
  } catch (error) {
    return blogApiError(error);
  }
}

export async function DELETE(request: Request, { params }: Context) {
  const denied = await authorize(request, true);
  if (denied) return denied;
  try {
    const { slug } = await params;
    const url = new URL(request.url);
    const permanent = url.searchParams.get("permanent") === "true";
    const collection = await blogsCollection();

    if (permanent) {
      const existing = await collection.findOne({ slug });
      if (!existing) {
        return NextResponse.json({ error: "Article not found." }, { status: 404 });
      }
      await collection.deleteOne({ _id: existing._id });
      await markBlogGone(slug, normalizeBlogFolder(existing.folder), "admin-permanent-delete");
      return NextResponse.json({ success: true, gone: true });
    }

    const result = await collection.updateOne(
      { slug, deletedAt: null },
      { $set: { deletedAt: new Date(), updatedAt: new Date() } },
    );
    return NextResponse.json(result.matchedCount ? { success: true } : { error: "Article not found." }, {
      status: result.matchedCount ? 200 : 404,
    });
  } catch (error) {
    return blogApiError(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  const denied = await authorize(request, true);
  if (denied) return denied;
  try {
    const collection = await blogsCollection();
    const result = await collection.updateOne(
      { slug: (await params).slug, deletedAt: { $ne: null } },
      { $set: { deletedAt: null, status: "draft", scheduledAt: null, updatedAt: new Date() } },
    );
    return NextResponse.json(result.matchedCount ? { success: true } : { error: "Trashed article not found." }, {
      status: result.matchedCount ? 200 : 404,
    });
  } catch (error) {
    return blogApiError(error);
  }
}
