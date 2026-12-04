"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Phone, Search, ArrowUpRight, Pencil, History } from "lucide-react";
import {
  CallLog,
  CallerId,
  Lead,
  LEAD_STATUSES,
  STATUS_MAP,
  formatRelative,
} from "./crmShared";

interface CallsMadeViewProps {
  callLogs: CallLog[];
  leads: Lead[];
  /** When set, scopes to that caller's calls and enables Call Again / Dialer controls */
  callerScope?: CallerId;
  onStartCall?: (lead: Lead) => void;
  onOpenInDialer?: (leadId: string) => void;
  onLogOutcome?: (lead: Lead) => void;
  onEditLead?: (lead: Lead) => void;
}

export function CallsMadeView({
  callLogs,
  leads,
  callerScope,
  onStartCall,
  onOpenInDialer,
  onLogOutcome,
  onEditLead,
}: CallsMadeViewProps) {
  const [dateRange, setDateRange] = useState<"today" | "7d" | "all">("all");
  const [callerFilter, setCallerFilter] = useState<"all" | "asad" | "saif">("all");
  const [outcomeFilter, setOutcomeFilter] = useState("all");
  const [search, setSearch] = useState("");

  const leadMap = useMemo(() => new Map(leads.map((l) => [l.id, l])), [leads]);

  // Also include any leads that were marked called/outcome even if they predate call_logs or log wasn't fetched
  const entries = useMemo(() => {
    const startToday = new Date();
    startToday.setHours(0, 0, 0, 0);
    const sevenDaysAgo = new Date(startToday);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const q = search.trim().toLowerCase();

    // Base logs scoped to caller if on Asad/Saif desk
    const scopedLogs = callLogs.filter((log) => {
      const lead = leadMap.get(log.lead_id);
      if (callerScope) {
        return log.caller === callerScope || (lead && lead.assigned_to === callerScope);
      }
      return Boolean(lead) || Boolean(log.caller);
    });

    // If a lead has status != 'new' or last_called_at set, but has 0 callLogs in the fetched list, synthesize a fallback row
    const loggedLeadIds = new Set(scopedLogs.map((c) => c.lead_id));
    const fallbackRows: CallLog[] = leads
      .filter((l) => (l.call_attempts > 0 || l.last_called_at || l.status !== "new") && !loggedLeadIds.has(l.id))
      .map((l) => ({
        id: `lead-${l.id}`,
        lead_id: l.id,
        caller: (l.assigned_to as CallerId | null) || null,
        outcome: l.status,
        duration_seconds: 0,
        notes: l.notes || "",
        called_at: l.last_called_at || l.created_at,
      }));

    const combined = [...scopedLogs, ...fallbackRows].sort(
      (a, b) => new Date(b.called_at).getTime() - new Date(a.called_at).getTime()
    );

    return combined.filter((log) => {
      const dt = new Date(log.called_at);
      if (dateRange === "today" && dt < startToday) return false;
      if (dateRange === "7d" && dt < sevenDaysAgo) return false;
      if (!callerScope && callerFilter !== "all") {
        const effCaller = log.caller || leadMap.get(log.lead_id)?.assigned_to;
        if (effCaller !== callerFilter) return false;
      }
      if (outcomeFilter !== "all" && log.outcome !== outcomeFilter) return false;
      if (q) {
        const lead = leadMap.get(log.lead_id);
        const hay = `${lead?.name || ""} ${lead?.phone || ""} ${lead?.contact_name || ""} ${log.notes || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [callLogs, leads, leadMap, callerScope, dateRange, callerFilter, outcomeFilter, search]);

  return (
    <div className="space-y-3">
      {/* Filter Bar */}
      <div className="crm-card p-3 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search business, phone, notes..."
            className="w-full crm-search-input"
          />
        </div>

        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value as "today" | "7d" | "all")}
          className="min-w-[115px]"
        >
          <option value="today">Today</option>
          <option value="7d">Last 7 Days</option>
          <option value="all">All Time</option>
        </select>

        {!callerScope && (
          <select
            value={callerFilter}
            onChange={(e) => setCallerFilter(e.target.value as "all" | "asad" | "saif")}
            className="min-w-[115px]"
          >
            <option value="all">All Callers</option>
            <option value="asad">Asad</option>
            <option value="saif">Saif</option>
          </select>
        )}

        <select
          value={outcomeFilter}
          onChange={(e) => setOutcomeFilter(e.target.value)}
          className="min-w-[130px]"
        >
          <option value="all">All Outcomes</option>
          {LEAD_STATUSES.filter((s) => s.id !== "new").map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {entries.length === 0 ? (
        <div className="crm-card text-center py-10 space-y-1.5">
          <History size={28} className="mx-auto text-slate-400" />
          <div className="font-bold text-sm text-[#121b34]">No calls made matching this filter</div>
          <p className="text-xs text-slate-500 m-0">
            Every call tapped from Asad&apos;s or Saif&apos;s desk appears here with its outcome and notes.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="crm-table-wrap">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Business</th>
                  <th>Phone</th>
                  {!callerScope && <th>Caller</th>}
                  <th>Outcome</th>
                  <th>Notes</th>
                  <th>Called</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {entries.slice(0, 250).map((log) => {
                  const lead = leadMap.get(log.lead_id);
                  const effCaller = log.caller || lead?.assigned_to || null;
                  const st = STATUS_MAP[log.outcome];
                  return (
                    <tr key={log.id}>
                      <td>
                        <div className="font-semibold text-[#121b34]">{lead?.name || "Unknown Lead"}</div>
                        {lead?.contact_name && (
                          <div className="text-xs text-slate-500">{lead.contact_name}</div>
                        )}
                      </td>
                      <td className="font-medium whitespace-nowrap">{lead?.phone || "—"}</td>
                      {!callerScope && (
                        <td>
                          <span className="crm-status-tag">
                            {effCaller ? effCaller.toUpperCase() : "Admin"}
                          </span>
                        </td>
                      )}
                      <td>
                        <span className="crm-status-tag">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: st?.dot || "#64748b" }}
                          />
                          {st?.label || log.outcome}
                        </span>
                      </td>
                      <td className="text-xs text-slate-600 max-w-[280px]">
                        <div className="truncate">{log.notes || "—"}</div>
                      </td>
                      <td className="text-xs text-slate-500 whitespace-nowrap">
                        {new Date(log.called_at).toLocaleString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        ({formatRelative(log.called_at)})
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1.5">
                          {callerScope && lead && onStartCall && (
                            <a
                              href={`tel:${lead.phone_normalized || lead.phone}`}
                              onClick={() => onStartCall(lead)}
                              className="crm-call-btn-sm"
                            >
                              <Phone size={12} /> Call
                            </a>
                          )}
                          {callerScope && lead && onLogOutcome && (
                            <button
                              type="button"
                              onClick={() => onLogOutcome(lead)}
                              className="admin-secondary h-[30px] px-2.5 text-xs"
                            >
                              Outcome
                            </button>
                          )}
                          {callerScope && lead && onOpenInDialer && (
                            <button
                              type="button"
                              onClick={() => onOpenInDialer(lead.id)}
                              className="admin-secondary h-[30px] px-2.5 text-xs"
                            >
                              Open <ArrowUpRight size={12} />
                            </button>
                          )}
                          {!callerScope && lead && onEditLead && (
                            <button
                              type="button"
                              onClick={() => onEditLead(lead)}
                              className="crm-icon-btn"
                              title="Edit Lead"
                            >
                              <Pencil size={12} />
                            </button>
                          )}
                          {!callerScope && lead && (
                            <Link
                              href={`/admin/crm/${effCaller === "saif" ? "saif" : "asad"}?lead=${lead.id}`}
                              className="admin-secondary h-[30px] px-2.5 text-xs"
                            >
                              Desk
                            </Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="crm-mobile-leads">
            {entries.slice(0, 150).map((log) => {
              const lead = leadMap.get(log.lead_id);
              const effCaller = log.caller || lead?.assigned_to || null;
              const st = STATUS_MAP[log.outcome];
              return (
                <div key={log.id} className="crm-card p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#121b34] break-words">
                        {lead?.name || "Unknown Lead"}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {lead?.phone || "—"}
                        {!callerScope && effCaller ? ` • ${effCaller.toUpperCase()}` : ""} •{" "}
                        {formatRelative(log.called_at)}
                      </div>
                    </div>
                    <span className="crm-status-tag shrink-0">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: st?.dot || "#64748b" }}
                      />
                      {st?.label || log.outcome}
                    </span>
                  </div>

                  {log.notes && <p className="text-xs text-slate-600 m-0 break-words">{log.notes}</p>}

                  <div className="flex items-center gap-2 pt-0.5">
                    {callerScope && lead && onStartCall && (
                      <a
                        href={`tel:${lead.phone_normalized || lead.phone}`}
                        onClick={() => onStartCall(lead)}
                        className="crm-call-btn-sm flex-1 justify-center"
                      >
                        <Phone size={12} /> Call Again
                      </a>
                    )}
                    {callerScope && lead && onLogOutcome && (
                      <button
                        type="button"
                        onClick={() => onLogOutcome(lead)}
                        className="admin-secondary h-8 px-3 text-xs"
                      >
                        Outcome
                      </button>
                    )}
                    {callerScope && lead && onOpenInDialer && (
                      <button
                        type="button"
                        onClick={() => onOpenInDialer(lead.id)}
                        className="admin-secondary h-8 px-3 text-xs"
                      >
                        Open
                      </button>
                    )}
                    {!callerScope && lead && onEditLead && (
                      <button
                        type="button"
                        onClick={() => onEditLead(lead)}
                        className="admin-secondary h-8 px-3 text-xs"
                      >
                        <Pencil size={12} /> Edit
                      </button>
                    )}
                    {!callerScope && lead && (
                      <Link
                        href={`/admin/crm/${effCaller === "saif" ? "saif" : "asad"}?lead=${lead.id}`}
                        className="admin-primary h-8 px-3 text-xs flex-1 justify-center"
                      >
                        Open in {effCaller === "saif" ? "Saif" : "Asad"}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
