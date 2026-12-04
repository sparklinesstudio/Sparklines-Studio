"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  PhoneCall,
  CalendarClock,
  Bookmark,
  RefreshCw,
  Globe,
  Star,
  MapPin,
  Copy,
  Check,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Search,
  CheckCircle2,
  History,
  ArrowUpRight,
  ListFilter,
  Pencil,
  CalendarPlus,
} from "lucide-react";
import { AdminHeader } from "@/components/blog/AdminHeader";
import { PostCallModal } from "./PostCallModal";
import { EditLeadModal } from "./EditLeadModal";
import { CallsMadeView } from "./CallsMadeView";
import {
  CallerId,
  Lead,
  LeadList,
  CallLog,
  CrmSettings,
  LEAD_STATUSES,
  STATUS_MAP,
  formatRelative,
  toLocalInput,
  getQuickFollowUp,
  setPendingCallLead,
  getPendingCallLead,
  clearPendingCallLead,
  buildWhatsAppUrl,
  downloadCalendarIcs,
} from "./crmShared";
import "./crm.css";

interface CallerWorkspaceProps {
  caller: CallerId;
}

export function CallerWorkspace({ caller }: CallerWorkspaceProps) {
  const callerLabel = caller === "asad" ? "Asad" : "Saif";
  const searchParams = useSearchParams();
  const initialLeadParam = searchParams.get("lead");

  const [tab, setTab] = useState<"dialer" | "followups" | "calls" | "bookmarks">("dialer");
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

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(initialLeadParam);
  const [batchFilter, setBatchFilter] = useState("all");
  const [queueMode, setQueueMode] = useState<"uncalled" | "active" | "all">("uncalled");
  const [queueSearch, setQueueSearch] = useState("");
  const [mobileQueueOpen, setMobileQueueOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [outcome, setOutcome] = useState("no_answer");
  const [notes, setNotes] = useState("");
  const [followUpAt, setFollowUpAt] = useState("");
  const [savingCall, setSavingCall] = useState(false);

  const [promptLead, setPromptLead] = useState<Lead | null>(null);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const notify = useCallback((msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/crm?caller=${caller}`, { cache: "no-store" });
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
  }, [caller, notify]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  // Automatic Post-Call Disposition modal on return/reopen
  const checkPendingCallPrompt = useCallback(() => {
    if (!leads.length) return;
    const pending = getPendingCallLead();
    if (!pending) return;
    if (pending.caller && pending.caller !== caller) return;
    if (Date.now() - pending.ts > 24 * 60 * 60 * 1000) {
      clearPendingCallLead();
      return;
    }
    const found = leads.find((l) => l.id === pending.leadId);
    if (found) setPromptLead(found);
  }, [leads, caller]);

  useEffect(() => {
    checkPendingCallPrompt();
  }, [checkPendingCallPrompt]);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible") checkPendingCallPrompt();
    };
    window.addEventListener("focus", checkPendingCallPrompt);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("focus", checkPendingCallPrompt);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [checkPendingCallPrompt]);

  // Show batches relevant to this caller (batches that have assigned leads for this caller)
  const callerBatches = useMemo(() => {
    const listIds = new Set(leads.map((l) => l.list_id).filter(Boolean));
    return lists.filter((li) => listIds.has(li.id) || li.assigned_to === caller);
  }, [lists, leads, caller]);

  const queue = useMemo(() => {
    const q = queueSearch.trim().toLowerCase();
    return leads.filter((l) => {
      if (batchFilter !== "all" && l.list_id !== batchFilter) return false;
      if (queueMode === "uncalled" && l.status !== "new") return false;
      if (
        queueMode === "active" &&
        !["new", "called", "no_answer", "voicemail", "proposal", "later", "follow_up", "interested"].includes(l.status)
      ) {
        return false;
      }
      if (q && !`${l.name} ${l.phone} ${l.category} ${l.contact_name || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [leads, batchFilter, queueMode, queueSearch]);

  const currentIdx = useMemo(() => {
    if (!queue.length) return -1;
    if (selectedLeadId) {
      const idx = queue.findIndex((l) => l.id === selectedLeadId);
      if (idx !== -1) return idx;
    }
    return 0;
  }, [queue, selectedLeadId]);

  const currentLead = useMemo(() => {
    if (currentIdx >= 0) return queue[currentIdx];
    if (selectedLeadId) return leads.find((l) => l.id === selectedLeadId) || null;
    return null;
  }, [queue, currentIdx, selectedLeadId, leads]);

  useEffect(() => {
    if (!currentLead) return;
    setOutcome(currentLead.status === "new" || currentLead.status === "called" ? "no_answer" : currentLead.status);
    setNotes(currentLead.notes || "");
    setFollowUpAt(toLocalInput(currentLead.follow_up_at));
  }, [currentLead?.id]);

  const currentLeadHistory = useMemo(
    () => (currentLead ? callLogs.filter((c) => c.lead_id === currentLead.id) : []),
    [callLogs, currentLead?.id]
  );

  const handleStartCall = async (lead: Lead) => {
    setPendingCallLead(lead.id, caller);
    try {
      const res = await fetch(`/api/admin/crm/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "quick_call", caller }),
      });
      const data = await res.json();
      if (res.ok && data.lead) {
        setLeads((prev) => prev.map((l) => (l.id === lead.id ? data.lead : l)));
        if (data.log) setCallLogs((prev) => [data.log, ...prev]);
        notify(`Logged call to ${lead.name}`);
      }
    } catch {
      // keep tel: uninterrupted
    }
  };

  const saveOutcome = async (payload: {
    lead: Lead;
    outcome: string;
    notes: string;
    follow_up_at: string | null;
  }) => {
    const nextLead = queue[currentIdx + 1] || queue[0] || null;
    const res = await fetch(`/api/admin/crm/leads/${payload.lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "log_call",
        caller,
        outcome: payload.outcome,
        notes: payload.notes,
        follow_up_at: payload.follow_up_at,
        duration_seconds: 0,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Save failed");

    setLeads((prev) => prev.map((l) => (l.id === payload.lead.id ? data.lead : l)));
    if (data.log) {
      setCallLogs((prev) =>
        data.updatedExistingLog
          ? prev.map((c) => (c.id === data.log.id ? data.log : c))
          : [data.log, ...prev]
      );
    }
    clearPendingCallLead();
    setPromptLead(null);
    if (nextLead && nextLead.id !== payload.lead.id) {
      setSelectedLeadId(nextLead.id);
    }
    notify("Outcome saved");
  };

  const handleInlineSaveAndNext = async () => {
    if (!currentLead) return;
    setSavingCall(true);
    try {
      await saveOutcome({
        lead: currentLead,
        outcome,
        notes,
        follow_up_at: followUpAt ? new Date(followUpAt).toISOString() : null,
      });
    } catch (err: any) {
      notify(err.message || "Failed to save", "err");
    } finally {
      setSavingCall(false);
    }
  };

  const handleToggleBookmark = async (lead: Lead) => {
    const nextState = !lead.is_bookmarked;
    const res = await fetch(`/api/admin/crm/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "toggle_bookmark",
        is_bookmarked: nextState,
        bookmarked_from: nextState ? caller : null,
      }),
    });
    const data = await res.json();
    if (res.ok && data.lead) {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? data.lead : l)));
      notify(nextState ? `Bookmarked on ${callerLabel}'s page` : "Bookmark removed");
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
  const bookmarkedLeads = useMemo(() => leads.filter((l) => l.is_bookmarked), [leads]);
  const callerCallsCount = useMemo(() => {
    const myLeadIds = new Set(leads.map((l) => l.id));
    return callLogs.filter((c) => c.caller === caller || myLeadIds.has(c.lead_id)).length;
  }, [callLogs, leads, caller]);

  return (
    <div className="crm-shell">
      <AdminHeader />

      <main className="admin-container">
        <div className="crm-toolbar">
          <div className="crm-tabs">
            <span className="crm-status-tag mr-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: caller === "asad" ? "#2055e8" : "#f45c2a" }}
              />
              {callerLabel}&apos;s Desk
            </span>

            <button
              onClick={() => setTab("dialer")}
              className={`crm-tab-btn ${tab === "dialer" ? "is-active" : ""}`}
            >
              <PhoneCall size={14} />
              <span>Dialer</span>
              <span className="crm-count-text">({queue.length})</span>
            </button>
            <button
              onClick={() => setTab("followups")}
              className={`crm-tab-btn ${tab === "followups" ? "is-active" : ""}`}
            >
              <CalendarClock size={14} />
              <span>Follow-Ups</span>
              {dueCount > 0 && <span className="crm-count-text">({dueCount})</span>}
            </button>
            <button
              onClick={() => setTab("calls")}
              className={`crm-tab-btn ${tab === "calls" ? "is-active" : ""}`}
            >
              <History size={14} />
              <span>Calls Made</span>
              <span className="crm-count-text">({callerCallsCount})</span>
            </button>
            <button
              onClick={() => setTab("bookmarks")}
              className={`crm-tab-btn ${tab === "bookmarks" ? "is-active" : ""}`}
            >
              <Bookmark size={14} />
              <span>Saved</span>
              <span className="crm-count-text">({bookmarkedLeads.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button onClick={() => void loadAll()} className="crm-icon-btn sm:w-auto sm:px-3 sm:gap-1.5" disabled={loading} title="Refresh">
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              <span className="hidden sm:inline text-xs font-semibold">Refresh</span>
            </button>
          </div>
        </div>

        {loading && leads.length === 0 ? (
          <div className="crm-card space-y-3">
            <div className="admin-skeleton h-5 w-36" />
            <div className="admin-skeleton h-7 w-64" />
            <div className="admin-skeleton h-12 w-full" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="admin-skeleton h-9" />
              <div className="admin-skeleton h-9" />
              <div className="admin-skeleton h-9" />
              <div className="admin-skeleton h-9" />
            </div>
          </div>
        ) : (
          <>
            {tab === "dialer" && (
              <div className="space-y-3">
                {/* Mobile Queue Filter Toggle (keeps mobile uncluttered) */}
                <div className="md:hidden flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileQueueOpen(!mobileQueueOpen)}
                    className="admin-secondary flex-1 justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <ListFilter size={14} />
                      {queueMode === "uncalled" ? "New" : queueMode === "active" ? "Active" : "All"} ({queue.length})
                    </span>
                    <span className="text-xs text-slate-500">{mobileQueueOpen ? "Hide" : "Filter"}</span>
                  </button>
                  {currentLead && (
                    <button type="button" onClick={() => setPromptLead(currentLead)} className="admin-primary">
                      Log Call
                    </button>
                  )}
                </div>

                <div className="crm-dialer-grid">
                  {/* Queue Pane */}
                  <div className={`crm-card crm-card-flush overflow-hidden ${mobileQueueOpen ? "block" : "hidden md:block"}`}>
                    <div className="p-3 space-y-2 bg-slate-50 border-b border-slate-200">
                      <select
                        value={batchFilter}
                        onChange={(e) => {
                          setBatchFilter(e.target.value);
                          setSelectedLeadId(null);
                        }}
                        className="w-full"
                      >
                        <option value="all">All My Batches ({leads.length})</option>
                        {callerBatches.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.name}
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-3 gap-1">
                        {(["uncalled", "active", "all"] as const).map((m) => (
                          <button
                            key={m}
                            onClick={() => {
                              setQueueMode(m);
                              setSelectedLeadId(null);
                            }}
                            className={`h-8 rounded text-xs font-semibold border ${
                              queueMode === m
                                ? "bg-[#2055e8] text-white border-[#2055e8]"
                                : "bg-white text-slate-600 border-slate-300"
                            }`}
                          >
                            {m === "uncalled" ? "New" : m === "active" ? "Active" : "All"}
                          </button>
                        ))}
                      </div>

                      <div className="relative">
                        <Search size={13} className="text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
                        <input
                          value={queueSearch}
                          onChange={(e) => setQueueSearch(e.target.value)}
                          placeholder="Search my leads..."
                          className="w-full crm-search-input text-xs"
                        />
                      </div>
                    </div>

                    <div className="crm-queue-list">
                      {queue.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500">No leads in queue</div>
                      ) : (
                        queue.slice(0, 150).map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              setSelectedLeadId(item.id);
                              setMobileQueueOpen(false);
                            }}
                            className={`crm-queue-item ${currentLead?.id === item.id ? "is-selected" : ""}`}
                          >
                            <div className="flex items-center justify-between gap-2 w-full">
                              <span className="font-semibold text-xs text-[#121b34] truncate">{item.name}</span>
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ background: STATUS_MAP[item.status]?.dot || "#64748b" }}
                              />
                            </div>
                            <div className="text-[11px] text-slate-500 flex items-center justify-between w-full">
                              <span>{item.phone}</span>
                              <span>{item.review_count || 0} rev</span>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Active Lead Card */}
                  <div className="min-w-0">
                    {!currentLead ? (
                      <div className="crm-card text-center py-12 space-y-2">
                        <CheckCircle2 size={32} className="mx-auto text-[#2055e8]" />
                        <div className="font-bold text-[#121b34] text-sm">
                          {leads.length === 0
                            ? `No leads assigned to ${callerLabel} yet`
                            : "Queue Complete"}
                        </div>
                        <p className="text-xs text-slate-500 m-0">
                          {leads.length === 0
                            ? "Ask admin to assign a batch or split unassigned leads from the Main CRM."
                            : "Switch queue filter to Active or All."}
                        </p>
                      </div>
                    ) : (
                      <div className="crm-card space-y-4">
                        <div className="space-y-2 pb-3 border-b border-slate-200">
                          {/* Top Utility Row: Status Tags + Compact 32px Icon Buttons */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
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
                              {queue.length > 0 && currentIdx >= 0 && (
                                <span className="text-xs text-slate-500">
                                  {currentIdx + 1} / {queue.length}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => void handleToggleBookmark(currentLead)}
                                className={`crm-icon-btn ${currentLead.is_bookmarked ? "is-bookmarked" : ""}`}
                                title={currentLead.is_bookmarked ? "Remove Bookmark" : "Bookmark Lead"}
                              >
                                <Bookmark
                                  size={14}
                                  className={currentLead.is_bookmarked ? "fill-[#f45c2a]" : ""}
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingLead(currentLead)}
                                className="crm-icon-btn"
                                title="Edit Lead"
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  queue.length > 1 &&
                                  setSelectedLeadId(queue[(currentIdx - 1 + queue.length) % queue.length].id)
                                }
                                className="crm-icon-btn"
                                title="Previous"
                              >
                                <ChevronLeft size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  queue.length > 1 && setSelectedLeadId(queue[(currentIdx + 1) % queue.length].id)
                                }
                                className="crm-icon-btn"
                                title="Next"
                              >
                                <ChevronRight size={15} />
                              </button>
                            </div>
                          </div>

                          {/* Full-Width Business Title & Details */}
                          <div className="space-y-1 min-w-0">
                            <h2 className="text-lg font-bold text-[#121b34] break-words m-0">{currentLead.name}</h2>
                            {currentLead.contact_name && (
                              <div className="text-xs font-semibold text-[#2055e8] break-words">
                                Contact: {currentLead.contact_name}
                                {currentLead.email ? ` • ${currentLead.email}` : ""}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                              {currentLead.category && <span>{currentLead.category}</span>}
                              {currentLead.rating != null && (
                                <span className="inline-flex items-center gap-1 font-semibold text-[#121b34]">
                                  <Star size={12} className="text-[#f45c2a] fill-[#f45c2a]" />
                                  {currentLead.rating} ({currentLead.review_count || 0})
                                </span>
                              )}
                            </div>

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
                                className="flex items-start gap-1 text-xs text-slate-500 hover:text-[#2055e8] break-words min-w-0"
                              >
                                <MapPin size={12} className="shrink-0 mt-0.5" />
                                <span className="min-w-0 break-words">{currentLead.address}</span>
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Primary Call Action */}
                        <div className="space-y-2">
                          <a
                            href={`tel:${currentLead.phone_normalized || currentLead.phone}`}
                            onClick={() => void handleStartCall(currentLead)}
                            className="crm-call-btn"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <Phone size={16} className="shrink-0" />
                              <span className="truncate">Call {currentLead.phone}</span>
                            </span>
                            <span className="text-[11px] font-medium opacity-90 shrink-0">Logs Called</span>
                          </a>

                          <div className="crm-action-row">
                            <a
                              href={buildWhatsAppUrl(currentLead, settings.whatsapp_intro_template)}
                              target="_blank"
                              rel="noreferrer"
                              className="crm-action-btn"
                            >
                              <MessageSquare size={13} className="shrink-0" />
                              <span>WhatsApp</span>
                            </a>
                            <button
                              type="button"
                              onClick={async () => {
                                await navigator.clipboard.writeText(currentLead.phone);
                                setCopied(true);
                                notify("Phone copied");
                                setTimeout(() => setCopied(false), 1500);
                              }}
                              className="crm-action-btn"
                            >
                              {copied ? <Check size={13} /> : <Copy size={13} />}
                              <span>{copied ? "Copied" : "Copy"}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setPromptLead(currentLead)}
                              className="crm-action-btn"
                            >
                              <span>Outcome</span>
                            </button>
                          </div>
                        </div>

                        {/* Inline Quick Outcome */}
                        <div className="space-y-2 pt-1">
                          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                            Call Outcome
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {LEAD_STATUSES.filter((s) => !["new", "called"].includes(s.id)).map((st) => (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => {
                                  setOutcome(st.id);
                                  if (st.id === "proposal" && !followUpAt) setFollowUpAt(getQuickFollowUp("tomorrow"));
                                  if (st.id === "later" && !followUpAt) setFollowUpAt(getQuickFollowUp("1m"));
                                }}
                                className={`h-9 px-2.5 rounded border text-xs font-semibold text-left flex items-center gap-2 ${
                                  outcome === st.id
                                    ? "border-[#2055e8] bg-[#2055e8] text-white"
                                    : "border-slate-300 bg-white text-[#121b34] hover:bg-slate-50"
                                }`}
                              >
                                <span
                                  className="w-2 h-2 rounded-full shrink-0"
                                  style={{ background: outcome === st.id ? "#ffffff" : st.dot }}
                                />
                                <span className="truncate">{st.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Follow-up & Calendar */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                              Follow-Up / Proposal Date
                            </span>
                            <div className="flex items-center gap-2">
                              {followUpAt && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    downloadCalendarIcs(
                                      { ...currentLead, notes },
                                      new Date(followUpAt).toISOString(),
                                      outcome === "proposal" ? "Send Proposal" : "Follow-Up Call"
                                    )
                                  }
                                  className="text-xs text-[#2055e8] font-semibold bg-transparent border-0 inline-flex items-center gap-1"
                                >
                                  <CalendarPlus size={12} /> Calendar
                                </button>
                              )}
                              {followUpAt && (
                                <button
                                  type="button"
                                  onClick={() => setFollowUpAt("")}
                                  className="text-xs text-slate-500 bg-transparent border-0"
                                >
                                  Clear
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              { id: "today" as const, label: "Today 6pm" },
                              { id: "tomorrow" as const, label: "Tomorrow" },
                              { id: "3d" as const, label: "+3 Days" },
                              { id: "1w" as const, label: "Next Week" },
                              { id: "1m" as const, label: "+1 Month" },
                            ].map((chip) => (
                              <button
                                key={chip.id}
                                type="button"
                                onClick={() => setFollowUpAt(getQuickFollowUp(chip.id))}
                                className="px-2.5 h-8 rounded border border-slate-300 bg-white text-xs font-medium text-slate-700"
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

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                            Notes
                          </label>
                          <textarea
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Call notes..."
                            className="w-full"
                          />
                        </div>

                        <button
                          type="button"
                          disabled={savingCall}
                          onClick={() => void handleInlineSaveAndNext()}
                          className="admin-primary w-full justify-center"
                        >
                          {savingCall ? "Saving..." : "Save & Next Lead"}
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right Pane: Script & History */}
                  <div className="space-y-4 crm-dialer-right">
                    <div className="crm-card space-y-2">
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Call Script</div>
                      <p className="text-xs text-slate-700 leading-relaxed m-0">
                        {(currentLead && lists.find((l) => l.id === currentLead.list_id)?.script) ||
                          settings.default_script}
                      </p>
                    </div>

                    <div className="crm-card space-y-3">
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <History size={13} /> Activity ({currentLeadHistory.length})
                      </div>
                      {currentLeadHistory.length === 0 ? (
                        <p className="text-xs text-slate-500 m-0">No calls logged yet.</p>
                      ) : (
                        <div className="space-y-2.5">
                          {currentLeadHistory.slice(0, 6).map((log) => (
                            <div
                              key={log.id}
                              className="flex items-start justify-between gap-2 text-xs border-l-2 border-slate-300 pl-2.5"
                            >
                              <div className="min-w-0">
                                <span className="font-semibold text-[#121b34]">
                                  {STATUS_MAP[log.outcome]?.label || log.outcome}
                                </span>
                                {log.notes && <p className="text-slate-600 mt-0.5 mb-0 break-words">{log.notes}</p>}
                              </div>
                              <span className="text-slate-400 shrink-0">{formatRelative(log.called_at)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "followups" && (
              <div className="crm-board-grid">
                {[
                  { title: "Overdue", items: followUpGroups.overdue },
                  { title: "Due Today", items: followUpGroups.today },
                  { title: "Upcoming", items: followUpGroups.upcoming },
                ].map((col) => (
                  <div key={col.title} className="crm-board-col">
                    <div className="crm-board-col-head">
                      <span>{col.title}</span>
                      <span>{col.items.length}</span>
                    </div>
                    <div>
                      {col.items.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-400">None</div>
                      ) : (
                        col.items.map((lead) => (
                          <div key={lead.id} className="p-3.5 border-b border-slate-100 last:border-b-0 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="font-semibold text-sm text-[#121b34] truncate">{lead.name}</div>
                                <div className="text-xs text-slate-500">{lead.phone}</div>
                              </div>
                              <span className="crm-status-tag">{STATUS_MAP[lead.status]?.label || lead.status}</span>
                            </div>
                            <div className="text-xs text-slate-600">
                              {new Date(lead.follow_up_at!).toLocaleString()} ({formatRelative(lead.follow_up_at)})
                            </div>
                            {lead.notes && <p className="text-xs text-slate-500 m-0">{lead.notes}</p>}
                            <div className="flex items-center gap-2 pt-1">
                              <a
                                href={`tel:${lead.phone_normalized || lead.phone}`}
                                onClick={() => void handleStartCall(lead)}
                                className="crm-call-btn-sm"
                              >
                                <Phone size={12} /> Call
                              </a>
                              <button
                                onClick={() => {
                                  setSelectedLeadId(lead.id);
                                  setTab("dialer");
                                }}
                                className="admin-secondary h-[34px] px-2.5 text-xs"
                              >
                                Open <ArrowUpRight size={12} />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "calls" && (
              <CallsMadeView
                callerScope={caller}
                callLogs={callLogs}
                leads={leads}
                onStartCall={(lead) => void handleStartCall(lead)}
                onOpenInDialer={(id) => {
                  setSelectedLeadId(id);
                  setTab("dialer");
                }}
                onLogOutcome={(lead) => setPromptLead(lead)}
              />
            )}

            {tab === "bookmarks" && (
              <div className="space-y-3">
                {bookmarkedLeads.length === 0 ? (
                  <div className="crm-card text-center py-10 text-xs text-slate-500">
                    No saved leads yet. Tap the Bookmark icon on any lead to save it here.
                  </div>
                ) : (
                  bookmarkedLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="crm-card p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-sm text-[#121b34]">{lead.name}</span>
                          <span className="crm-status-tag">{STATUS_MAP[lead.status]?.label || lead.status}</span>
                          {lead.bookmarked_from && (
                            <span className="crm-status-tag">
                              From {lead.bookmarked_from === "asad" ? "Asad" : lead.bookmarked_from === "saif" ? "Saif" : "Main"}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500">{lead.phone}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${lead.phone_normalized || lead.phone}`}
                          onClick={() => void handleStartCall(lead)}
                          className="crm-call-btn-sm"
                        >
                          <Phone size={12} /> Call
                        </a>
                        <button
                          onClick={() => {
                            setSelectedLeadId(lead.id);
                            setTab("dialer");
                          }}
                          className="admin-secondary h-[34px] px-2.5 text-xs"
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>

      <PostCallModal
        lead={promptLead}
        settings={settings}
        onClose={() => {
          clearPendingCallLead();
          setPromptLead(null);
        }}
        onSave={async (payload) => {
          try {
            await saveOutcome(payload);
          } catch (err: any) {
            notify(err.message || "Failed to save outcome", "err");
          }
        }}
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
