"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Layers,
  Users,
  Upload,
  BarChart3,
  RefreshCw,
  Globe,
  Search,
  SlidersHorizontal,
  Download,
  Plus,
  Trash2,
  X,
  CheckCircle2,
  Target,
  TrendingUp,
  Bookmark,
  Pencil,
  PhoneCall,
} from "lucide-react";
import { AdminHeader } from "@/components/blog/AdminHeader";
import { EditLeadModal } from "./EditLeadModal";
import {
  Lead,
  LeadList,
  CallLog,
  CrmSettings,
  LEAD_STATUSES,
  STATUS_MAP,
  formatRelative,
  parseCsvText,
} from "./crmShared";
import "./crm.css";

export function LeadsWorkspace() {
  const searchParams = useSearchParams();
  const initialBatchParam = searchParams.get("batch") || "all";

  const [tab, setTab] = useState<"leads" | "import" | "analytics">("leads");
  const [lists, setLists] = useState<LeadList[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [settings, setSettings] = useState<CrmSettings>({
    id: 1,
    daily_call_goal: 50,
    default_script: "",
  });
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  // Leads filters
  const [search, setSearch] = useState("");
  const [listFilter, setListFilter] = useState(initialBatchParam);
  const [assigneeFilter, setAssigneeFilter] = useState("all"); // 'all' | 'unassigned' | 'asad' | 'saif'
  const [statusFilter, setStatusFilter] = useState("all");
  const [websiteFilter, setWebsiteFilter] = useState("all");
  const [minReviews, setMinReviews] = useState("");
  const [maxReviews, setMaxReviews] = useState("");
  const [showFilters, setShowFilters] = useState(initialBatchParam !== "all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLead, setNewLead] = useState({
    name: "",
    contact_name: "",
    email: "",
    phone: "",
    website: "",
    category: "",
    address: "",
    review_count: "",
    rating: "",
    list_id: "",
    assigned_to: "",
    notes: "",
  });

  // Import state (always creates a new timestamped batch)
  const [csvRows, setCsvRows] = useState<Record<string, string>[]>([]);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvFileName, setCsvFileName] = useState("");
  const [colMap, setColMap] = useState<Record<string, string>>({});
  const [importBatchName, setImportBatchName] = useState("");
  const [importAssign, setImportAssign] = useState<"unassigned" | "asad" | "saif" | "split">("unassigned");
  const [importing, setImporting] = useState(false);

  const notify = useCallback((msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/crm", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load leads");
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

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    const minR = minReviews !== "" ? Number(minReviews) : null;
    const maxR = maxReviews !== "" ? Number(maxReviews) : null;
    return leads.filter((l) => {
      if (listFilter !== "all" && l.list_id !== listFilter) return false;
      if (assigneeFilter === "unassigned" && l.assigned_to) return false;
      if (assigneeFilter === "asad" && l.assigned_to !== "asad") return false;
      if (assigneeFilter === "saif" && l.assigned_to !== "saif") return false;
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (websiteFilter === "yes" && !l.website) return false;
      if (websiteFilter === "no" && Boolean(l.website)) return false;
      if (minR !== null && (l.review_count || 0) < minR) return false;
      if (maxR !== null && (l.review_count || 0) > maxR) return false;
      if (q) {
        const hay = `${l.name} ${l.contact_name || ""} ${l.phone} ${l.category} ${l.address} ${l.notes}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [leads, search, listFilter, assigneeFilter, statusFilter, websiteFilter, minReviews, maxReviews]);

  const analytics = useMemo(() => {
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const callsToday = callLogs.filter((c) => new Date(c.called_at) >= startToday).length;
    const asadCallsToday = callLogs.filter(
      (c) => c.caller === "asad" && new Date(c.called_at) >= startToday
    ).length;
    const saifCallsToday = callLogs.filter(
      (c) => c.caller === "saif" && new Date(c.called_at) >= startToday
    ).length;
    const interested = leads.filter((l) => l.status === "interested" || l.status === "proposal").length;
    const closedWon = leads.filter((l) => l.status === "closed_won").length;
    const connectedSet = new Set(["called", "interested", "proposal", "later", "follow_up", "not_interested", "closed_won"]);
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
    const byStatus = LEAD_STATUSES.map((s) => ({
      ...s,
      count: leads.filter((l) => l.status === s.id).length,
    }));
    return { callsToday, asadCallsToday, saifCallsToday, interested, closedWon, connectRate, days, maxDay, byStatus };
  }, [leads, callLogs]);

  const handleToggleBookmark = async (lead: Lead) => {
    const nextState = !lead.is_bookmarked;
    const res = await fetch(`/api/admin/crm/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "toggle_bookmark",
        is_bookmarked: nextState,
        bookmarked_from: nextState ? "main" : null,
      }),
    });
    const data = await res.json();
    if (res.ok && data.lead) {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? data.lead : l)));
      notify(nextState ? "Bookmarked" : "Bookmark removed");
    }
  };

  const handleEditLeadSave = async (id: string, patch: Record<string, unknown>) => {
    const res = await fetch(`/api/admin/crm/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
    notify("Lead updated");
  };

  const handleCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFileName(file.name);
    const stamp = new Date().toLocaleString(undefined, {
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    setImportBatchName(`${file.name.replace(/\.csv$/i, "")} (${stamp})`);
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
      const assignedTo = importAssign === "asad" || importAssign === "saif" ? importAssign : null;
      const listRes = await fetch("/api/admin/crm/lists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: importBatchName.trim() || `Batch (${new Date().toLocaleDateString()})`,
          source: "upload",
          assigned_to: assignedTo,
        }),
      });
      const listData = await listRes.json();
      if (!listRes.ok) throw new Error(listData.error);
      const listId = listData.list.id;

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
        body: JSON.stringify({ leads: payloadLeads, list_id: listId, assigned_to: assignedTo }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      if (importAssign === "split") {
        await fetch("/api/admin/crm/lists", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "split_50_50", list_id: listId, only_unassigned: false }),
        });
      }

      notify(`Imported ${data.inserted} leads into new batch (${data.skipped} skipped)`);
      setCsvRows([]);
      setCsvFileName("");
      await loadAll();
      setListFilter(listId);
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
        body: JSON.stringify({ ...newLead, assigned_to: newLead.assigned_to || null }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setLeads((prev) => [data.lead, ...prev]);
      setShowAddModal(false);
      setNewLead({
        name: "",
        contact_name: "",
        email: "",
        phone: "",
        website: "",
        category: "",
        address: "",
        review_count: "",
        rating: "",
        list_id: "",
        assigned_to: "",
        notes: "",
      });
      notify("Lead added");
    } catch (err: any) {
      notify(err.message || "Could not add lead", "err");
    }
  };

  const handleBulkPatch = async (patch: Record<string, unknown>, label: string) => {
    if (!selectedIds.size) return;
    const ids = Array.from(selectedIds);
    await fetch("/api/admin/crm/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids, patch }),
    });
    setLeads((prev) => prev.map((l) => (selectedIds.has(l.id) ? { ...l, ...patch } : l)));
    setSelectedIds(new Set());
    notify(`${label} (${ids.length} leads)`);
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
    const headers = [
      "Name",
      "Contact",
      "Email",
      "Phone",
      "Website",
      "Rating",
      "Reviews",
      "Category",
      "Assigned",
      "Status",
      "Notes",
    ];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [
        l.name,
        l.contact_name,
        l.email,
        l.phone,
        l.website,
        l.rating,
        l.review_count,
        l.category,
        l.assigned_to || "unassigned",
        l.status,
        l.notes,
      ]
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

  return (
    <div className="crm-shell">
      <AdminHeader />

      <main className="admin-container">
        <div className="crm-toolbar">
          <div className="crm-tabs">
            <Link href="/admin/crm" className="crm-tab-btn">
              <Layers size={14} />
              <span>Batches &amp; Split</span>
            </Link>
            <button
              onClick={() => setTab("leads")}
              className={`crm-tab-btn ${tab === "leads" ? "is-active" : ""}`}
            >
              <Users size={14} />
              <span>Leads</span>
              <span className="crm-count-text">({leads.length})</span>
            </button>
            <button
              onClick={() => setTab("import")}
              className={`crm-tab-btn ${tab === "import" ? "is-active" : ""}`}
            >
              <Upload size={14} />
              <span>Import Batch</span>
            </button>
            <button
              onClick={() => setTab("analytics")}
              className={`crm-tab-btn ${tab === "analytics" ? "is-active" : ""}`}
            >
              <BarChart3 size={14} />
              <span>Analytics</span>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button onClick={() => void loadAll()} className="admin-secondary" disabled={loading}>
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button onClick={() => setShowAddModal(true)} className="admin-primary">
              <Plus size={14} />
              Add Lead
            </button>
          </div>
        </div>

        {loading && leads.length === 0 ? (
          <div className="crm-card space-y-3">
            <div className="admin-skeleton h-9 w-full" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="admin-skeleton h-12 w-full" />
            ))}
          </div>
        ) : (
          <>
            {tab === "leads" && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search size={14} className="text-slate-400 absolute left-3 top-2.5" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search business, contact, phone, category..."
                      className="w-full pl-9"
                    />
                  </div>
                  <button onClick={() => setShowFilters(!showFilters)} className="admin-secondary">
                    <SlidersHorizontal size={14} /> Filters
                  </button>
                  <button onClick={handleExportCsv} className="admin-secondary">
                    <Download size={14} /> Export ({filteredLeads.length})
                  </button>
                </div>

                {showFilters && (
                  <div className="crm-card grid grid-cols-1 sm:grid-cols-6 gap-2.5 p-3">
                    <select value={listFilter} onChange={(e) => setListFilter(e.target.value)}>
                      <option value="all">All Batches</option>
                      {lists.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                    <select value={assigneeFilter} onChange={(e) => setAssigneeFilter(e.target.value)}>
                      <option value="all">Caller: All</option>
                      <option value="unassigned">Unassigned</option>
                      <option value="asad">Asad</option>
                      <option value="saif">Saif</option>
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
                  <div className="crm-card flex flex-wrap items-center justify-between gap-2 p-2.5 bg-slate-50">
                    <span className="text-xs font-bold text-[#121b34]">{selectedIds.size} selected</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => void handleBulkPatch({ assigned_to: "asad" }, "Assigned to Asad")}
                        className="admin-secondary h-8 px-2.5 text-xs"
                      >
                        Assign → Asad
                      </button>
                      <button
                        onClick={() => void handleBulkPatch({ assigned_to: "saif" }, "Assigned to Saif")}
                        className="admin-secondary h-8 px-2.5 text-xs"
                      >
                        Assign → Saif
                      </button>
                      <button
                        onClick={() => void handleBulkPatch({ assigned_to: null }, "Unassigned")}
                        className="admin-secondary h-8 px-2.5 text-xs"
                      >
                        Unassign
                      </button>
                      <select
                        defaultValue=""
                        onChange={(e) => void handleBulkPatch({ status: e.target.value }, "Updated status")}
                        className="text-xs"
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
                      <button onClick={() => void handleBulkDelete()} className="admin-secondary h-8 px-2.5 text-xs">
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                )}

                {/* Desktop Table (No direct Call buttons; calling happens from Asad/Saif) */}
                <div className="crm-table-wrap">
                  <table className="crm-table">
                    <thead>
                      <tr>
                        <th style={{ width: 36 }}>
                          <input
                            type="checkbox"
                            checked={filteredLeads.length > 0 && selectedIds.size === filteredLeads.length}
                            onChange={() => {
                              if (selectedIds.size === filteredLeads.length) setSelectedIds(new Set());
                              else setSelectedIds(new Set(filteredLeads.map((l) => l.id)));
                            }}
                          />
                        </th>
                        <th>Business</th>
                        <th>Phone</th>
                        <th>Assigned</th>
                        <th>Website</th>
                        <th>Reviews</th>
                        <th>Status</th>
                        <th style={{ textAlign: "right" }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLeads.slice(0, 250).map((lead) => (
                        <tr key={lead.id}>
                          <td>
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
                            />
                          </td>
                          <td>
                            <div className="font-semibold text-[#121b34]">{lead.name}</div>
                            <div className="text-xs text-slate-500">
                              {lead.contact_name ? `${lead.contact_name} • ` : ""}
                              {lead.category || ""}
                            </div>
                          </td>
                          <td className="font-medium whitespace-nowrap">{lead.phone}</td>
                          <td>
                            <span className="crm-status-tag">
                              {lead.assigned_to ? lead.assigned_to.toUpperCase() : "Unassigned"}
                            </span>
                          </td>
                          <td>
                            {lead.website ? (
                              <a
                                href={lead.website.startsWith("http") ? lead.website : `https://${lead.website}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs text-[#2055e8] underline inline-flex items-center gap-1"
                              >
                                <Globe size={12} /> Site
                              </a>
                            ) : (
                              <span className="text-xs text-slate-400">None</span>
                            )}
                          </td>
                          <td className="whitespace-nowrap text-xs text-slate-600">
                            {lead.rating != null ? `${lead.rating}★ ` : ""}({lead.review_count || 0})
                          </td>
                          <td>
                            <span className="crm-status-tag">
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ background: STATUS_MAP[lead.status]?.dot || "#64748b" }}
                              />
                              {STATUS_MAP[lead.status]?.label || lead.status}
                            </span>
                          </td>
                          <td>
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => void handleToggleBookmark(lead)}
                                className={`admin-secondary h-[30px] px-2 ${
                                  lead.is_bookmarked ? "border-[#f45c2a] text-[#f45c2a]" : ""
                                }`}
                                title="Bookmark"
                              >
                                <Bookmark size={12} className={lead.is_bookmarked ? "fill-[#f45c2a]" : ""} />
                              </button>
                              <button
                                onClick={() => setEditingLead(lead)}
                                className="admin-secondary h-[30px] px-2"
                                title="Edit Lead"
                              >
                                <Pencil size={12} />
                              </button>
                              {lead.assigned_to && (
                                <Link
                                  href={`/admin/crm/${lead.assigned_to}?lead=${lead.id}`}
                                  className="admin-secondary h-[30px] px-2.5 text-xs"
                                >
                                  {lead.assigned_to === "asad" ? "Asad" : "Saif"}
                                </Link>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Lead Cards (No direct Call buttons; assign or open in caller desk) */}
                <div className="crm-mobile-leads">
                  {filteredLeads.slice(0, 150).map((lead) => (
                    <div key={lead.id} className="crm-card p-3.5 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-[#121b34] break-words">{lead.name}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {lead.phone} • {lead.review_count || 0} rev •{" "}
                            {lead.assigned_to ? lead.assigned_to.toUpperCase() : "Unassigned"}
                          </div>
                        </div>
                        <span className="crm-status-tag shrink-0">
                          {STATUS_MAP[lead.status]?.label || lead.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleToggleBookmark(lead)}
                          className={`admin-secondary h-[34px] px-2.5 ${
                            lead.is_bookmarked ? "border-[#f45c2a] text-[#f45c2a]" : ""
                          }`}
                        >
                          <Bookmark size={13} className={lead.is_bookmarked ? "fill-[#f45c2a]" : ""} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingLead(lead)}
                          className="admin-secondary h-[34px] px-3 text-xs"
                        >
                          <Pencil size={12} /> Edit
                        </button>
                        {lead.assigned_to ? (
                          <Link
                            href={`/admin/crm/${lead.assigned_to}?lead=${lead.id}`}
                            className="admin-primary h-[34px] px-3 text-xs flex-1 justify-center"
                          >
                            Open in {lead.assigned_to === "asad" ? "Asad" : "Saif"}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              void fetch(`/api/admin/crm/leads/${lead.id}`, {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ action: "edit_lead", assigned_to: "asad" }),
                              }).then(() => loadAll())
                            }
                            className="admin-secondary h-[34px] px-3 text-xs flex-1 justify-center"
                          >
                            Assign → Asad
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "import" && (
              <div className="crm-two-col">
                <div className="crm-card space-y-4">
                  <label className="block border border-dashed border-slate-300 hover:border-[#2055e8] rounded text-center py-10 px-4 cursor-pointer">
                    <input type="file" accept=".csv" onChange={(e) => void handleCsvFile(e)} className="hidden" />
                    <Upload size={26} className="mx-auto text-[#2055e8] mb-2" />
                    <div className="font-semibold text-[#121b34] text-sm">
                      {csvFileName || "Select a .CSV file (creates a new batch)"}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {csvRows.length ? `${csvRows.length} rows detected` : "Auto-deduplicates phone numbers"}
                    </div>
                  </label>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1 text-slate-700">New Batch Name</label>
                      <input
                        value={importBatchName}
                        onChange={(e) => setImportBatchName(e.target.value)}
                        placeholder="e.g. Mumbai Interior Designers (Dec 01)"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1 text-slate-700">Assign New Batch To</label>
                      <select
                        value={importAssign}
                        onChange={(e) => setImportAssign(e.target.value as any)}
                        className="w-full"
                      >
                        <option value="unassigned">Leave Unassigned</option>
                        <option value="split">Split 50/50 (Asad &amp; Saif)</option>
                        <option value="asad">Assign All to Asad</option>
                        <option value="saif">Assign All to Saif</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="crm-card space-y-3">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Column Mapping</div>
                  {csvRows.length === 0 ? (
                    <p className="text-xs text-slate-500 m-0">Upload a CSV file to map columns.</p>
                  ) : (
                    <>
                      <div className="space-y-2">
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
                          <div
                            key={f.k}
                            className="flex items-center justify-between gap-2 border border-slate-200 rounded px-3 py-1.5"
                          >
                            <span className="text-xs font-semibold text-slate-700">{f.label}</span>
                            <select
                              value={colMap[f.k] || ""}
                              onChange={(e) => setColMap({ ...colMap, [f.k]: e.target.value })}
                              className="text-xs max-w-[160px]"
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
                        className="admin-primary w-full justify-center"
                      >
                        {importing ? "Importing..." : `Import ${csvRows.length} Leads into New Batch`}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {tab === "analytics" && (
              <div className="space-y-4">
                <div className="crm-card space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#121b34]">
                    <span className="flex items-center gap-2 uppercase tracking-wider text-slate-600">
                      <Target size={14} /> Team Daily Call Goal
                    </span>
                    <span>
                      {analytics.callsToday} / {settings.daily_call_goal} calls (Asad: {analytics.asadCallsToday} • Saif:{" "}
                      {analytics.saifCallsToday})
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 overflow-hidden rounded">
                    <div
                      className="h-full bg-[#2055e8] transition-all"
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
                    <div className="text-xs text-slate-500 flex justify-between">
                      Calls Today <PhoneCall size={14} className="text-[#2055e8]" />
                    </div>
                    <div className="text-2xl font-bold text-[#121b34]">{analytics.callsToday}</div>
                  </div>
                  <div className="crm-card space-y-1">
                    <div className="text-xs text-slate-500 flex justify-between">
                      Connect Rate <TrendingUp size={14} className="text-[#2055e8]" />
                    </div>
                    <div className="text-2xl font-bold text-[#121b34]">{analytics.connectRate}%</div>
                  </div>
                  <div className="crm-card space-y-1">
                    <div className="text-xs text-slate-500 flex justify-between">
                      Interested / Proposal <Users size={14} className="text-[#f45c2a]" />
                    </div>
                    <div className="text-2xl font-bold text-[#121b34]">{analytics.interested}</div>
                  </div>
                  <div className="crm-card space-y-1">
                    <div className="text-xs text-slate-500 flex justify-between">
                      Closed Won <CheckCircle2 size={14} className="text-emerald-600" />
                    </div>
                    <div className="text-2xl font-bold text-[#121b34]">{analytics.closedWon}</div>
                  </div>
                </div>

                <div className="crm-two-col">
                  <div className="crm-card space-y-3">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      7-Day Call Activity
                    </div>
                    <div className="flex items-end justify-between gap-2 h-40 pt-4">
                      {analytics.days.map((d, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <span className="text-[11px] text-slate-500">{d.count}</span>
                          <div
                            className="w-full max-w-[36px] bg-[#2055e8]"
                            style={{ height: `${Math.max(6, Math.round((d.count / analytics.maxDay) * 100))}%` }}
                          />
                          <span className="text-[11px] text-slate-600">{d.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="crm-card space-y-2.5">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Pipeline Breakdown ({leads.length} total)
                    </div>
                    <div className="space-y-2">
                      {analytics.byStatus.map((s) => (
                        <div
                          key={s.id}
                          className="flex items-center justify-between text-xs border-b border-slate-100 pb-1.5 last:border-b-0"
                        >
                          <span className="flex items-center gap-2 text-slate-700">
                            <span className="w-2 h-2 rounded-full" style={{ background: s.dot }} />
                            {s.label}
                          </span>
                          <span className="font-semibold text-[#121b34]">{s.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <EditLeadModal
        lead={editingLead}
        onClose={() => setEditingLead(null)}
        onSave={handleEditLeadSave}
      />

      {showAddModal && (
        <div className="crm-modal-backdrop" role="dialog" aria-modal="true">
          <form onSubmit={(e) => void handleAddLead(e)} className="crm-postcall-sheet">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h3 className="font-bold text-[#121b34] text-sm m-0">Add Lead</h3>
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
            <div className="grid grid-cols-2 gap-2">
              <input
                placeholder="Contact / Owner Name"
                value={newLead.contact_name}
                onChange={(e) => setNewLead({ ...newLead, contact_name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                value={newLead.email}
                onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
              />
            </div>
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
              <select
                value={newLead.list_id}
                onChange={(e) => setNewLead({ ...newLead, list_id: e.target.value })}
              >
                <option value="">No Batch</option>
                {lists.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
              <select
                value={newLead.assigned_to}
                onChange={(e) => setNewLead({ ...newLead, assigned_to: e.target.value })}
              >
                <option value="">Unassigned</option>
                <option value="asad">Assign: Asad</option>
                <option value="saif">Assign: Saif</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Notes"
              value={newLead.notes}
              onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
              className="w-full"
            />
            <button type="submit" className="admin-primary w-full justify-center">
              Save Lead
            </button>
          </form>
        </div>
      )}

      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 px-3.5 py-2 rounded text-xs font-semibold border ${
            toast.type === "err"
              ? "bg-white border-rose-300 text-rose-800"
              : "bg-[#121b34] border-[#121b34] text-white"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
