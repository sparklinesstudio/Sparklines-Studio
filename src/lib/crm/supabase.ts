import "server-only";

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
  has_website: boolean;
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
  updated_at: string;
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

export function normalizePhone(raw: string): string {
  if (!raw) return "";
  const s = String(raw).trim();
  const hasPlus = s.startsWith("+");
  const digits = s.replace(/\D/g, "");
  if (!digits) return "";
  return hasPlus ? `+${digits}` : digits;
}

function getEnv() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url || !key) {
    throw new Error("SUPABASE_URL or SUPABASE_SECRET_KEY is missing in environment.");
  }
  return { url, key };
}

export async function sbFetch<T = unknown>(
  path: string,
  options: RequestInit & { prefer?: string } = {}
): Promise<T> {
  const { url, key } = getEnv();
  const headers: Record<string, string> = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (options.prefer) {
    headers["Prefer"] = options.prefer;
  }

  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase error (${res.status}): ${errText}`);
  }

  const text = await res.text();
  if (!text) return null as T;
  return JSON.parse(text) as T;
}
