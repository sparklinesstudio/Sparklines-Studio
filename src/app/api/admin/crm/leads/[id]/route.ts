import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, Lead, CallLog } from "@/lib/crm/supabase";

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
            outcome: "called",
            duration_seconds: 0,
            notes: "Dialed via Call button",
            called_at: now,
          }),
        }),
      ]);

      return NextResponse.json({
        lead: updatedLeads[0],
        log: insertedLogs[0],
      });
    }

    // Full post-call log (outcome + notes + follow-up + duration)
    if (body.action === "log_call") {
      const existingRows = await sbFetch<Lead[]>(`leads?id=eq.${id}&limit=1`);
      const existing = existingRows?.[0];
      if (!existing) {
        return NextResponse.json({ error: "Lead not found" }, { status: 404 });
      }

      const outcome = String(body.outcome || "called");
      const notes = body.notes !== undefined ? String(body.notes) : existing.notes;
      const followUpAt = body.follow_up_at !== undefined ? body.follow_up_at : existing.follow_up_at;
      const duration = Number(body.duration_seconds) || 0;

      const [updatedLeads, insertedLogs] = await Promise.all([
        sbFetch<Lead[]>(`leads?id=eq.${id}`, {
          method: "PATCH",
          prefer: "return=representation",
          body: JSON.stringify({
            status: outcome,
            notes,
            follow_up_at: followUpAt,
            call_attempts: (existing.call_attempts || 0) + 1,
            last_called_at: now,
          }),
        }),
        sbFetch<CallLog[]>("call_logs", {
          method: "POST",
          prefer: "return=representation",
          body: JSON.stringify({
            lead_id: id,
            outcome,
            duration_seconds: duration,
            notes: notes || "",
            called_at: now,
          }),
        }),
      ]);

      return NextResponse.json({
        lead: updatedLeads[0],
        log: insertedLogs[0],
      });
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
