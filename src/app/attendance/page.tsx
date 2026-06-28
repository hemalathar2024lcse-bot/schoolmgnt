"use client";

import Panel from "@/components/Panel";
import { attendanceTrend, students } from "@/lib/data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Badge from "@/components/Badge";

export default function AttendancePage() {
  return (
    <div className="space-y-5">
      <Panel title="This Week" subtitle="Present, absent and late counts, school-wide">
        <div className="p-5 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={attendanceTrend} margin={{ left: -20, right: 10, top: 10 }}>
              <CartesianGrid stroke="#2a3142" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" stroke="#5b6478" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#5b6478" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ background: "#1c2230", border: "1px solid #2a3142", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "#e9ebf0" }}
              />
              <Legend wrapperStyle={{ fontSize: 12, color: "#8a93a6" }} />
              <Bar dataKey="present" fill="#56b8ac" radius={[4, 4, 0, 0]} />
              <Bar dataKey="late" fill="#e3b341" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" fill="#d9695f" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel title="Today's Roll Call" subtitle="Friday, marked by class teachers">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-2 text-[12px] uppercase tracking-wide border-b border-line">
                <th className="px-5 sm:px-6 py-3 font-normal">Student</th>
                <th className="px-3 py-3 font-normal">Grade</th>
                <th className="px-3 py-3 font-normal">Term attendance</th>
                <th className="px-3 py-3 font-normal">Today</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {students.map((s, i) => {
                const todayStatus = s.attendance > 90 ? "Present" : i % 4 === 0 ? "Absent" : "Present";
                return (
                  <tr key={s.id} className="hover:bg-surface-2/60 transition-colors">
                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-medium text-ink"
                          style={{ background: s.avatarColor }}
                        >
                          {s.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <p className="text-foreground whitespace-nowrap">{s.name}</p>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-muted">{s.grade}-{s.section}</td>
                    <td className="px-3 py-3.5 text-muted">{s.attendance}%</td>
                    <td className="px-3 py-3.5">
                      <Badge status={todayStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
