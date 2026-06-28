"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { SchoolClass } from "@/lib/data";

type Props = {
  onClose: () => void;
  onAdd: (schoolClass: SchoolClass) => void;
};

export default function AddClassModal({ onClose, onAdd }: Props) {
  const [form, setForm] = useState({
    name: "",
    teacher: "",
    room: "",
    students: "",
    capacity: "",
    schedule: "",
  });
  const [error, setError] = useState("");

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.teacher || !form.room || !form.capacity) {
      setError("Class name, Teacher, Room, and Capacity are required.");
      return;
    }

    const capacityNum = Number(form.capacity);
    const studentsNum = Number(form.students || 0);

    if (capacityNum <= 0) {
      setError("Capacity must be a positive number.");
      return;
    }
    if (studentsNum > capacityNum) {
      setError("Students cannot exceed capacity.");
      return;
    }

    const newClass: SchoolClass = {
      id: `c${Date.now()}`,
      name: form.name,
      teacher: form.teacher,
      room: form.room,
      students: studentsNum,
      capacity: capacityNum,
      schedule: form.schedule || "Mon–Fri · 8:00–14:00",
    };

    onAdd(newClass);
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

        <h2 className="text-lg font-medium text-foreground mb-4">Add Class</h2>

        {error && (
          <div className="bg-rust/10 border border-rust/30 text-rust text-sm px-3 py-2 rounded-md mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Class name (e.g. Grade 8 — Section A)"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <input
              placeholder="Teacher"
              value={form.teacher}
              onChange={(e) => handleChange("teacher", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50 col-span-2"
            />
            <input
              placeholder="Room"
              value={form.room}
              onChange={(e) => handleChange("room", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Capacity"
              value={form.capacity}
              onChange={(e) => handleChange("capacity", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Current students"
              value={form.students}
              onChange={(e) => handleChange("students", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
            <input
              placeholder="Schedule (e.g. Mon–Fri · 8:00–14:00)"
              value={form.schedule}
              onChange={(e) => handleChange("schedule", e.target.value)}
              className="bg-surface-2 border border-line rounded-md px-3 py-2 text-sm outline-none focus:border-gold/50"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors mt-2"
          >
            Save Class
          </button>
        </form>
      </div>
    </div>
  );
}