import { NextResponse } from "next/server";
import { authorize, blogApiError, readBody } from "@/lib/blog/api";
import { listBlogs, validateBlog, saveBlog } from "@/lib/blog/store";

export async function GET(request: Request) {
  const denied = await authorize(request);
  if (denied) return denied;
  try {
    return NextResponse.json({ blogs: await listBlogs(true) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return blogApiError(error); }
}

export async function POST(request: Request) {
  const denied = await authorize(request, true);
  if (denied) return denied;
  try {
    const body = await readBody(request);
    const input = validateBlog(body);
    const clientDraftId = typeof body.clientDraftId === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.clientDraftId)
      ? body.clientDraftId : undefined;
    const slug = await saveBlog(input, undefined, clientDraftId);
    return NextResponse.json({ slug, status: input.status }, { status: 201 });
  } catch (error) { return blogApiError(error); }
}
