"use client";

import React, { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import { CrmSettings } from "./crmShared";

interface SettingsModalProps {
  open: boolean;
  settings: CrmSettings;
  onClose: () => void;
  onSave: (patch: Partial<CrmSettings>) => Promise<void>;
}

export function SettingsModal({ open, settings, onClose, onSave }: SettingsModalProps) {
  const [dailyGoal, setDailyGoal] = useState(50);
  const [defaultScript, setDefaultScript] = useState("");
  const [waProposal, setWaProposal] = useState("");
  const [waIntro, setWaIntro] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDailyGoal(settings.daily_call_goal || 50);
    setDefaultScript(settings.default_script || "");
    setWaProposal(settings.whatsapp_proposal_template || "");
    setWaIntro(settings.whatsapp_intro_template || "");
  }, [open, settings]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        daily_call_goal: Number(dailyGoal) || 50,
        default_script: defaultScript,
        whatsapp_proposal_template: waProposal,
        whatsapp_intro_template: waIntro,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="crm-modal-backdrop" role="dialog" aria-modal="true">
      <form onSubmit={(e) => void handleSubmit(e)} className="crm-postcall-sheet">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
          <h3 className="font-bold text-[#121b34] text-sm m-0">CRM Script & WhatsApp Settings</h3>
          <button type="button" onClick={onClose} className="bg-transparent border-0 text-slate-500">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Daily Call Goal (per day)</label>
            <input
              type="number"
              min="1"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Default Call Script</label>
            <textarea
              rows={3}
              value={defaultScript}
              onChange={(e) => setDefaultScript(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Proposal Template <span className="text-slate-400">(use {"{{name}}"})</span>
            </label>
            <textarea
              rows={2}
              value={waProposal}
              onChange={(e) => setWaProposal(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Not-Reached / Intro Template <span className="text-slate-400">(use {"{{name}}"})</span>
            </label>
            <textarea
              rows={2}
              value={waIntro}
              onChange={(e) => setWaIntro(e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="admin-secondary flex-1 justify-center">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="admin-primary flex-[2] justify-center">
            <Save size={14} /> {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
