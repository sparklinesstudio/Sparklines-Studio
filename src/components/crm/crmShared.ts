export type CallerId = "asad" | "saif";

export interface LeadList {
  id: string;
  name: string;
  source: string;
  script: string;
  assigned_to?: string | null;
  created_at: string;
}

export interface Lead {
  id: string;
  list_id: string | null;
  assigned_to?: string | null;
  name: string;
  contact_name?: string;
  email?: string;
  phone: string;
  phone_normalized: string;
  website: string;
  has_website?: boolean;
  rating: number | null;
  review_count: number;
  category: string;
  address: string;
  gmb_url: string;
  status: string;
  priority: string;
  is_bookmarked?: boolean;
  bookmarked_from?: string | null;
  follow_up_at: string | null;
  notes: string;
  call_attempts: number;
  last_called_at: string | null;
  created_at: string;
}

export interface CallLog {
  id: string;
  lead_id: string;
  caller?: string | null;
  outcome: string;
  duration_seconds: number;
  notes: string;
  called_at: string;
}

export interface CrmSettings {
  id: number;
  daily_call_goal: number;
  default_script: string;
  whatsapp_proposal_template?: string;
  whatsapp_intro_template?: string;
}

export const LEAD_STATUSES = [
  { id: "new", label: "New", dot: "#64748b" },
  { id: "called", label: "Called", dot: "#2055e8" },
  { id: "no_answer", label: "Not Reached", dot: "#94a3b8" },
  { id: "voicemail", label: "Voicemail / Busy", dot: "#64748b" },
  { id: "proposal", label: "Send Proposal", dot: "#2055e8" },
  { id: "later", label: "Maybe Later", dot: "#f45c2a" },
  { id: "interested", label: "Interested", dot: "#15803d" },
  { id: "follow_up", label: "Follow-Up", dot: "#2055e8" },
  { id: "not_interested", label: "Not Interested", dot: "#64748b" },
  { id: "wrong_number", label: "Wrong Number", dot: "#b91c1c" },
  { id: "closed_won", label: "Closed Won", dot: "#166534" },
];

export const STATUS_MAP = Object.fromEntries(LEAD_STATUSES.map((s) => [s.id, s]));

export const PENDING_CALL_KEY = "sparklines_pending_call_lead";

export function setPendingCallLead(leadId: string, caller?: CallerId) {
  try {
    localStorage.setItem(PENDING_CALL_KEY, JSON.stringify({ leadId, caller: caller || null, ts: Date.now() }));
  } catch {
    // ignore
  }
}

export function getPendingCallLead(): { leadId: string; caller?: CallerId | null; ts: number } | null {
  try {
    const raw = localStorage.getItem(PENDING_CALL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.leadId) return parsed;
  } catch {
    // ignore
  }
  return null;
}

export function clearPendingCallLead() {
  try {
    localStorage.removeItem(PENDING_CALL_KEY);
  } catch {
    // ignore
  }
}

/**
 * Formats phone for WhatsApp (wa.me):
 * Converts Indian 0-prefixed (09328178071) or 10-digit (9328178071) numbers -> 919328178071.
 */
export function formatWhatsAppNumber(raw: string): string {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `91${digits}`;
  }
  return digits;
}

export function buildWhatsAppUrl(lead: Lead, template?: string): string {
  const num = formatWhatsAppNumber(lead.phone_normalized || lead.phone);
  if (!num) return "#";
  if (!template) return `https://wa.me/${num}`;
  const msg = template
    .replace(/\{\{name\}\}/gi, lead.contact_name?.trim() || lead.name)
    .replace(/\{\{business\}\}/gi, lead.name);
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

export function downloadCalendarIcs(lead: Lead, followUpIso: string, label = "Follow-Up Call") {
  const start = new Date(followUpIso);
  if (Number.isNaN(start.getTime())) return;
  const end = new Date(start.getTime() + 30 * 60000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const esc = (s: string) => s.replace(/[\r\n]+/g, "\\n").replace(/,/g, "\\,");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sparklines Studio//CRM//EN",
    "BEGIN:VEVENT",
    `UID:${lead.id}-${start.getTime()}@sparklines.studio`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(`${label}: ${lead.name} (${lead.phone})`)}`,
    `DESCRIPTION:${esc(lead.notes || `Phone: ${lead.phone}\nWebsite: ${lead.website || "None"}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${lead.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-followup.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function formatRelative(iso: string | null) {
  if (!iso) return "Never";
  const d = new Date(iso);
  const diffMs = d.getTime() - Date.now();
  const absMin = Math.round(Math.abs(diffMs) / 60000);
  if (absMin < 1) return "Just now";
  if (absMin < 60) return diffMs < 0 ? `${absMin}m ago` : `in ${absMin}m`;
  const absHr = Math.round(absMin / 60);
  if (absHr < 24) return diffMs < 0 ? `${absHr}h ago` : `in ${absHr}h`;
  const absDay = Math.round(absHr / 24);
  if (absDay < 7) return diffMs < 0 ? `${absDay}d ago` : `in ${absDay}d`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function getQuickFollowUp(preset: "today" | "2h" | "tomorrow" | "3d" | "1w" | "1m" | "3m") {
  const d = new Date();
  if (preset === "today") d.setHours(18, 0, 0, 0);
  if (preset === "2h") d.setHours(d.getHours() + 2);
  if (preset === "tomorrow") {
    d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
  }
  if (preset === "3d") {
    d.setDate(d.getDate() + 3);
    d.setHours(10, 0, 0, 0);
  }
  if (preset === "1w") {
    d.setDate(d.getDate() + 7);
    d.setHours(10, 0, 0, 0);
  }
  if (preset === "1m") {
    d.setMonth(d.getMonth() + 1);
    d.setHours(10, 0, 0, 0);
  }
  if (preset === "3m") {
    d.setMonth(d.getMonth() + 3);
    d.setHours(10, 0, 0, 0);
  }
  return toLocalInput(d.toISOString());
}

export function parseCsvText(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (c === '"' && next === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else {
        field += c;
      }
    } else {
      if (c === '"') {
        inQuotes = true;
      } else if (c === ",") {
        row.push(field.trim());
        field = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && next === "\n") i++;
        row.push(field.trim());
        if (row.some((cell) => cell !== "")) rows.push(row);
        row = [];
        field = "";
      } else {
        field += c;
      }
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== "")) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = r[idx] ?? "";
    });
    return obj;
  });
}
