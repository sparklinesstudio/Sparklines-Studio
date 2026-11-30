import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, LeadList, Lead, CallLog, CrmSettings } from "@/lib/crm/supabase";

export async function GET() {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const [lists, leads, callLogs, settingsRows] = await Promise.all([
      sbFetch<LeadList[]>("lists?select=*&order=created_at.desc"),
      sbFetch<Lead[]>("leads?select=*&order=created_at.desc&limit=2000"),
      sbFetch<CallLog[]>("call_logs?select=*&order=called_at.desc&limit=1000"),
      sbFetch<CrmSettings[]>("crm_settings?select=*&id=eq.1"),
    ]);

    return NextResponse.json({
      lists: lists || [],
      leads: leads || [],
      callLogs: callLogs || [],
      settings: settingsRows?.[0] || {
        id: 1,
        daily_call_goal: 50,
        default_script:
          "Hi, this is [Your Name] from Sparklines Studio. I noticed your business on Google Maps and wanted to reach out quickly about...",
      },
    });
  } catch (err: any) {
    const msg = err?.message || "Failed to load CRM data";
    const schemaMissing = msg.includes("42P01") || msg.includes("PGRST205") || msg.includes("Could not find the table");
    return NextResponse.json({ error: msg, schemaMissing }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const updated = await sbFetch<CrmSettings[]>("crm_settings?id=eq.1", {
      method: "PATCH",
      prefer: "return=representation",
      body: JSON.stringify({
        daily_call_goal: Number(body.daily_call_goal) || 50,
        default_script: String(body.default_script || ""),
      }),
    });
    return NextResponse.json({ settings: updated?.[0] || body });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to save settings" }, { status: 500 });
  }
}
