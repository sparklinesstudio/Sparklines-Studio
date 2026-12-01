"use client";

import React, { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import { Lead } from "./crmShared";

interface EditLeadModalProps {
  lead: Lead | null;
  onClose: () => void;
  onSave: (id: string, patch: Record<string, unknown>) => Promise<void>;
}

export function EditLeadModal({ lead, onClose, onSave }: EditLeadModalProps) {
  const [name, setName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!lead) return;
    setName(lead.name || "");
    setContactName(lead.contact_name || "");
    setEmail(lead.email || "");
    setPhone(lead.phone || "");
    setWebsite(lead.website || "");
    setCategory(lead.category || "");
    setNotes(lead.notes || "");
  }, [lead]);

  if (!lead) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(lead.id, {
        action: "edit_lead",
        name,
        contact_name: contactName,
        email,
        phone,
        website,
        category,
        notes,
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
          <h3 className="font-bold text-[#121b34] text-sm m-0">Edit Lead Details</h3>
          <button type="button" onClick={onClose} className="bg-transparent border-0 text-slate-500">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-2.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Business Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Owner / Contact Name</label>
              <input
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@company.com"
                className="w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Website</label>
              <input value={website} onChange={(e) => setWebsite(e.target.value)} className="w-full" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <input value={category} onChange={(e) => setCategory(e.target.value)} className="w-full" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
            <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full" />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="admin-secondary flex-1 justify-center">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="admin-primary flex-[2] justify-center">
            <Save size={14} /> {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
