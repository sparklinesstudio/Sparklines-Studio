import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, LeadList } from "@/lib/crm/supabase";

export async function POST(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "List name is required" }, { status: 400 });
    }
    const created = await sbFetch<LeadList[]>("lists", {
      method: "POST",
      prefer: "return=representation",
      body: JSON.stringify({
        name,
        source: String(body.source || "upload"),
        script: String(body.script || ""),
      }),
    });
    return NextResponse.json({ list: created[0] });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to create list" }, { status: 500 });
  }
}
