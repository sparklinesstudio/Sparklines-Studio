import { NextResponse } from "next/server";
import { isBlogAdmin } from "@/lib/blog/auth";
import { sbFetch, LeadList, Lead, CallLog, CrmSettings } from "@/lib/crm/supabase";

const DEFAULT_SETTINGS: CrmSettings = {
  id: 1,
  daily_call_goal: 50,
  default_script:
    "Hi, this is [Your Name] from Sparklines Studio. I noticed your business on Google Maps and wanted to reach out quickly about...",
  whatsapp_proposal_template:
    "Hi {{name}}, great speaking with you! As discussed, here is the proposal from Sparklines Studio:",
  whatsapp_intro_template:
    "Hi {{name}}, tried reaching you from Sparklines Studio regarding your Google Maps listing. Let me know a good time to connect.",
};

export async function GET(request: Request) {
  if (!(await isBlogAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const caller = searchParams.get("caller"); // optional 'asad' | 'saif'

    const leadsQuery =
      caller === "asad" || caller === "saif"
        ? `leads?select=*&assigned_to=eq.${caller}&order=created_at.desc&limit=2000`
        : "leads?select=*&order=created_at.desc&limit=3000";

    const [lists, leads, callLogs, settingsRows] = await Promise.all([
      sbFetch<LeadList[]>("lists?select=*&order=created_at.desc"),
      sbFetch<Lead[]>(leadsQuery),
      sbFetch<CallLog[]>("call_logs?select=*&order=called_at.desc&limit=1000"),
      sbFetch<CrmSettings[]>("crm_settings?select=*&id=eq.1"),
    ]);

    const firstLead = leads?.[0];
    const migrationNeeded =
      Boolean(firstLead && !("assigned_to" in firstLead)) ||
      Boolean(settingsRows?.[0] && !("whatsapp_proposal_template" in settingsRows[0]));

    return NextResponse.json({
      lists: lists || [],
      leads: leads || [],
      callLogs: callLogs || [],
      settings: { ...DEFAULT_SETTINGS, ...(settingsRows?.[0] || {}) },
      migrationNeeded,
    });
  } catch (err: any) {
    const msg = err?.message || "Failed to load CRM data";
    const schemaMissing = msg.includes("42P01") || msg.includes("PGRST205") || msg.includes("Could not find the table");
    const migrationNeeded = msg.includes("42703") || msg.includes("column");
    return NextResponse.json({ error: msg, schemaMissing, migrationNeeded }, { status: 500 });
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
        whatsapp_proposal_template: String(body.whatsapp_proposal_template || DEFAULT_SETTINGS.whatsapp_proposal_template),
        whatsapp_intro_template: String(body.whatsapp_intro_template || DEFAULT_SETTINGS.whatsapp_intro_template),
      }),
    });
    return NextResponse.json({ settings: updated?.[0] || body });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to save settings" }, { status: 500 });
  }
}
