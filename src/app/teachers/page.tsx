"use client";

import { useState } from "react";
import Panel from "@/components/Panel";
import Badge from "@/components/Badge";
import AddTeacherModal from "@/components/AddTeacherModal";
import { teachers as initialTeachers, type Teacher } from "@/lib/data";
import { Plus } from "lucide-react";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [showModal, setShowModal] = useState(false);

  const handleAddTeacher = (newTeacher: Teacher) => {
    setTeachers((prev) => [newTeacher, ...prev]);
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors"
        >
          <Plus size={16} />
          Add Teacher
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {teachers.map((t) => (
          <Panel key={t.id} className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-serif text-base text-foreground">{t.name}</p>
                <p className="text-[13px] text-gold mt-0.5">{t.subject}</p>
              </div>
              <Badge status={t.status} />
            </div>
            <dl className="mt-4 space-y-1.5 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-muted-2">Grades</dt>
                <dd className="text-muted">{t.grades}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-2">Experience</dt>
                <dd className="text-muted">{t.experience}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-2">Contact</dt>
                <dd className="text-muted-2 font-mono text-[12px] truncate">{t.contact}</dd>
              </div>
            </dl>
          </Panel>
        ))}
      </div>

      {showModal && (
        <AddTeacherModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddTeacher}
        />
      )}
    </div>
  );
}