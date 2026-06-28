"use client";

import { useState } from "react";
import Panel from "@/components/Panel";

const NOTIFICATION_OPTIONS = [
  "Attendance below 75%",
  "Fee payment overdue",
  "New student enrolled",
];

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    schoolName: "Greenfield High School",
    academicYear: "2025–26",
    adminEmail: "admin@greenfield.edu",
  });

  const [notifications, setNotifications] = useState<Record<string, boolean>>(
    () => Object.fromEntries(NOTIFICATION_OPTIONS.map((label) => [label, true]))
  );

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function updateField(key: keyof typeof profile, value: string) {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function toggleNotification(label: string) {
    setNotifications((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    try {
      // TODO: replace with your GraphQL mutation / API call, e.g.
      // await fetch("/api/settings", { method: "POST", body: JSON.stringify({ profile, notifications }) });
      await new Promise((resolve) => setTimeout(resolve, 600)); // simulated latency
      setSaved(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5 max-w-2xl">
      <Panel title="School Profile" subtitle="Basic information shown across the ledger">
        <div className="p-5 sm:p-6 space-y-4">
          <Field
            label="School name"
            value={profile.schoolName}
            onChange={(v) => updateField("schoolName", v)}
          />
          <Field
            label="Academic year"
            value={profile.academicYear}
            onChange={(v) => updateField("academicYear", v)}
          />
          <Field
            label="Administrator email"
            value={profile.adminEmail}
            onChange={(v) => updateField("adminEmail", v)}
          />
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
            {saved && (
              <span className="text-xs text-muted-2">Saved.</span>
            )}
          </div>
        </div>
      </Panel>

      <Panel title="Notifications" subtitle="Choose what triggers an alert">
        <div className="p-5 sm:p-6 space-y-3">
          {NOTIFICATION_OPTIONS.map((label) => (
            <label
              key={label}
              className="flex items-center justify-between text-sm text-foreground py-1.5 cursor-pointer"
            >
              {label}
              <input
                type="checkbox"
                checked={notifications[label]}
                onChange={() => toggleNotification(label)}
                className="accent-[#e3b341] w-4 h-4"
              />
            </label>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="block text-[12px] text-muted-2 mb-1.5">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-surface-2 border border-line rounded-md px-3 py-2 text-sm text-foreground outline-none focus:border-gold/50"
      />
    </div>
  );
}