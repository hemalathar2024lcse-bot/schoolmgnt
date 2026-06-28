"use client";

import { useMemo, useState } from "react";
import Panel from "@/components/Panel";
import Badge from "@/components/Badge";
import AddStudentModal from "@/components/AddStudentModal";
import { students as initialStudents, type Student } from "@/lib/data";
import { Search, Plus } from "lucide-react";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [query, setQuery] = useState("");
  const [grade, setGrade] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const grades = ["All", ...Array.from({ length: 12 }, (_, i) => String(i + 1))];

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchesQuery =
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.rollNo.toLowerCase().includes(query.toLowerCase());
      const matchesGrade = grade === "All" || s.grade === grade;
      return matchesQuery && matchesGrade;
    });
  }, [query, grade, students]);

  const handleAddStudent = (newStudent: Student) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex items-center gap-2 bg-surface border border-line rounded-md px-3 py-2 w-full sm:w-72 focus-within:border-gold/50">
          <Search size={15} className="text-muted-2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or roll no…"
            className="bg-transparent outline-none text-sm w-full placeholder:text-muted-2"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="bg-surface border border-line rounded-md px-3 py-2 text-sm text-foreground outline-none focus:border-gold/50"
          >
            {grades.map((g) => (
              <option key={g} value={g}>
                {g === "All" ? "All grades" : `Grade ${g}`}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-gold text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-gold-soft transition-colors"
          >
            <Plus size={16} />
            Add Student
          </button>
        </div>
      </div>

      <Panel subtitle={`${filtered.length} of ${students.length} students`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-2 text-[12px] uppercase tracking-wide border-b border-line">
                <th className="px-5 sm:px-6 py-3 font-normal">Student</th>
                <th className="px-3 py-3 font-normal">Grade / Section</th>
                <th className="px-3 py-3 font-normal">Guardian</th>
                <th className="px-3 py-3 font-normal">Contact</th>
                <th className="px-3 py-3 font-normal">Attendance</th>
                <th className="px-3 py-3 font-normal">Fee status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-surface-2/60 transition-colors">
                  <td className="px-5 sm:px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-medium text-ink shrink-0"
                        style={{ background: s.avatarColor }}
                      >
                        {s.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-foreground whitespace-nowrap">{s.name}</p>
                        <p className="text-[12px] text-muted-2 font-mono">{s.rollNo}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-muted whitespace-nowrap">{s.grade}-{s.section}</td>
                  <td className="px-3 py-3.5 text-muted whitespace-nowrap">{s.guardian}</td>
                  <td className="px-3 py-3.5 text-muted-2 font-mono text-[13px] whitespace-nowrap">{s.contact}</td>
                  <td className={`px-3 py-3.5 whitespace-nowrap ${s.attendance < 80 ? "text-rust" : "text-foreground"}`}>
                    {s.attendance}%
                  </td>
                  <td className="px-3 py-3.5">
                    <Badge status={s.feeStatus} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-muted">
                    No students match this search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      {showModal && (
        <AddStudentModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddStudent}
        />
      )}
    </div>
  );
}