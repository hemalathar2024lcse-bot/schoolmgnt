"use client";

import { GraduationCap, Users, BookOpen, ClipboardCheck, CalendarDays } from "lucide-react";
import StatCard from "@/components/StatCard";
import Panel from "@/components/Panel";
import { dashboardStats, attendanceTrend, students } from "@/lib/data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Badge from "@/components/Badge";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value={dashboardStats.totalStudents.toLocaleString()} icon={GraduationCap} trend={{ value: "+3.2% this term", positive: true }} accent="gold" />
        <StatCard label="Teaching Staff" value={dashboardStats.totalTeachers.toString()} icon={Users} accent="teal" />
        <StatCard label="Active Classes" value={dashboardStats.totalClasses.toString()} icon={BookOpen} accent="gold" />
        <StatCard label="Avg. Attendance" value={`${dashboardStats.avgAttendance}%`} icon={ClipboardCheck} trend={{ value: "-1.1% vs last week", positive: false }} accent="rust" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Panel title="Weekly Attendance" subtitle="Present count, school-wide" className="lg:col-span-2">
          <div className="p-5 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceTrend} margin={{ left: -20, right: 10, top: 10 }}>
                <defs>
                  <linearGradient id="presentFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e3b341" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#e3b341" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#2a3142" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" stroke="#5b6478" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#5b6478" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#1c2230", border: "1px solid #2a3142", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#e9ebf0" }}
                />
                <Area type="monotone" dataKey="present" stroke="#e3b341" strokeWidth={2} fill="url(#presentFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Upcoming Events" subtitle="From the academic calendar">
          <ul className="divide-y divide-line">
            {dashboardStats.upcomingEvents.map((e) => (
              <li key={e.name} className="flex items-start gap-3 px-5 py-4">
                <div className="p-2 rounded-md bg-gold/10 border border-gold/25 text-gold">
                  <CalendarDays size={16} />
                </div>
                <div>
                  <p className="text-sm text-foreground">{e.name}</p>
                  <p className="text-[12px] text-muted mt-0.5">{e.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Attendance Watchlist" subtitle="Students below 85% attendance this term">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-2 text-[12px] uppercase tracking-wide border-b border-line">
                <th className="px-5 sm:px-6 py-3 font-normal">Student</th>
                <th className="px-3 py-3 font-normal">Grade</th>
                <th className="px-3 py-3 font-normal">Attendance</th>
                <th className="px-3 py-3 font-normal">Fee status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {students
                .filter((s) => s.attendance < 85)
                .map((s) => (
                  <tr key={s.id} className="hover:bg-surface-2/60 transition-colors">
                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-medium text-ink"
                          style={{ background: s.avatarColor }}
                        >
                          {s.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-foreground">{s.name}</p>
                          <p className="text-[12px] text-muted-2 font-mono">{s.rollNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-muted">{s.grade}-{s.section}</td>
                    <td className="px-3 py-3.5 text-rust">{s.attendance}%</td>
                    <td className="px-3 py-3.5">
                      <Badge status={s.feeStatus} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
