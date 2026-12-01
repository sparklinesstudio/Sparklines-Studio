"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  PhoneCall,
  CalendarClock,
  Users,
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
  AlertCircle,
  CheckCircle2,
  History,
  ArrowUpRight,
  ListFilter,
} from "lucide-react";
import { AdminHeader } from "@/components/blog/AdminHeader";
import { PostCallModal } from "./PostCallModal";
import {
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
} from "./crmShared";
import "./crm.css";

export function DialerWorkspace() {
  const searchParams = useSearchParams();
  const initialLeadParam = searchParams.get("lead");

  const [tab, setTab] = useState<"dialer" | "followups">("dialer");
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

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(initialLeadParam);
  const [dialerListFilter, setDialerListFilter] = useState("all");
  const [dialerQueueMode, setDialerQueueMode] = useState<"uncalled" | "active" | "all">("uncalled");
  const [queueSearch, setQueueSearch] = useState("");
  const [mobileQueueOpen, setMobileQueueOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Inline quick logger state (desktop convenience)
  const [outcome, setOutcome] = useState("no_answer");
  const [notes, setNotes] = useState("");
  const [followUpAt, setFollowUpAt] = useState("");
  const [savingCall, setSavingCall] = useState(false);

  // Reopen / Return-from-dialer Post-Call Prompt
  const [promptLead, setPromptLead] = useState<Lead | null>(null);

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

  // Check if user returned from mobile phone dialer or reopened CRM after clicking Call
  const checkPendingCallPrompt = useCallback(() => {
    if (!leads.length) return;
    const pending = getPendingCallLead();
    if (!pending) return;
    // Ignore stale > 24 hours
    if (Date.now() - pending.ts > 24 * 60 * 60 * 1000) {
      clearPendingCallLead();
      return;
    }
    const found = leads.find((l) => l.id === pending.leadId);
    if (found) {
      setPromptLead(found);
    }
  }, [leads]);

  useEffect(() => {
    checkPendingCallPrompt();
  }, [checkPendingCallPrompt]);

  useEffect(() => {
    const onReturn = () => {
      if (document.visibilityState === "visible") {
        checkPendingCallPrompt();
      }
    };
    window.addEventListener("focus", checkPendingCallPrompt);
    document.addEventListener("visibilitychange", onReturn);
    return () => {
      window.removeEventListener("focus", checkPendingCallPrompt);
      document.removeEventListener("visibilitychange", onReturn);
    };
  }, [checkPendingCallPrompt]);

  const queue = useMemo(() => {
    const q = queueSearch.trim().toLowerCase();
    return leads.filter((l) => {
      if (dialerListFilter !== "all" && l.list_id !== dialerListFilter) return false;
      if (dialerQueueMode === "uncalled" && l.status !== "new") return false;
      if (
        dialerQueueMode === "active" &&
        !["new", "called", "no_answer", "voicemail", "proposal", "later", "follow_up", "interested"].includes(l.status)
      ) {
        return false;
      }
      if (q && !`${l.name} ${l.phone} ${l.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [leads, dialerListFilter, dialerQueueMode, queueSearch]);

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

  // Immediately logs call as "called" and stores pending call for post-call prompt on return/reopen
  const handleStartCall = async (lead: Lead) => {
    setPendingCallLead(lead.id);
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
        notify(`Logged call to ${lead.name}`);
      }
    } catch {
      // keep tel: dialer uninterrupted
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
        outcome: payload.outcome,
        notes: payload.notes,
        follow_up_at: payload.follow_up_at,
        duration_seconds: 0,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Save failed");

    setLeads((prev) => prev.map((l) => (l.id === payload.lead.id ? data.lead : l)));
    if (data.log) setCallLogs((prev) => [data.log, ...prev]);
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

  return (
    <div className="crm-shell">
      <AdminHeader />

      <main className="admin-container">
        {/* Top Toolbar (No Headings) */}
        <div className="crm-toolbar">
          <div className="crm-tabs">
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
            <Link href="/admin/crm/leads" className="crm-tab-btn">
              <Users size={14} />
              <span>All Leads</span>
              <span className="crm-count-text">({leads.length})</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button onClick={() => void loadAll()} className="admin-secondary" disabled={loading}>
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {schemaMissing && (
          <div className="crm-card mb-4 text-xs space-y-1">
            <div className="font-bold text-[#121b34] flex items-center gap-2">
              <AlertCircle size={15} /> Database Tables Not Found
            </div>
            <p className="text-slate-600 m-0">
              Run <code>supabase/schema.sql</code> in Supabase SQL Editor, then refresh.
            </p>
          </div>
        )}

        {loading && leads.length === 0 ? (
          <div className="crm-dialer-grid">
            <div className="crm-card space-y-2.5 hidden md:block">
              <div className="admin-skeleton h-9 w-full" />
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="admin-skeleton h-12 w-full" />
              ))}
            </div>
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
              <div className="admin-skeleton h-20 w-full" />
            </div>
            <div className="crm-card space-y-3 crm-dialer-right">
              <div className="admin-skeleton h-4 w-28" />
              <div className="admin-skeleton h-20 w-full" />
            </div>
          </div>
        ) : (
          <>
            {tab === "dialer" && (
              <div className="space-y-3">
                {/* Mobile Queue Toggle Button */}
                <div className="md:hidden flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileQueueOpen(!mobileQueueOpen)}
                    className="admin-secondary flex-1 justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <ListFilter size={14} />
                      Queue: {dialerQueueMode === "uncalled" ? "New" : dialerQueueMode === "active" ? "Active" : "All"} (
                      {queue.length})
                    </span>
                    <span className="text-xs text-slate-500">{mobileQueueOpen ? "Hide" : "Change"}</span>
                  </button>
                  {currentLead && (
                    <button
                      type="button"
                      onClick={() => setPromptLead(currentLead)}
                      className="admin-primary"
                    >
                      Log Call
                    </button>
                  )}
                </div>

                <div className="crm-dialer-grid">
                  {/* Left Pane: Queue List (hidden by default on mobile unless toggled) */}
                  <div className={`crm-card p-0 overflow-hidden ${mobileQueueOpen ? "block" : "hidden md:block"}`}>
                    <div className="p-3 space-y-2 bg-slate-50 border-b border-slate-200">
                      <select
                        value={dialerListFilter}
                        onChange={(e) => {
                          setDialerListFilter(e.target.value);
                          setSelectedLeadId(null);
                        }}
                        className="w-full"
                      >
                        <option value="all">All Lists ({leads.length})</option>
                        {lists.map((l) => (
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
                              setDialerQueueMode(m);
                              setSelectedLeadId(null);
                            }}
                            className={`h-8 rounded text-xs font-semibold border ${
                              dialerQueueMode === m
                                ? "bg-[#2055e8] text-white border-[#2055e8]"
                                : "bg-white text-slate-600 border-slate-300"
                            }`}
                          >
                            {m === "uncalled" ? "New" : m === "active" ? "Active" : "All"}
                          </button>
                        ))}
                      </div>

                      <div className="relative">
                        <Search size={13} className="text-slate-400 absolute left-2.5 top-2.5" />
                        <input
                          value={queueSearch}
                          onChange={(e) => setQueueSearch(e.target.value)}
                          placeholder="Search queue..."
                          className="w-full pl-8 text-xs"
                        />
                      </div>
                    </div>

                    <div className="crm-queue-list">
                      {queue.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500">Queue empty</div>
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

                  {/* Center Pane: Active Lead */}
                  <div>
                    {!currentLead ? (
                      <div className="crm-card text-center py-12 space-y-2">
                        <CheckCircle2 size={32} className="mx-auto text-[#2055e8]" />
                        <div className="font-bold text-[#121b34] text-sm">Queue Complete</div>
                        <p className="text-xs text-slate-500 m-0">
                          Switch queue filter to Active/All or upload more leads in{" "}
                          <Link href="/admin/crm/leads" className="text-[#2055e8] underline">
                            All Leads
                          </Link>
                          .
                        </p>
                      </div>
                    ) : (
                      <div className="crm-card space-y-4">
                        <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200">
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
                              {queue.length > 0 && currentIdx >= 0 && (
                                <span className="text-xs text-slate-500">
                                  {currentIdx + 1} / {queue.length}
                                </span>
                              )}
                            </div>

                            <h2 className="text-lg font-bold text-[#121b34] break-words m-0">{currentLead.name}</h2>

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
                                className="inline-flex items-start gap-1 text-xs text-slate-500 hover:text-[#2055e8] break-words"
                              >
                                <MapPin size={12} className="shrink-0 mt-0.5" />
                                <span>{currentLead.address}</span>
                              </a>
                            )}
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() =>
                                queue.length > 1 &&
                                setSelectedLeadId(queue[(currentIdx - 1 + queue.length) % queue.length].id)
                              }
                              className="admin-secondary px-2"
                              title="Previous"
                            >
                              <ChevronLeft size={16} />
                            </button>
                            <button
                              onClick={() =>
                                queue.length > 1 && setSelectedLeadId(queue[(currentIdx + 1) % queue.length].id)
                              }
                              className="admin-secondary px-2"
                              title="Next"
                            >
                              <ChevronRight size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Primary Call Action */}
                        <div className="space-y-2">
                          <a
                            href={`tel:${currentLead.phone_normalized || currentLead.phone}`}
                            onClick={() => void handleStartCall(currentLead)}
                            className="crm-call-btn justify-between"
                          >
                            <span className="flex items-center gap-2">
                              <Phone size={16} />
                              <span>Call {currentLead.phone}</span>
                            </span>
                            <span className="text-[11px] font-medium opacity-90">Logs as Called</span>
                          </a>

                          <div className="grid grid-cols-3 gap-2">
                            <a
                              href={`https://wa.me/${(currentLead.phone_normalized || "").replace(/\D/g, "")}`}
                              target="_blank"
                              rel="noreferrer"
                              className="admin-secondary justify-center"
                            >
                              <MessageSquare size={14} /> WhatsApp
                            </a>
                            <button
                              type="button"
                              onClick={async () => {
                                await navigator.clipboard.writeText(currentLead.phone);
                                setCopied(true);
                                notify("Phone copied");
                                setTimeout(() => setCopied(false), 1500);
                              }}
                              className="admin-secondary justify-center"
                            >
                              {copied ? <Check size={14} /> : <Copy size={14} />}
                              {copied ? "Copied" : "Copy"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setPromptLead(currentLead)}
                              className="admin-secondary justify-center"
                            >
                              Log Outcome
                            </button>
                          </div>
                        </div>

                        {/* Inline Quick Outcome & Follow-Up */}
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

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                              Follow-Up / Proposal Date
                            </span>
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

                  {/* Right Pane: Script & Activity */}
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
          </>
        )}
      </main>

      {/* Auto-Prompted Post-Call Modal when returning from phone dialer */}
      <PostCallModal
        lead={promptLead}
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
