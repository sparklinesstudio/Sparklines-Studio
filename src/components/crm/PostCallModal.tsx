"use client";

import React, { useEffect, useState } from "react";
import { Phone, Calendar, X, Check } from "lucide-react";
import { Lead, getQuickFollowUp, toLocalInput } from "./crmShared";

interface PostCallModalProps {
  lead: Lead | null;
  onClose: () => void;
  onSave: (payload: {
    lead: Lead;
    outcome: string;
    notes: string;
    follow_up_at: string | null;
  }) => Promise<void>;
}

const CALL_OPTIONS = [
  { id: "no_answer", label: "Not Reached", hint: "Didn't pick up / unreachable" },
  { id: "voicemail", label: "Busy / Voicemail", hint: "Line busy or left voicemail" },
  { id: "proposal", label: "Send Proposal By", hint: "Requested quote or deck" },
  { id: "later", label: "Not Needed Now", hint: "Maybe later / check back" },
  { id: "interested", label: "Interested", hint: "Warm lead / wants callback" },
  { id: "follow_up", label: "Follow-Up Needed", hint: "Schedule another call" },
  { id: "not_interested", label: "Not Interested", hint: "Declined politely" },
  { id: "wrong_number", label: "Wrong Number", hint: "Invalid or disconnected" },
  { id: "closed_won", label: "Closed Won", hint: "Deal closed" },
];

export function PostCallModal({ lead, onClose, onSave }: PostCallModalProps) {
  const [outcome, setOutcome] = useState("no_answer");
  const [followUpAt, setFollowUpAt] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!lead) return;
    setOutcome("no_answer");
    setFollowUpAt(toLocalInput(lead.follow_up_at));
    setNotes(lead.notes || "");
  }, [lead?.id]);

  if (!lead) return null;

  const needsDate = ["proposal", "later", "interested", "follow_up"].includes(outcome);

  const handleSelectOutcome = (id: string) => {
    setOutcome(id);
    if (id === "proposal" && !followUpAt) {
      setFollowUpAt(getQuickFollowUp("tomorrow"));
    } else if (id === "later" && !followUpAt) {
      setFollowUpAt(getQuickFollowUp("1m"));
    } else if (id === "follow_up" && !followUpAt) {
      setFollowUpAt(getQuickFollowUp("3d"));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        lead,
        outcome,
        notes,
        follow_up_at: followUpAt ? new Date(followUpAt).toISOString() : null,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="crm-modal-backdrop" role="dialog" aria-modal="true">
      <form onSubmit={(e) => void handleSubmit(e)} className="crm-postcall-sheet">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200">
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2055e8] flex items-center gap-1.5">
              <Phone size={12} /> Call Logged — Select Outcome
            </div>
            <h3 className="text-base font-bold text-[#121b34] truncate mt-0.5 mb-0">{lead.name}</h3>
            <div className="text-xs text-slate-500">{lead.phone}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded border border-slate-200 bg-white text-slate-500"
            aria-label="Skip for now"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-600">What happened on this call?</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {CALL_OPTIONS.map((opt) => {
              const active = outcome === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOutcome(opt.id)}
                  className={`p-2.5 rounded text-left border transition ${
                    active
                      ? "bg-[#2055e8] border-[#2055e8] text-white"
                      : "bg-white border-slate-300 text-[#121b34] hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold leading-tight">{opt.label}</div>
                  <div className={`text-[11px] mt-0.5 ${active ? "text-blue-100" : "text-slate-500"}`}>
                    {opt.hint}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date / Follow-up Picker (prominent for Send Proposal By & Maybe Later) */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Calendar size={13} className="text-[#2055e8]" />
              {outcome === "proposal"
                ? "Send Proposal By Date"
                : outcome === "later"
                  ? "Follow Up Later Date"
                  : needsDate
                    ? "Follow-Up Date & Time"
                    : "Schedule Follow-Up (Optional)"}
            </span>
            {followUpAt && (
              <button
                type="button"
                onClick={() => setFollowUpAt("")}
                className="text-xs text-slate-500 hover:text-[#121b34] bg-transparent border-0"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(outcome === "later"
              ? [
                  { id: "1w" as const, label: "Next Week" },
                  { id: "1m" as const, label: "In 1 Month" },
                  { id: "3m" as const, label: "In 3 Months" },
                ]
              : [
                  { id: "today" as const, label: "Today 6pm" },
                  { id: "tomorrow" as const, label: "Tomorrow 10am" },
                  { id: "3d" as const, label: "+3 Days" },
                  { id: "1w" as const, label: "Next Week" },
                ]
            ).map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFollowUpAt(getQuickFollowUp(chip.id))}
                className="px-2.5 h-8 rounded border border-slate-300 bg-slate-50 text-xs font-medium text-slate-700"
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
          <label className="block text-xs font-semibold text-slate-700">Call Notes</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Spoke with owner, send proposal for website + SEO..."
            className="w-full"
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="admin-secondary flex-1 justify-center"
          >
            Skip
          </button>
          <button
            type="submit"
            disabled={saving}
            className="admin-primary flex-[2] justify-center"
          >
            <Check size={15} />
            {saving ? "Saving..." : "Save Outcome"}
          </button>
        </div>
      </form>
    </div>
  );
}
