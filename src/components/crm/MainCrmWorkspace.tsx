"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Users,
  Bookmark,
  Layers,
  Split,
  Settings,
  RefreshCw,
  ArrowRight,
  AlertCircle,
  UserCheck,
  Pencil,
  History,
} from "lucide-react";
import { AdminHeader } from "@/components/blog/AdminHeader";
import { SettingsModal } from "./SettingsModal";
import { EditLeadModal } from "./EditLeadModal";
import { CallsMadeView } from "./CallsMadeView";
import {
  Lead,
  LeadList,
  CallLog,
  CrmSettings,
  STATUS_MAP,
  formatRelative,
} from "./crmShared";
import "./crm.css";

export function MainCrmWorkspace() {
  const [tab, setTab] = useState<"batches" | "calls" | "bookmarks">("batches");
  const [lists, setLists] = useState<LeadList[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [settings, setSettings] = useState<CrmSettings>({
    id: 1,
    daily_call_goal: 50,
    default_script: "",
  });
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [migrationNeeded, setMigrationNeeded] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);

  const notify = useCallback((msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/crm", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        if (data.migrationNeeded) setMigrationNeeded(true);
        throw new Error(data.error || "Failed to load CRM");
      }
      setMigrationNeeded(Boolean(data.migrationNeeded));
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

  const stats = useMemo(() => {
    const startToday = new Date();
    startToday.setHours(0, 0, 0, 0);

    const unassigned = leads.filter((l) => !l.assigned_to);
    const asadLeads = leads.filter((l) => l.assigned_to === "asad");
    const saifLeads = leads.filter((l) => l.assigned_to === "saif");
    const bookmarked = leads.filter((l) => l.is_bookmarked);

    const asadCallsToday = callLogs.filter(
      (c) => c.caller === "asad" && new Date(c.called_at) >= startToday
    ).length;
    const saifCallsToday = callLogs.filter(
      (c) => c.caller === "saif" && new Date(c.called_at) >= startToday
    ).length;

    return {
      unassignedCount: unassigned.length,
      asadTotal: asadLeads.length,
      asadNew: asadLeads.filter((l) => l.status === "new").length,
      asadCallsToday,
      saifTotal: saifLeads.length,
      saifNew: saifLeads.filter((l) => l.status === "new").length,
      saifCallsToday,
      bookmarked,
    };
  }, [leads, callLogs]);

  const batchRows = useMemo(() => {
    return lists.map((list) => {
      const items = leads.filter((l) => l.list_id === list.id);
      return {
        list,
        total: items.length,
        unassigned: items.filter((l) => !l.assigned_to).length,
        asad: items.filter((l) => l.assigned_to === "asad").length,
        saif: items.filter((l) => l.assigned_to === "saif").length,
        called: items.filter((l) => l.status !== "new").length,
      };
    });
  }, [lists, leads]);

  const handleAssignBatch = async (listId: string, assignee: "asad" | "saif" | null) => {
    setBusyId(listId);
    try {
      const res = await fetch("/api/admin/crm/lists", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "assign_batch", list_id: listId, assigned_to: assignee }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to assign batch");
      notify(assignee ? `Batch assigned to ${assignee === "asad" ? "Asad" : "Saif"}` : "Batch unassigned");
      await loadAll();
    } catch (err: any) {
      notify(err.message || "Error", "err");
    } finally {
      setBusyId(null);
    }
  };

  const handleSplit5050 = async (listId: string | null, onlyUnassigned: boolean) => {
    setBusyId(listId || "global-split");
    try {
      const res = await fetch("/api/admin/crm/lists", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "split_50_50", list_id: listId, only_unassigned: onlyUnassigned }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Split failed");
      notify(`Split complete: ${data.asadCount} to Asad, ${data.saifCount} to Saif`);
      await loadAll();
    } catch (err: any) {
      notify(err.message || "Error splitting", "err");
    } finally {
      setBusyId(null);
    }
  };

  const handleUnbookmark = async (lead: Lead) => {
    const res = await fetch(`/api/admin/crm/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle_bookmark", is_bookmarked: false, bookmarked_from: null }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === lead.id ? { ...l, is_bookmarked: false, bookmarked_from: null } : l))
      );
      notify("Bookmark removed");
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

  const handleSaveSettings = async (patch: Partial<CrmSettings>) => {
    const res = await fetch("/api/admin/crm", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setSettings(data.settings);
    notify("Settings saved");
  };

  return (
    <div className="crm-shell">
      <AdminHeader />

      <main className="admin-container">
        {/* Top Toolbar (No Headings, No Direct Call Button) */}
        <div className="crm-toolbar">
          <div className="crm-tabs">
            <button
              onClick={() => setTab("batches")}
              className={`crm-tab-btn ${tab === "batches" ? "is-active" : ""}`}
            >
              <Layers size={14} />
              <span>Batches & Split</span>
              <span className="crm-count-text">({lists.length})</span>
            </button>
            <button
              onClick={() => setTab("calls")}
              className={`crm-tab-btn ${tab === "calls" ? "is-active" : ""}`}
            >
              <History size={14} />
              <span>Calls Made</span>
              <span className="crm-count-text">({callLogs.length})</span>
            </button>
            <button
              onClick={() => setTab("bookmarks")}
              className={`crm-tab-btn ${tab === "bookmarks" ? "is-active" : ""}`}
            >
              <Bookmark size={14} />
              <span>Bookmarked</span>
              <span className="crm-count-text">({stats.bookmarked.length})</span>
            </button>
            <Link href="/admin/crm/leads" className="crm-tab-btn">
              <Users size={14} />
              <span>All Leads</span>
              <span className="crm-count-text">({leads.length})</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button onClick={() => setSettingsOpen(true)} className="admin-secondary">
              <Settings size={14} />
              <span className="hidden sm:inline">Settings</span>
            </button>
            <button onClick={() => void loadAll()} className="admin-secondary" disabled={loading}>
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {migrationNeeded && (
          <div className="crm-card mb-4 text-xs space-y-1 border-amber-300 bg-amber-50">
            <div className="font-bold text-amber-900 flex items-center gap-2">
              <AlertCircle size={15} /> Database Migration Required (v2)
            </div>
            <p className="text-amber-800 m-0">
              Run <code>supabase/migration_v2.sql</code> in your Supabase SQL Editor to enable Asad/Saif splitting,
              bookmarks, and WhatsApp templates, then click Refresh.
            </p>
          </div>
        )}

        {loading && leads.length === 0 ? (
          <div className="space-y-4">
            <div className="crm-two-col">
              <div className="crm-card admin-skeleton h-28" />
              <div className="crm-card admin-skeleton h-28" />
            </div>
            <div className="crm-card space-y-2">
              <div className="admin-skeleton h-10 w-full" />
              <div className="admin-skeleton h-10 w-full" />
              <div className="admin-skeleton h-10 w-full" />
            </div>
          </div>
        ) : (
          <>
            {/* Caller Dashboards Strip (Asad & Saif) */}
            <div className="crm-two-col mb-4">
              <div className="crm-card flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2055e8]">Asad&apos;s Desk</div>
                  <div className="text-lg font-bold text-[#121b34]">
                    {stats.asadTotal} leads{" "}
                    <span className="text-xs font-medium text-slate-500">({stats.asadNew} new)</span>
                  </div>
                  <div className="text-xs text-slate-500">{stats.asadCallsToday} calls today</div>
                </div>
                <Link href="/admin/crm/asad" className="admin-primary">
                  Open <ArrowRight size={14} />
                </Link>
              </div>

              <div className="crm-card flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#f45c2a]">Saif&apos;s Desk</div>
                  <div className="text-lg font-bold text-[#121b34]">
                    {stats.saifTotal} leads{" "}
                    <span className="text-xs font-medium text-slate-500">({stats.saifNew} new)</span>
                  </div>
                  <div className="text-xs text-slate-500">{stats.saifCallsToday} calls today</div>
                </div>
                <Link href="/admin/crm/saif" className="admin-primary">
                  Open <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {tab === "batches" && (
              <div className="space-y-4">
                {/* Global Unassigned Split Bar */}
                <div className="crm-card flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-[#121b34]">
                      Unassigned Leads: {stats.unassignedCount}
                    </div>
                    <div className="text-xs text-slate-500">
                      Split unassigned leads evenly between Asad &amp; Saif, or assign an entire batch below.
                    </div>
                  </div>
                  <button
                    disabled={stats.unassignedCount === 0 || busyId === "global-split"}
                    onClick={() => void handleSplit5050(null, true)}
                    className="admin-primary"
                  >
                    <Split size={14} />
                    {busyId === "global-split" ? "Splitting..." : `Split ${stats.unassignedCount} Unassigned 50/50`}
                  </button>
                </div>

                {/* Batches Table (Desktop) */}
                <div className="crm-table-wrap">
                  <table className="crm-table">
                    <thead>
                      <tr>
                        <th>Batch</th>
                        <th>Leads</th>
                        <th>Unassigned</th>
                        <th>Asad</th>
                        <th>Saif</th>
                        <th>Progress</th>
                        <th style={{ textAlign: "right" }}>Assign / Split</th>
                      </tr>
                    </thead>
                    <tbody>
                      {batchRows.map((b) => (
                        <tr key={b.list.id}>
                          <td>
                            <div className="font-semibold text-[#121b34]">{b.list.name}</div>
                            <div className="text-xs text-slate-500">
                              {b.list.source} • {formatRelative(b.list.created_at)}
                            </div>
                          </td>
                          <td className="font-semibold">{b.total}</td>
                          <td>{b.unassigned}</td>
                          <td>{b.asad}</td>
                          <td>{b.saif}</td>
                          <td className="text-xs text-slate-600">
                            {b.called} / {b.total} touched
                          </td>
                          <td>
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                disabled={busyId === b.list.id || b.total === 0}
                                onClick={() => void handleAssignBatch(b.list.id, "asad")}
                                className="admin-secondary h-[30px] px-2.5 text-xs"
                              >
                                <UserCheck size={12} /> Asad
                              </button>
                              <button
                                disabled={busyId === b.list.id || b.total === 0}
                                onClick={() => void handleAssignBatch(b.list.id, "saif")}
                                className="admin-secondary h-[30px] px-2.5 text-xs"
                              >
                                <UserCheck size={12} /> Saif
                              </button>
                              <button
                                disabled={busyId === b.list.id || b.total === 0}
                                onClick={() => void handleSplit5050(b.list.id, false)}
                                className="admin-secondary h-[30px] px-2.5 text-xs"
                              >
                                <Split size={12} /> 50/50
                              </button>
                              <Link
                                href={`/admin/crm/leads?batch=${b.list.id}`}
                                className="admin-secondary h-[30px] px-2.5 text-xs"
                              >
                                View
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Batch Cards */}
                <div className="crm-mobile-leads">
                  {batchRows.map((b) => (
                    <div key={b.list.id} className="crm-card p-3.5 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-[#121b34] break-words">{b.list.name}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {b.total} leads • Asad: {b.asad} • Saif: {b.saif} • Free: {b.unassigned}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          disabled={busyId === b.list.id || b.total === 0}
                          onClick={() => void handleAssignBatch(b.list.id, "asad")}
                          className="admin-secondary h-8 text-xs justify-center"
                        >
                          All → Asad
                        </button>
                        <button
                          disabled={busyId === b.list.id || b.total === 0}
                          onClick={() => void handleAssignBatch(b.list.id, "saif")}
                          className="admin-secondary h-8 text-xs justify-center"
                        >
                          All → Saif
                        </button>
                        <button
                          disabled={busyId === b.list.id || b.total === 0}
                          onClick={() => void handleSplit5050(b.list.id, false)}
                          className="admin-secondary h-8 text-xs justify-center"
                        >
                          Split 50/50
                        </button>
                        <Link
                          href={`/admin/crm/leads?batch=${b.list.id}`}
                          className="admin-secondary h-8 text-xs justify-center"
                        >
                          View Batch
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "calls" && (
              <CallsMadeView
                callLogs={callLogs}
                leads={leads}
                onEditLead={(lead) => setEditingLead(lead)}
              />
            )}

            {tab === "bookmarks" && (
              <div className="space-y-3">
                {stats.bookmarked.length === 0 ? (
                  <div className="crm-card text-center py-10 text-xs text-slate-500">
                    No bookmarked leads yet. Asad or Saif can bookmark leads directly from their calling desks.
                  </div>
                ) : (
                  stats.bookmarked.map((lead) => (
                    <div
                      key={lead.id}
                      className="crm-card p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-[#121b34]">{lead.name}</span>
                          <span className="crm-status-tag">
                            {STATUS_MAP[lead.status]?.label || lead.status}
                          </span>
                          <span className="crm-status-tag">
                            <Bookmark size={11} className="text-[#f45c2a]" />
                            Bookmarked on{" "}
                            {lead.bookmarked_from === "asad"
                              ? "Asad's Page"
                              : lead.bookmarked_from === "saif"
                                ? "Saif's Page"
                                : "Main CRM"}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500">
                          {lead.phone} • Assigned: {lead.assigned_to ? lead.assigned_to.toUpperCase() : "Unassigned"}
                        </div>
                        {lead.notes && <p className="text-xs text-slate-600 m-0">{lead.notes}</p>}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => setEditingLead(lead)}
                          className="admin-secondary h-8 px-2.5 text-xs"
                        >
                          <Pencil size={12} /> Edit
                        </button>
                        <button
                          onClick={() => void handleUnbookmark(lead)}
                          className="admin-secondary h-8 px-2.5 text-xs"
                        >
                          Remove
                        </button>
                        <Link
                          href={`/admin/crm/${lead.assigned_to === "saif" ? "saif" : "asad"}?lead=${lead.id}`}
                          className="admin-primary h-8 px-3 text-xs"
                        >
                          Open Desk
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>

      <SettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveSettings}
      />

      <EditLeadModal
        lead={editingLead}
        onClose={() => setEditingLead(null)}
        onSave={handleEditLeadSave}
      />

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
