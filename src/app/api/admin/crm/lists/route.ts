import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, LeadList, Lead } from "@/lib/crm/supabase";

export async function POST(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Batch name is required" }, { status: 400 });
    }
    const created = await sbFetch<LeadList[]>("lists", {
      method: "POST",
      prefer: "return=representation",
      body: JSON.stringify({
        name,
        source: String(body.source || "upload"),
        script: String(body.script || ""),
        assigned_to: body.assigned_to || null,
      }),
    });
    return NextResponse.json({ list: created[0] });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to create batch" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const action = String(body.action || "");

    // Assign an entire batch (list) to Asad, Saif, or Unassigned
    if (action === "assign_batch") {
      const listId = String(body.list_id || "");
      const assignee = body.assigned_to === "asad" || body.assigned_to === "saif" ? body.assigned_to : null;
      if (!listId) return NextResponse.json({ error: "list_id is required" }, { status: 400 });

      await Promise.all([
        sbFetch(`lists?id=eq.${listId}`, {
          method: "PATCH",
          body: JSON.stringify({ assigned_to: assignee }),
        }),
        sbFetch(`leads?list_id=eq.${listId}`, {
          method: "PATCH",
          body: JSON.stringify({ assigned_to: assignee }),
        }),
      ]);
      return NextResponse.json({ success: true });
    }

    // Split leads 50/50 between Asad and Saif (either for one batch or all unassigned)
    if (action === "split_50_50") {
      const listId = body.list_id ? String(body.list_id) : null;
      const onlyUnassigned = Boolean(body.only_unassigned);

      let query = "leads?select=id&order=created_at.asc";
      if (listId) query += `&list_id=eq.${listId}`;
      if (onlyUnassigned) query += "&assigned_to=is.null";

      const targetLeads = await sbFetch<Pick<Lead, "id">[]>(query);
      if (!targetLeads?.length) {
        return NextResponse.json({ asadCount: 0, saifCount: 0 });
      }

      const asadIds: string[] = [];
      const saifIds: string[] = [];
      targetLeads.forEach((l, idx) => {
        if (idx % 2 === 0) asadIds.push(l.id);
        else saifIds.push(l.id);
      });

      const batchPatch = async (ids: string[], assignee: string) => {
        for (let i = 0; i < ids.length; i += 150) {
          const chunk = ids.slice(i, i + 150);
          const inList = chunk.map((id) => `"${id}"`).join(",");
          await sbFetch(`leads?id=in.(${inList})`, {
            method: "PATCH",
            body: JSON.stringify({ assigned_to: assignee }),
          });
        }
      };

      await Promise.all([
        asadIds.length ? batchPatch(asadIds, "asad") : Promise.resolve(),
        saifIds.length ? batchPatch(saifIds, "saif") : Promise.resolve(),
      ]);

      return NextResponse.json({ asadCount: asadIds.length, saifCount: saifIds.length });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Batch operation failed" }, { status: 500 });
  }
}
