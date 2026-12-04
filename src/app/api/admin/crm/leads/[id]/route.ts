import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, normalizePhone, Lead, CallLog } from "@/lib/crm/supabase";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await request.json();
    const now = new Date().toISOString();
    const caller = body.caller === "asad" || body.caller === "saif" ? body.caller : null;

    // Instant "Call" button click -> immediately mark lead as called & log attempt
    if (body.action === "quick_call") {
      const existingRows = await sbFetch<Lead[]>(`leads?id=eq.${id}&limit=1`);
      const existing = existingRows?.[0];
      if (!existing) {
        return NextResponse.json({ error: "Lead not found" }, { status: 404 });
      }

      const nextStatus = existing.status === "new" ? "called" : existing.status;
      const [updatedLeads, insertedLogs] = await Promise.all([
        sbFetch<Lead[]>(`leads?id=eq.${id}`, {
          method: "PATCH",
          prefer: "return=representation",
          body: JSON.stringify({
            status: nextStatus,
            call_attempts: (existing.call_attempts || 0) + 1,
            last_called_at: now,
          }),
        }),
        sbFetch<CallLog[]>("call_logs", {
          method: "POST",
          prefer: "return=representation",
          body: JSON.stringify({
            lead_id: id,
            caller,
            outcome: "called",
            duration_seconds: 0,
            notes: caller ? `Dialed by ${caller}` : "Dialed via Call button",
            called_at: now,
          }),
        }),
      ]);

      return NextResponse.json({
        lead: updatedLeads[0],
        log: insertedLogs[0],
      });
    }

    // Full post-call log (outcome + notes + follow-up)
    if (body.action === "log_call") {
      const [existingRows, recentLogs] = await Promise.all([
        sbFetch<Lead[]>(`leads?id=eq.${id}&limit=1`),
        sbFetch<CallLog[]>(`call_logs?lead_id=eq.${id}&order=called_at.desc&limit=1`),
      ]);
      const existing = existingRows?.[0];
      if (!existing) {
        return NextResponse.json({ error: "Lead not found" }, { status: 404 });
      }

      const outcome = String(body.outcome || "called");
      const notes = body.notes !== undefined ? String(body.notes) : existing.notes;
      const followUpAt = body.follow_up_at !== undefined ? body.follow_up_at : existing.follow_up_at;
      const duration = Number(body.duration_seconds) || 0;

      // If quick_call created a pending 'called' log in the last 30 mins, upgrade it instead of double-counting
      const latestLog = recentLogs?.[0];
      const isRecentPendingCall =
        latestLog &&
        latestLog.outcome === "called" &&
        Date.now() - new Date(latestLog.called_at).getTime() < 30 * 60 * 1000;

      const [updatedLeads, savedLogs] = await Promise.all([
        sbFetch<Lead[]>(`leads?id=eq.${id}`, {
          method: "PATCH",
          prefer: "return=representation",
          body: JSON.stringify({
            status: outcome,
            notes,
            follow_up_at: followUpAt,
            call_attempts: isRecentPendingCall
              ? Math.max(1, existing.call_attempts || 1)
              : (existing.call_attempts || 0) + 1,
            last_called_at: now,
          }),
        }),
        isRecentPendingCall
          ? sbFetch<CallLog[]>(`call_logs?id=eq.${latestLog.id}`, {
              method: "PATCH",
              prefer: "return=representation",
              body: JSON.stringify({
                caller: caller || latestLog.caller || null,
                outcome,
                duration_seconds: duration,
                notes: notes || "",
              }),
            })
          : sbFetch<CallLog[]>("call_logs", {
              method: "POST",
              prefer: "return=representation",
              body: JSON.stringify({
                lead_id: id,
                caller,
                outcome,
                duration_seconds: duration,
                notes: notes || "",
                called_at: now,
              }),
            }),
      ]);

      return NextResponse.json({
        lead: updatedLeads[0],
        log: savedLogs[0],
        updatedExistingLog: Boolean(isRecentPendingCall),
      });
    }

    // Toggle Bookmark & record which page it was bookmarked from
    if (body.action === "toggle_bookmark") {
      const bookmarked = Boolean(body.is_bookmarked);
      const fromPage = body.bookmarked_from ? String(body.bookmarked_from) : null;
      const updatedLeads = await sbFetch<Lead[]>(`leads?id=eq.${id}`, {
        method: "PATCH",
        prefer: "return=representation",
        body: JSON.stringify({
          is_bookmarked: bookmarked,
          bookmarked_from: bookmarked ? fromPage : null,
        }),
      });
      return NextResponse.json({ lead: updatedLeads[0] });
    }

    // Edit Lead details (name, contact_name, email, phone, website, notes, assigned_to)
    if (body.action === "edit_lead") {
      const patch: Record<string, unknown> = {};
      if (body.name !== undefined) patch.name = String(body.name).trim();
      if (body.contact_name !== undefined) patch.contact_name = String(body.contact_name).trim();
      if (body.email !== undefined) patch.email = String(body.email).trim();
      if (body.phone !== undefined) {
        patch.phone = String(body.phone).trim();
        patch.phone_normalized = normalizePhone(String(body.phone));
      }
      if (body.website !== undefined) patch.website = String(body.website).trim();
      if (body.category !== undefined) patch.category = String(body.category).trim();
      if (body.notes !== undefined) patch.notes = String(body.notes).trim();
      if (body.assigned_to !== undefined) patch.assigned_to = body.assigned_to || null;

      const updatedLeads = await sbFetch<Lead[]>(`leads?id=eq.${id}`, {
        method: "PATCH",
        prefer: "return=representation",
        body: JSON.stringify(patch),
      });
      return NextResponse.json({ lead: updatedLeads[0] });
    }

    // Standard field update
    const updatedLeads = await sbFetch<Lead[]>(`leads?id=eq.${id}`, {
      method: "PATCH",
      prefer: "return=representation",
      body: JSON.stringify(body.patch || body),
    });

    return NextResponse.json({ lead: updatedLeads[0] });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to update lead" }, { status: 500 });
  }
}
