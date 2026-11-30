import { NextResponse } from "next/server";
import { authorize, blogApiError, readBody } from "@/lib/blog/api";
import { blogDatabase, listBlogs, BlogError } from "@/lib/blog/store";
import {
  BLOG_FOLDERS,
  DEFAULT_SUBCATEGORIES_BY_FOLDER,
  isBlogFolder,
  type BlogFolder,
} from "@/lib/blog/taxonomy";

export async function GET(request: Request) {
  const denied = await authorize(request);
  if (denied) return denied;
  try {
    const db = await blogDatabase();
    const [entries, posts] = await Promise.all([
      db.collection("blogTaxonomy").find().toArray(),
      listBlogs(true),
    ]);

    const subcategoriesByFolder = Object.fromEntries(
      BLOG_FOLDERS.map(({ slug }) => {
        const folderEntries = entries
          .filter(
            (e) =>
              (e.kind === "subcategory" && e.folder === slug) ||
              (e.kind === "category" && (!e.folder || e.folder === slug)),
          )
          .map((e) => String(e.name));
        const postSubcategories = posts
          .filter((p) => p.folder === slug)
          .flatMap((p) => p.categories);
        return [
          slug,
          [...new Set([...DEFAULT_SUBCATEGORIES_BY_FOLDER[slug], ...folderEntries, ...postSubcategories])],
        ];
      }),
    ) as Record<BlogFolder, string[]>;

    return NextResponse.json(
      {
        authors: [
          ...new Set([
            "Sparklines Studio",
            ...entries.filter((e) => e.kind === "author").map((e) => String(e.name)),
            ...posts.map((p) => p.authorName),
          ]),
        ],
        categories: [...new Set(Object.values(subcategoriesByFolder).flat())],
        subcategoriesByFolder,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return blogApiError(error);
  }
}

export async function POST(request: Request) {
  const denied = await authorize(request, true);
  if (denied) return denied;
  try {
    const body = await readBody(request);
    const kind = body.kind;
    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (kind === "author") {
      if (!name || name.length > 100) throw new BlogError("Enter a valid author name.");
      const db = await blogDatabase();
      await db
        .collection("blogTaxonomy")
        .updateOne({ kind: "author", name }, { $set: { kind: "author", name } }, { upsert: true });
      return NextResponse.json({ name, kind: "author" }, { status: 201 });
    }

    if (kind === "subcategory" || kind === "category") {
      if (!name || name.length > 40) throw new BlogError("Enter a valid sub-category name (max 40 characters).");
      const folder = body.folder;
      if (!isBlogFolder(folder)) {
        throw new BlogError("Choose a valid folder (Video Marketing, SEO, or Paid Ads).");
      }
      const db = await blogDatabase();
      await db
        .collection("blogTaxonomy")
        .updateOne(
          { kind: "subcategory", folder, name },
          { $set: { kind: "subcategory", folder, name } },
          { upsert: true },
        );
      return NextResponse.json({ name, folder, kind: "subcategory" }, { status: 201 });
    }

    throw new BlogError("Enter a valid taxonomy entry.");
  } catch (error) {
    return blogApiError(error);
  }
}
