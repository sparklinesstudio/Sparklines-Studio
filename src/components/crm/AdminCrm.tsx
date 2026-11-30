"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Phone,
  PhoneCall,
  CalendarClock,
  Users,
  Upload,
  BarChart3,
  RefreshCw,
  Globe,
  Star,
  MapPin,
  Copy,
  Check,
  MessageSquare,
  FileText,
  Clock,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Download,
  Plus,
  Trash2,
  X,
  AlertCircle,
  CheckCircle2,
  History,
  Target,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { AdminHeader } from "@/components/blog/AdminHeader";
import "./crm.css";

interface LeadList {
  id: string;
  name: string;
  source: string;
  script: string;
  created_at: string;
}

interface Lead {
  id: string;
  list_id: string | null;
  name: string;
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
  follow_up_at: string | null;
  notes: string;
  call_attempts: number;
  last_called_at: string | null;
  created_at: string;
}

interface CallLog {
  id: string;
  lead_id: string;
  outcome: string;
  duration_seconds: number;
  notes: string;
  called_at: string;
}

interface CrmSettings {
  id: number;
  daily_call_goal: number;
  default_script: string;
}

const LEAD_STATUSES = [
  { id: "new", label: "New", dot: "#64748b" },
  { id: "called", label: "Called", dot: "#0f172a" },
  { id: "no_answer", label: "No Answer", dot: "#94a3b8" },
  { id: "voicemail", label: "Voicemail", dot: "#64748b" },
  { id: "follow_up", label: "Follow-Up", dot: "#2563eb" },
  { id: "interested", label: "Interested", dot: "#15803d" },
  { id: "closed_won", label: "Closed Won", dot: "#166534" },
  { id: "not_interested", label: "Not Interested", dot: "#94a3b8" },
  { id: "wrong_number", label: "Wrong Number", dot: "#b91c1c" },
];

const STATUS_MAP = Object.fromEntries(LEAD_STATUSES.map((s) => [s.id, s]));

function formatRelative(iso: string | null) {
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

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getQuickFollowUp(preset: "2h" | "tomorrow" | "3d" | "1w") {
  const d = new Date();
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
  return toLocalInput(d.toISOString());
}

function parseCsvText(text: string): Record<string, string>[] {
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

export function AdminCrm() {
  const [tab, setTab] = useState<"dialer" | "followups" | "leads" | "import" | "analytics">("dialer");
  const [lists, setLists] = useState<LeadList[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [settings, setSettings] = useState<CrmSettings>({
    id: 1,
    daily_call_goal: 50,
    default_script: "",
  });
  const [loading, setLoading] = useState(true);
  const [schemaMissing, setSchemaMissing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);

  // Dialer state
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [dialerListFilter, setDialerListFilter] = useState("all");
  const [dialerQueueMode, setDialerQueueMode] = useState<"uncalled" | "active" | "all">("uncalled");
  const [showScript, setShowScript] = useState(false);
  const [copied, setCopied] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [outcome, setOutcome] = useState("called");
  const [notes, setNotes] = useState("");
  const [followUpAt, setFollowUpAt] = useState("");
  const [savingCall, setSavingCall] = useState(false);

  // Leads view state
  const [search, setSearch] = useState("");
  const [listFilter, setListFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [websiteFilter, setWebsiteFilter] = useState("all");
  const [minReviews, setMinReviews] = useState("");
  const [maxReviews, setMaxReviews] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLead, setNewLead] = useState({
    name: "",
    phone: "",
    website: "",
    category: "",
    address: "",
    review_count: "",
    rating: "",
    list_id: "",
    notes: "",
  });

  // Import state
  const [csvRows, setCsvRows] = useState<Record<string, string>[]>([]);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvFileName, setCsvFileName] = useState("");
  const [colMap, setColMap] = useState<Record<string, string>>({});
  const [importListId, setImportListId] = useState("");
  const [importNewListName, setImportNewListName] = useState("");
  const [importing, setImporting] = useState(false);

  const notify = useCallback((msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/crm", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        if (data.schemaMissing) setSchemaMissing(true);
        throw new Error(data.error || "Failed to load CRM");
      }
      setSchemaMissing(false);
      setLists(data.lists || []);
      setLeads(data.leads || []);
      setCallLogs(data.callLogs || []);
      if (data.settings) setSettings(data.settings);
    } catch (err: any) {
      notify(err.message || "Error loading CRM", "err");
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (!timerActive) return;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerActive]);

  // Clicking Call button -> immediately marks lead as called in Supabase + starts timer
  const handleQuickCall = async (lead: Lead, startDialerTimer = false) => {
    if (startDialerTimer) {
      setElapsedSec(0);
      setTimerActive(true);
      if (outcome === "new") setOutcome("called");
    }
    try {
      const res = await fetch(`/api/admin/crm/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "quick_call" }),
      });
      const data = await res.json();
      if (res.ok && data.lead) {
        setLeads((prev) => prev.map((l) => (l.id === lead.id ? data.lead : l)));
        if (data.log) setCallLogs((prev) => [data.log, ...prev]);
        notify(`Marked "${lead.name}" as called`);
      }
    } catch {
      // keep tel: flow uninterrupted
    }
  };

  // Dialer queue
  const queue = useMemo(() => {
    return leads.filter((l) => {
      if (dialerListFilter !== "all" && l.list_id !== dialerListFilter) return false;
      if (dialerQueueMode === "uncalled") return l.status === "new";
      if (dialerQueueMode === "active") {
        return ["new", "called", "no_answer", "voicemail", "follow_up", "interested"].includes(l.status);
      }
      return true;
    });
  }, [leads, dialerListFilter, dialerQueueMode]);

  const currentIdx = useMemo(() => {
    if (!queue.length) return -1;
    if (selectedLeadId) {
      const idx = queue.findIndex((l) => l.id === selectedLeadId);
      if (idx !== -1) return idx;
    }
    return 0;
  }, [queue, selectedLeadId]);

  const currentLead = currentIdx >= 0 ? queue[currentIdx] : null;

  useEffect(() => {
    if (!currentLead) return;
    setOutcome(currentLead.status === "new" ? "called" : currentLead.status);
    setNotes(currentLead.notes || "");
    setFollowUpAt(toLocalInput(currentLead.follow_up_at));
    setTimerActive(false);
    setElapsedSec(0);
  }, [currentLead?.id]);

  const currentLeadHistory = useMemo(
    () => (currentLead ? callLogs.filter((c) => c.lead_id === currentLead.id) : []),
    [callLogs, currentLead?.id]
  );

  const handleSaveAndNext = async () => {
    if (!currentLead) return;
    setSavingCall(true);
    try {
      const nextLead = queue[currentIdx + 1] || queue[0] || null;
      const res = await fetch(`/api/admin/crm/leads/${currentLead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "log_call",
          outcome,
          notes,
          follow_up_at: followUpAt ? new Date(followUpAt).toISOString() : null,
          duration_seconds: elapsedSec,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      setLeads((prev) => prev.map((l) => (l.id === currentLead.id ? data.lead : l)));
      if (data.log) setCallLogs((prev) => [data.log, ...prev]);
      setTimerActive(false);
      setElapsedSec(0);
      setSelectedLeadId(nextLead && nextLead.id !== currentLead.id ? nextLead.id : null);
      notify("Call outcome saved");
    } catch (err: any) {
      notify(err.message || "Failed to save", "err");
    } finally {
      setSavingCall(false);
    }
  };

  // Follow-ups grouping
  const followUpGroups = useMemo(() => {
    const now = new Date();
    const endToday = new Date(now);
    endToday.setHours(23, 59, 59, 999);
    const scheduled = leads
      .filter((l) => l.follow_up_at && !["not_interested", "wrong_number", "closed_won"].includes(l.status))
      .sort((a, b) => new Date(a.follow_up_at!).getTime() - new Date(b.follow_up_at!).getTime());

    return {
      overdue: scheduled.filter((l) => new Date(l.follow_up_at!) < now),
      today: scheduled.filter((l) => new Date(l.follow_up_at!) >= now && new Date(l.follow_up_at!) <= endToday),
      upcoming: scheduled.filter((l) => new Date(l.follow_up_at!) > endToday),
    };
  }, [leads]);

  const dueCount = followUpGroups.overdue.length + followUpGroups.today.length;

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    const minR = minReviews !== "" ? Number(minReviews) : null;
    const maxR = maxReviews !== "" ? Number(maxReviews) : null;
    return leads.filter((l) => {
      if (listFilter !== "all" && l.list_id !== listFilter) return false;
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (websiteFilter === "yes" && !l.website) return false;
      if (websiteFilter === "no" && Boolean(l.website)) return false;
      if (minR !== null && (l.review_count || 0) < minR) return false;
      if (maxR !== null && (l.review_count || 0) > maxR) return false;
      if (q) {
        const hay = `${l.name} ${l.phone} ${l.category} ${l.address} ${l.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [leads, search, listFilter, statusFilter, websiteFilter, minReviews, maxReviews]);

  // Analytics
  const analytics = useMemo(() => {
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const callsToday = callLogs.filter((c) => new Date(c.called_at) >= startToday).length;
    const interested = leads.filter((l) => l.status === "interested").length;
    const closedWon = leads.filter((l) => l.status === "closed_won").length;
    const connectedSet = new Set(["called", "interested", "follow_up", "not_interested", "closed_won"]);
    const connected = callLogs.filter((c) => connectedSet.has(c.outcome)).length;
    const connectRate = callLogs.length ? Math.round((connected / callLogs.length) * 100) : 0;

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(startToday);
      d.setDate(d.getDate() - i);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      const count = callLogs.filter((c) => {
        const dt = new Date(c.called_at);
        return dt >= d && dt < next;
      }).length;
      days.push({ label: d.toLocaleDateString(undefined, { weekday: "short" }), count });
    }
    const maxDay = Math.max(1, ...days.map((d) => d.count));
    return { callsToday, interested, closedWon, connectRate, days, maxDay };
  }, [leads, callLogs]);

  const handleCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFileName(file.name);
    setImportNewListName(file.name.replace(/\.csv$/i, ""));
    const text = await file.text();
    const parsed = parseCsvText(text);
    if (!parsed.length) {
      notify("CSV file is empty or invalid.", "err");
      return;
    }
    const headers = Object.keys(parsed[0]);
    setCsvHeaders(headers);
    setCsvRows(parsed);

    const hints: Record<string, string[]> = {
      name: ["name", "business", "business name", "company", "title"],
      phone: ["phone", "phone number", "telephone", "mobile", "tel"],
      website: ["website", "url", "site", "web"],
      review_count: ["reviews", "review count", "review_count"],
      rating: ["rating", "stars"],
      category: ["category", "type", "niche"],
      address: ["address", "location", "city"],
      gmb_url: ["gmb_url", "maps url", "link"],
      notes: ["notes", "note"],
    };
    const auto: Record<string, string> = {};
    for (const [k, list] of Object.entries(hints)) {
      const hit = headers.find((h) => list.some((x) => h.toLowerCase().includes(x)));
      auto[k] = hit || "";
    }
    setColMap(auto);
  };

  const handleRunImport = async () => {
    if (!colMap.name || !colMap.phone) {
      notify("Map both Business Name and Phone columns.", "err");
      return;
    }
    setImporting(true);
    try {
      let listId = importListId;
      if (!listId) {
        const listRes = await fetch("/api/admin/crm/lists", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: importNewListName.trim() || `Import ${new Date().toLocaleDateString()}`,
            source: "upload",
          }),
        });
        const listData = await listRes.json();
        if (!listRes.ok) throw new Error(listData.error);
        listId = listData.list.id;
      }

      const payloadLeads = csvRows.map((r) => ({
        name: r[colMap.name],
        phone: r[colMap.phone],
        website: colMap.website ? r[colMap.website] : "",
        review_count: colMap.review_count ? r[colMap.review_count] : 0,
        rating: colMap.rating ? r[colMap.rating] : null,
        category: colMap.category ? r[colMap.category] : "",
        address: colMap.address ? r[colMap.address] : "",
        gmb_url: colMap.gmb_url ? r[colMap.gmb_url] : "",
        notes: colMap.notes ? r[colMap.notes] : "",
      }));

      const res = await fetch("/api/admin/crm/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leads: payloadLeads, list_id: listId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      notify(`Imported ${data.inserted} leads (${data.skipped} duplicates/empty skipped)`);
      setCsvRows([]);
      setCsvFileName("");
      await loadAll();
      setTab("leads");
    } catch (err: any) {
      notify(err.message || "Import failed", "err");
    } finally {
      setImporting(false);
    }
  };

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/crm/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLead),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setLeads((prev) => [data.lead, ...prev]);
      setShowAddModal(false);
      setNewLead({
        name: "",
        phone: "",
        website: "",
        category: "",
        address: "",
        review_count: "",
        rating: "",
        list_id: "",
        notes: "",
      });
      notify("Lead added");
    } catch (err: any) {
      notify(err.message || "Could not add lead", "err");
    }
  };

  const handleBulkStatus = async (status: string) => {
    if (!selectedIds.size || !status) return;
    const ids = Array.from(selectedIds);
    await fetch("/api/admin/crm/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids, patch: { status } }),
    });
    setLeads((prev) => prev.map((l) => (selectedIds.has(l.id) ? { ...l, status } : l)));
    setSelectedIds(new Set());
    notify(`Updated ${ids.length} leads`);
  };

  const handleBulkDelete = async () => {
    if (!selectedIds.size) return;
    if (!confirm(`Delete ${selectedIds.size} selected leads?`)) return;
    const ids = Array.from(selectedIds);
    await fetch("/api/admin/crm/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
    });
    setLeads((prev) => prev.filter((l) => !selectedIds.has(l.id)));
    setSelectedIds(new Set());
    notify(`Deleted ${ids.length} leads`);
  };

  const handleExportCsv = () => {
    const headers = ["Name", "Phone", "Website", "Rating", "Reviews", "Category", "Address", "Status", "Notes"];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [l.name, l.phone, l.website, l.rating, l.review_count, l.category, l.address, l.status, l.notes]
        .map(esc)
        .join(",")
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `spark-crm-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const navTabs = [
    { id: "dialer" as const, label: "Dialer", icon: PhoneCall },
    { id: "followups" as const, label: "Follow-Ups", icon: CalendarClock, badge: dueCount },
    { id: "leads" as const, label: "All Leads", icon: Users },
    { id: "import" as const, label: "Import CSV", icon: Upload },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="crm-shell">
      <AdminHeader />

      <div className="admin-container">
        <div className="admin-page-heading flex-wrap">
          <div>
            <h1>Cold-Calling CRM</h1>
            <p>
              {leads.length} total leads • {analytics.callsToday} calls today • {dueCount} follow-ups due
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => void loadAll()} className="admin-secondary" disabled={loading}>
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button onClick={() => setShowAddModal(true)} className="admin-primary">
              <Plus size={15} />
              Add Lead
            </button>
          </div>
        </div>

        {schemaMissing && (
          <div className="crm-card mb-5 border-amber-300 bg-amber-50 text-amber-900 text-xs space-y-2">
            <div className="font-bold text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              Supabase Tables Not Created Yet
            </div>
            <p>
              Open your Supabase SQL Editor and run the <code>supabase/schema.sql</code> script to create the{" "}
              <code>lists</code>, <code>leads</code>, <code>call_logs</code>, and <code>crm_settings</code> tables, then
              click Refresh.
            </p>
          </div>
        )}

        {/* Desktop Tabs */}
        <div className="crm-tabs crm-tabs-desktop">
          {navTabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`crm-tab-btn ${tab === t.id ? "is-active" : ""}`}
              >
                <Icon size={15} />
                {t.label}
                {t.badge ? <span className="crm-count-text">({t.badge})</span> : null}
              </button>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* SKELETON LOADER                                                  */}
        {/* ================================================================ */}
        {loading && leads.length === 0 ? (
          <div className="space-y-4">
            <div className="crm-card space-y-3">
              <div className="admin-skeleton h-5 w-40" />
              <div className="admin-skeleton h-7 w-72" />
              <div className="admin-skeleton h-4 w-56" />
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2">
                <div className="sm:col-span-8 admin-skeleton h-12" />
                <div className="sm:col-span-4 admin-skeleton h-12" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                <div className="admin-skeleton h-9" />
                <div className="admin-skeleton h-9" />
                <div className="admin-skeleton h-9" />
                <div className="admin-skeleton h-9" />
              </div>
            </div>
            <div className="crm-card space-y-2.5">
              <div className="admin-skeleton h-4 w-32" />
              <div className="admin-skeleton h-10 w-full" />
              <div className="admin-skeleton h-10 w-full" />
            </div>
          </div>
        ) : (
          <>
        {/* ================================================================ */}
        {/* POWER DIALER                                                     */}
        {/* ================================================================ */}
        {tab === "dialer" && (
          <div className="w-full space-y-4">
            <div className="crm-card flex flex-wrap items-center gap-2.5 p-3">
              <select
                value={dialerListFilter}
                onChange={(e) => {
                  setDialerListFilter(e.target.value);
                  setSelectedLeadId(null);
                }}
                className="flex-1 min-w-[160px]"
              >
                <option value="all">All Lists ({leads.length})</option>
                {lists.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>

              <div className="flex gap-1 bg-gray-100 p-1 rounded-md">
                {(["uncalled", "active", "all"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setDialerQueueMode(m);
                      setSelectedLeadId(null);
                    }}
                    className={`px-3 py-1.5 rounded text-xs font-semibold ${
                      dialerQueueMode === m ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
                    }`}
                  >
                    {m === "uncalled" ? "New" : m === "active" ? "Active" : "All"}
                  </button>
                ))}
              </div>

              <span className="text-xs font-semibold text-gray-500 px-2">
                {queue.length ? `${currentIdx + 1} / ${queue.length}` : "0 / 0"}
              </span>
            </div>

            {!currentLead ? (
              <div className="crm-card text-center py-12 space-y-2">
                <CheckCircle2 size={36} className="mx-auto text-emerald-600" />
                <h3 className="font-bold text-gray-900 text-base">Queue Complete</h3>
                <p className="text-xs text-gray-500">
                  Switch to Active/All or import more leads from GMB / CSV.
                </p>
              </div>
            ) : (
              <>
                <div className="crm-card space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="crm-status-tag">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: STATUS_MAP[currentLead.status]?.dot || "#64748b" }}
                          />
                          {STATUS_MAP[currentLead.status]?.label || currentLead.status}
                        </span>

                        {!currentLead.website ? (
                          <span className="crm-status-tag">No Website</span>
                        ) : (
                          <a
                            href={
                              currentLead.website.startsWith("http")
                                ? currentLead.website
                                : `https://${currentLead.website}`
                            }
                            target="_blank"
                            rel="noreferrer"
                            className="crm-status-tag"
                          >
                            <Globe size={11} /> Website
                          </a>
                        )}

                        {currentLead.call_attempts > 0 && (
                          <span className="text-xs text-gray-500">
                            {currentLead.call_attempts} call{currentLead.call_attempts > 1 ? "s" : ""}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl font-bold text-gray-900 truncate">{currentLead.name}</h2>
                      <p className="text-xs text-gray-500">{currentLead.category || "Local Business"}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() =>
                          queue.length > 1 &&
                          setSelectedLeadId(queue[(currentIdx - 1 + queue.length) % queue.length].id)
                        }
                        className="admin-secondary px-2.5 py-2"
                        title="Previous"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={() =>
                          queue.length > 1 && setSelectedLeadId(queue[(currentIdx + 1) % queue.length].id)
                        }
                        className="admin-secondary px-2.5 py-2"
                        title="Next"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                    {currentLead.rating != null && (
                      <span className="inline-flex items-center gap-1 font-semibold text-gray-800">
                        <Star size={14} className="text-amber-500 fill-amber-500" />
                        {currentLead.rating} ({currentLead.review_count || 0} reviews)
                      </span>
                    )}
                    {currentLead.address && (
                      <a
                        href={
                          currentLead.gmb_url ||
                          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${currentLead.name} ${currentLead.address}`
                          )}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-gray-500 hover:text-blue-600 truncate max-w-full"
                      >
                        <MapPin size={14} />
                        <span className="truncate">{currentLead.address}</span>
                      </a>
                    )}
                  </div>

                  {/* Call Button (marks lead as called immediately on click!) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <a
                      href={`tel:${currentLead.phone_normalized || currentLead.phone}`}
                      onClick={() => void handleQuickCall(currentLead, true)}
                      className="sm:col-span-8 crm-call-btn justify-between"
                    >
                      <span className="flex items-center gap-2.5">
                        <Phone size={18} />
                        <span>
                          <span className="block leading-tight">Call Now & Mark Called</span>
                          <span className="block text-xs font-normal opacity-90">{currentLead.phone}</span>
                        </span>
                      </span>
                      {timerActive && (
                        <span className="px-2 py-1 rounded bg-black/20 text-xs font-mono flex items-center gap-1">
                          <Clock size={12} /> {formatTimer(elapsedSec)}
                        </span>
                      )}
                    </a>

                    <div className="sm:col-span-4 grid grid-cols-3 gap-2">
                      <a
                        href={`https://wa.me/${(currentLead.phone_normalized || "").replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="admin-secondary flex-col py-2 text-[11px] gap-1"
                      >
                        <MessageSquare size={15} className="text-emerald-600" />
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(currentLead.phone);
                          setCopied(true);
                          notify("Phone copied");
                          setTimeout(() => setCopied(false), 1500);
                        }}
                        className="admin-secondary flex-col py-2 text-[11px] gap-1"
                      >
                        {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowScript(!showScript)}
                        className="admin-secondary flex-col py-2 text-[11px] gap-1"
                      >
                        <FileText size={15} className="text-blue-600" />
                        Script
                      </button>
                    </div>
                  </div>

                  {showScript && (
                    <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-950 leading-relaxed">
                      <strong className="block mb-1">Call Script</strong>
                      {lists.find((l) => l.id === currentLead.list_id)?.script || settings.default_script}
                    </div>
                  )}

                  {/* Outcome Buttons */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Call Outcome</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {LEAD_STATUSES.filter((s) => s.id !== "new").map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setOutcome(st.id)}
                          className={`px-3 py-2 rounded-md border text-xs font-semibold text-left flex items-center gap-2 ${
                            outcome === st.id
                              ? "border-blue-600 bg-blue-50 text-blue-800 ring-1 ring-blue-600"
                              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: st.dot }} />
                          <span className="truncate">{st.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Follow-up */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Follow-Up Schedule
                      </span>
                      {followUpAt && (
                        <button
                          type="button"
                          onClick={() => setFollowUpAt("")}
                          className="text-xs text-rose-600 hover:underline bg-transparent border-0"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: "2h" as const, label: "+2 Hours" },
                        { id: "tomorrow" as const, label: "Tomorrow 10am" },
                        { id: "3d" as const, label: "+3 Days" },
                        { id: "1w" as const, label: "Next Week" },
                      ].map((chip) => (
                        <button
                          key={chip.id}
                          type="button"
                          onClick={() => {
                            setFollowUpAt(getQuickFollowUp(chip.id));
                            if (outcome === "called" || outcome === "no_answer") setOutcome("follow_up");
                          }}
                          className="px-2.5 py-1 rounded border border-gray-200 bg-gray-50 hover:bg-gray-100 text-xs text-gray-700"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="datetime-local"
                      value={followUpAt}
                      onChange={(e) => setFollowUpAt(e.target.value)}
                      className="w-full"
                    />
                  </div>

                  {/* Notes */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Call Notes</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Notes from the call..."
                      className="w-full"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={savingCall}
                    onClick={() => void handleSaveAndNext()}
                    className="admin-primary w-full py-3 text-sm"
                  >
                    {savingCall ? "Saving..." : "Save Call & Next Lead"}
                    <ChevronRight size={16} />
                  </button>
                </div>

                {currentLeadHistory.length > 0 && (
                  <div className="crm-card space-y-3">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                      <History size={14} /> Call History ({currentLeadHistory.length})
                    </div>
                    <div className="space-y-2">
                      {currentLeadHistory.slice(0, 6).map((log) => (
                        <div
                          key={log.id}
                          className="flex items-start justify-between gap-3 text-xs border-l-2 border-gray-200 pl-3"
                        >
                          <div>
                            <span className="font-semibold text-gray-900">
                              {STATUS_MAP[log.outcome]?.label || log.outcome}
                            </span>
                            {log.duration_seconds > 0 && (
                              <span className="text-gray-400 ml-2">({formatTimer(log.duration_seconds)})</span>
                            )}
                            {log.notes && <p className="text-gray-600 mt-0.5">{log.notes}</p>}
                          </div>
                          <span className="text-gray-400 shrink-0">{formatRelative(log.called_at)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* FOLLOW-UPS                                                       */}
        {/* ================================================================ */}
        {tab === "followups" && (
          <div className="w-full space-y-5">
            {[
              { title: "Overdue", items: followUpGroups.overdue, color: "text-rose-600" },
              { title: "Due Today", items: followUpGroups.today, color: "text-amber-600" },
              { title: "Upcoming", items: followUpGroups.upcoming, color: "text-blue-600" },
            ].map((grp) =>
              grp.items.length ? (
                <div key={grp.title} className="space-y-2.5">
                  <div className={`text-xs font-bold uppercase tracking-wider ${grp.color}`}>
                    {grp.title} ({grp.items.length})
                  </div>
                  {grp.items.map((lead) => (
                    <div
                      key={lead.id}
                      className="crm-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-gray-900">{lead.name}</span>
                          <span className="crm-status-tag">
                            {STATUS_MAP[lead.status]?.label || lead.status}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          {lead.phone} •{" "}
                          <span className="text-blue-600 font-semibold">
                            {new Date(lead.follow_up_at!).toLocaleString()} ({formatRelative(lead.follow_up_at)})
                          </span>
                        </div>
                        {lead.notes && <p className="text-xs text-gray-600">{lead.notes}</p>}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`tel:${lead.phone_normalized || lead.phone}`}
                          onClick={() => void handleQuickCall(lead)}
                          className="crm-call-btn-sm"
                        >
                          <Phone size={13} /> Call
                        </a>
                        <button
                          onClick={() => {
                            setSelectedLeadId(lead.id);
                            setTab("dialer");
                          }}
                          className="admin-secondary py-1.5 px-2.5 text-xs"
                        >
                          Open <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null
            )}
            {followUpGroups.overdue.length + followUpGroups.today.length + followUpGroups.upcoming.length === 0 && (
              <div className="crm-card text-center py-12 text-sm text-gray-500">No follow-ups scheduled yet.</div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* ALL LEADS                                                        */}
        {/* ================================================================ */}
        {tab === "leads" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[220px]">
                <Search size={15} className="text-gray-400 absolute left-3 top-3" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search business, phone, category, notes..."
                  className="w-full pl-9"
                />
              </div>
              <button onClick={() => setShowFilters(!showFilters)} className="admin-secondary">
                <SlidersHorizontal size={15} /> Filters
              </button>
              <button onClick={handleExportCsv} className="admin-secondary">
                <Download size={15} /> Export ({filteredLeads.length})
              </button>
            </div>

            {showFilters && (
              <div className="crm-card grid grid-cols-2 sm:grid-cols-5 gap-2.5 p-3.5">
                <select value={listFilter} onChange={(e) => setListFilter(e.target.value)}>
                  <option value="all">All Lists</option>
                  {lists.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="all">All Statuses</option>
                  {LEAD_STATUSES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <select value={websiteFilter} onChange={(e) => setWebsiteFilter(e.target.value)}>
                  <option value="all">Website: Any</option>
                  <option value="no">No Website Only</option>
                  <option value="yes">Has Website Only</option>
                </select>
                <input
                  type="number"
                  min="0"
                  placeholder="Min Reviews"
                  value={minReviews}
                  onChange={(e) => setMinReviews(e.target.value)}
                />
                <input
                  type="number"
                  min="0"
                  placeholder="Max Reviews"
                  value={maxReviews}
                  onChange={(e) => setMaxReviews(e.target.value)}
                />
              </div>
            )}

            {selectedIds.size > 0 && (
              <div className="crm-card bg-blue-50 border-blue-200 flex flex-wrap items-center justify-between gap-2 p-3">
                <span className="text-xs font-bold text-blue-900">{selectedIds.size} selected</span>
                <div className="flex items-center gap-2">
                  <select
                    defaultValue=""
                    onChange={(e) => void handleBulkStatus(e.target.value)}
                    className="text-xs py-1.5"
                  >
                    <option value="" disabled>
                      Set Status...
                    </option>
                    {LEAD_STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => void handleBulkDelete()}
                    className="admin-secondary text-rose-600 border-rose-200 py-1.5 px-2.5 text-xs"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {filteredLeads.slice(0, 200).map((lead) => (
                <div
                  key={lead.id}
                  className="crm-card p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(lead.id)}
                      onChange={() =>
                        setSelectedIds((prev) => {
                          const next = new Set(prev);
                          if (next.has(lead.id)) next.delete(lead.id);
                          else next.add(lead.id);
                          return next;
                        })
                      }
                      className="mt-1"
                    />
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-gray-900 truncate">{lead.name}</span>
                        <span className="crm-status-tag">
                          {STATUS_MAP[lead.status]?.label || lead.status}
                        </span>
                        {!lead.website ? (
                          <span className="crm-status-tag">No Site</span>
                        ) : (
                          <span className="text-xs text-slate-600 inline-flex items-center gap-1">
                            <Globe size={11} /> Site
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 flex flex-wrap items-center gap-3">
                        <span className="font-medium text-gray-800">{lead.phone}</span>
                        {lead.rating != null && (
                          <span className="inline-flex items-center gap-1">
                            <Star size={12} className="text-amber-500 fill-amber-500" />
                            {lead.rating} ({lead.review_count || 0})
                          </span>
                        )}
                        {lead.category && <span>{lead.category}</span>}
                        {lead.last_called_at && <span>Called {formatRelative(lead.last_called_at)}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-6 sm:pl-0">
                    <a
                      href={`tel:${lead.phone_normalized || lead.phone}`}
                      onClick={() => void handleQuickCall(lead)}
                      className="crm-call-btn-sm"
                    >
                      <Phone size={13} /> Call
                    </a>
                    <button
                      onClick={() => {
                        setSelectedLeadId(lead.id);
                        setTab("dialer");
                      }}
                      className="admin-secondary py-1.5 px-2.5 text-xs"
                    >
                      Dialer <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* IMPORT CSV                                                       */}
        {/* ================================================================ */}
        {tab === "import" && (
          <div className="w-full space-y-4">
            <label className="crm-card block border border-dashed border-slate-300 hover:border-slate-500 text-center py-10 cursor-pointer">
              <input type="file" accept=".csv" onChange={(e) => void handleCsvFile(e)} className="hidden" />
              <Upload size={28} className="mx-auto text-slate-700 mb-2" />
              <div className="font-bold text-gray-900 text-sm">
                {csvFileName || "Tap to upload a .CSV lead list"}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {csvRows.length ? `${csvRows.length} rows ready to map` : "Auto-deduplicates phone numbers"}
              </div>
            </label>

            {csvRows.length > 0 && (
              <div className="crm-card space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Destination List</label>
                    <select value={importListId} onChange={(e) => setImportListId(e.target.value)} className="w-full">
                      <option value="">+ Create New List</option>
                      {lists.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {!importListId && (
                    <div>
                      <label className="block text-xs font-semibold mb-1">New List Name</label>
                      <input
                        value={importNewListName}
                        onChange={(e) => setImportNewListName(e.target.value)}
                        className="w-full"
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { k: "name", label: "Business Name *" },
                    { k: "phone", label: "Phone *" },
                    { k: "website", label: "Website" },
                    { k: "review_count", label: "Review Count" },
                    { k: "rating", label: "Rating" },
                    { k: "category", label: "Category" },
                    { k: "address", label: "Address" },
                    { k: "notes", label: "Notes" },
                  ].map((f) => (
                    <div key={f.k} className="flex items-center justify-between gap-2 border border-gray-200 rounded p-2">
                      <span className="text-xs font-semibold text-gray-700">{f.label}</span>
                      <select
                        value={colMap[f.k] || ""}
                        onChange={(e) => setColMap({ ...colMap, [f.k]: e.target.value })}
                        className="text-xs py-1 max-w-[150px]"
                      >
                        <option value="">-- Skip --</option>
                        {csvHeaders.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <button
                  disabled={importing}
                  onClick={() => void handleRunImport()}
                  className="admin-primary w-full py-3"
                >
                  {importing ? "Importing..." : `Import ${csvRows.length} Leads`}
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* ANALYTICS                                                        */}
        {/* ================================================================ */}
        {tab === "analytics" && (
          <div className="w-full space-y-4">
            <div className="crm-card space-y-2.5">
              <div className="flex items-center justify-between text-sm font-bold text-gray-900">
                <span className="flex items-center gap-2">
                  <Target size={16} className="text-slate-700" /> Daily Call Goal
                </span>
                <span>
                  {analytics.callsToday} / {settings.daily_call_goal} calls
                </span>
              </div>
              <div className="h-2.5 bg-slate-100 overflow-hidden rounded">
                <div
                  className="h-full bg-slate-900 transition-all"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((analytics.callsToday / Math.max(1, settings.daily_call_goal)) * 100)
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="crm-kpi-grid">
              <div className="crm-card space-y-1">
                <div className="text-xs text-gray-500 flex justify-between">
                  Calls Today <PhoneCall size={14} className="text-slate-700" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.callsToday}</div>
              </div>
              <div className="crm-card space-y-1">
                <div className="text-xs text-gray-500 flex justify-between">
                  Connect Rate <TrendingUp size={14} className="text-slate-700" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.connectRate}%</div>
              </div>
              <div className="crm-card space-y-1">
                <div className="text-xs text-gray-500 flex justify-between">
                  Interested <Users size={14} className="text-slate-700" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.interested}</div>
              </div>
              <div className="crm-card space-y-1">
                <div className="text-xs text-gray-500 flex justify-between">
                  Closed Won <CheckCircle2 size={14} className="text-slate-700" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{analytics.closedWon}</div>
              </div>
            </div>

            <div className="crm-card space-y-3">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">7-Day Call Activity</div>
              <div className="flex items-end justify-between gap-2 h-36 pt-4">
                {analytics.days.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[11px] text-gray-500">{d.count}</span>
                    <div
                      className="w-full max-w-[36px] bg-slate-900"
                      style={{ height: `${Math.max(6, Math.round((d.count / analytics.maxDay) * 100))}%` }}
                    />
                    <span className="text-[11px] text-gray-600">{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
          </>
        )}
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav className="crm-mobile-bar">
        {navTabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={tab === t.id ? "is-active" : ""}
            >
              <Icon size={18} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={(e) => void handleAddLead(e)} className="crm-card w-full max-w-md space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base">Add New Lead</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="bg-transparent border-0">
                <X size={18} />
              </button>
            </div>
            <input
              required
              placeholder="Business Name *"
              value={newLead.name}
              onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
              className="w-full"
            />
            <input
              required
              placeholder="Phone Number *"
              value={newLead.phone}
              onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
              className="w-full"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Website"
                value={newLead.website}
                onChange={(e) => setNewLead({ ...newLead, website: e.target.value })}
              />
              <input
                placeholder="Category"
                value={newLead.category}
                onChange={(e) => setNewLead({ ...newLead, category: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.1"
                placeholder="Rating"
                value={newLead.rating}
                onChange={(e) => setNewLead({ ...newLead, rating: e.target.value })}
              />
              <input
                type="number"
                placeholder="Reviews"
                value={newLead.review_count}
                onChange={(e) => setNewLead({ ...newLead, review_count: e.target.value })}
              />
            </div>
            <select
              value={newLead.list_id}
              onChange={(e) => setNewLead({ ...newLead, list_id: e.target.value })}
              className="w-full"
            >
              <option value="">No List</option>
              {lists.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
            <textarea
              rows={2}
              placeholder="Notes"
              value={newLead.notes}
              onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
              className="w-full"
            />
            <button type="submit" className="admin-primary w-full py-2.5">
              Save Lead
            </button>
          </form>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-16 right-4 z-50 px-4 py-2.5 rounded-lg text-xs font-semibold shadow-lg border ${
            toast.type === "err"
              ? "bg-rose-50 border-rose-200 text-rose-800"
              : "bg-gray-900 border-gray-800 text-white"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
