"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Teacher } from "@/lib/data";

type Props = {
  onClose: () => void;
  onAdd: (teacher: Teacher) => void;
};

export default function AddTeacherModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState({
    name: "",
    subject: "",
    grades: "",
    experience: "",
    contact: "",
    status: "Active" as Teacher["status"],
  });
  const [error, setError] = useState("");

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.subject || !form.grades) {
      setError("Name, Subject, and Grades are required.");
      return;
    }

    const newTeacher: Teacher = {
      id: `t${Date.now()}`,
      name: form.name,
      subject: form.subject,
      grades: form.grades,
      experience: form.experience || "0 years",
      contact: form.contact,
      status: form.status,
    };

    onAdd(newTeacher);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-surface border border-line rounded-lg w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-2 hover:text-foreground"
        >
          <X size={18} />
        </button>

        <h2 className="text-lg font-medium text-foreground mb-4">Add Teacher</h2>

        {error && (
          <div className="bg-rust/10 border border-rust/30 text-rust text-sm px-3 py-2 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <input
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Grades (e.g. 9–12)"
              value={form.grades}
              onChange={(e) => handleChange("grades", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Experience (e.g. 5 years)"
              value={form.experience}
              onChange={(e) => handleChange("experience", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <input
              placeholder="Contact Number"
              value={form.contact}
              onChange={(e) => handleChange("contact", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <select
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            >
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors mt-2"
          >
            Save Teacher
          </button>
        </form>
      </div>
    </div>
  );
}