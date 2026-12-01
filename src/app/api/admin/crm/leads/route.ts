import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, normalizePhone, Lead } from "@/lib/crm/supabase";

export async function POST(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();

    // Bulk import mode (creates into batch list_id)
    if (Array.isArray(body.leads)) {
      const listId = body.list_id || null;
      const assignedTo = body.assigned_to === "asad" || body.assigned_to === "saif" ? body.assigned_to : null;
      const existing = await sbFetch<{ phone_normalized: string }[]>("leads?select=phone_normalized");
      const existingSet = new Set((existing || []).map((r) => r.phone_normalized));
      const seen = new Set<string>();

      const toInsert: Record<string, unknown>[] = [];
      for (const row of body.leads) {
        const norm = normalizePhone(row.phone);
        if (!norm || existingSet.has(norm) || seen.has(norm)) continue;
        seen.add(norm);
        toInsert.push({
          list_id: listId,
          assigned_to: assignedTo,
          name: String(row.name || "Unknown Business").trim(),
          contact_name: String(row.contact_name || "").trim(),
          email: String(row.email || "").trim(),
          phone: String(row.phone).trim(),
          phone_normalized: norm,
          website: String(row.website || "").trim(),
          rating: row.rating ? Number(row.rating) : null,
          review_count: row.review_count ? parseInt(String(row.review_count), 10) || 0 : 0,
          category: String(row.category || "").trim(),
          address: String(row.address || "").trim(),
          gmb_url: String(row.gmb_url || "").trim(),
          status: "new",
          priority: "normal",
          notes: String(row.notes || "").trim(),
        });
      }

      let inserted = 0;
      for (let i = 0; i < toInsert.length; i += 200) {
        const chunk = toInsert.slice(i, i + 200);
        await sbFetch("leads", {
          method: "POST",
          prefer: "resolution=ignore-duplicates",
          body: JSON.stringify(chunk),
        });
        inserted += chunk.length;
      }

      return NextResponse.json({
        inserted,
        skipped: body.leads.length - inserted,
      });
    }

    // Single lead create
    const norm = normalizePhone(body.phone);
    if (!body.name?.trim() || !norm) {
      return NextResponse.json({ error: "Name and valid phone are required" }, { status: 400 });
    }
    const created = await sbFetch<Lead[]>("leads", {
      method: "POST",
      prefer: "return=representation",
      body: JSON.stringify({
        list_id: body.list_id || null,
        assigned_to: body.assigned_to || null,
        name: String(body.name).trim(),
        contact_name: String(body.contact_name || "").trim(),
        email: String(body.email || "").trim(),
        phone: String(body.phone).trim(),
        phone_normalized: norm,
        website: String(body.website || "").trim(),
        rating: body.rating ? Number(body.rating) : null,
        review_count: body.review_count ? parseInt(String(body.review_count), 10) || 0 : 0,
        category: String(body.category || "").trim(),
        address: String(body.address || "").trim(),
        gmb_url: String(body.gmb_url || "").trim(),
        status: body.status || "new",
        priority: body.priority || "normal",
        notes: String(body.notes || "").trim(),
      }),
    });

    return NextResponse.json({ lead: created[0] });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to save lead(s)" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const ids: string[] = Array.isArray(body.ids) ? body.ids : [];
    if (!ids.length) return NextResponse.json({ error: "No ids provided" }, { status: 400 });

    for (let i = 0; i < ids.length; i += 150) {
      const chunk = ids.slice(i, i + 150);
      const inList = chunk.map((id) => `"${id}"`).join(",");
      await sbFetch(`leads?id=in.(${inList})`, {
        method: "PATCH",
        body: JSON.stringify(body.patch || {}),
      });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Bulk update failed" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const ids: string[] = Array.isArray(body.ids) ? body.ids : [];
    if (!ids.length) return NextResponse.json({ error: "No ids provided" }, { status: 400 });

    for (let i = 0; i < ids.length; i += 150) {
      const chunk = ids.slice(i, i + 150);
      const inList = chunk.map((id) => `"${id}"`).join(",");
      await sbFetch(`leads?id=in.(${inList})`, { method: "DELETE" });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Delete failed" }, { status: 500 });
  }
}
