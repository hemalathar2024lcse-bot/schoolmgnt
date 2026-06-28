"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Student } from "@/lib/data";

type Props = {
  onClose: () => void;
  onAdd: (student: Student) => void;
};

const colors = ["#e3b341", "#56b8ac", "#d9695f", "#7c9cf0", "#c98ed9"];

export default function AddStudentModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    grade: "",
    section: "",
    guardian: "",
    contact: "",
    attendance: "",
    feeStatus: "Paid" as Student["feeStatus"],
  });
  const [error, setError] = useState("");

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.rollNo || !form.grade || !form.section) {
      setError("Name, Roll No, Grade, and Section are required.");
      return;
    }

    const attendanceNum = Number(form.attendance);
    if (form.attendance && (attendanceNum < 0 || attendanceNum > 100)) {
      setError("Attendance must be between 0 and 100.");
      return;
    }

    const newStudent: Student = {
      id: `s${Date.now()}`,
      rollNo: form.rollNo,
      name: form.name,
      grade: form.grade,
      section: form.section,
      guardian: form.guardian,
      contact: form.contact,
      attendance: form.attendance ? attendanceNum : 0,
      feeStatus: form.feeStatus,
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
    };

    onAdd(newStudent);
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

        <h2 className="text-lg font-medium text-foreground mb-4">Add Student</h2>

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
              placeholder="Roll No"
              value={form.rollNo}
              onChange={(e) => handleChange("rollNo", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <select
              value={form.grade}
              onChange={(e) => handleChange("grade", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            >
              <option value="">Grade</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                <option key={g} value={String(g)}>
                  Grade {g}
                </option>
              ))}
            </select>
            <input
              placeholder="Section"
              value={form.section}
              onChange={(e) => handleChange("section", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Attendance %"
              value={form.attendance}
              onChange={(e) => handleChange("attendance", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Guardian Name"
              value={form.guardian}
              onChange={(e) => handleChange("guardian", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <input
              placeholder="Contact Number"
              value={form.contact}
              onChange={(e) => handleChange("contact", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <select
              value={form.feeStatus}
              onChange={(e) => handleChange("feeStatus", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors mt-2"
          >
            Save Student
          </button>
        </form>
      </div>
    </div>
  );
}