"use client";

import { useState } from "react";
import Panel from "@/components/Panel";
import AddClassModal from "@/components/AddClassModal";
import { classes as initialClasses, type SchoolClass } from "@/lib/data";
import { Plus, MapPin, Clock, Users } from "lucide-react";

export default function ClassesPage() {
  const [classes, setClasses] = useState<SchoolClass[]>(initialClasses);
  const [showModal, setShowModal] = useState(false);

  const handleAddClass = (newClass: SchoolClass) => {
    setClasses((prev) => [newClass, ...prev]);
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors"
        >
          <Plus size={16} />
          Add Class
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((c) => {
          const pct = Math.round((c.students / c.capacity) * 100);
          return (
            <Panel key={c.id} className="p-5">
              <p className="font-serif text-base text-foreground">{c.name}</p>
              <p className="text-[13px] text-muted mt-0.5">{c.teacher}</p>

              <div className="mt-4 space-y-2 text-[13px] text-muted">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-muted-2" /> {c.room}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-muted-2" /> {c.schedule}
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-muted-2" /> {c.students} / {c.capacity} students
                </div>
              </div>

              <div className="mt-4">
                <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-2 mt-1.5">{pct}% capacity filled</p>
              </div>
            </Panel>
          );
        })}
      </div>

      {showModal && (
        <AddClassModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddClass}
        />
      )}
    </div>
  );
}