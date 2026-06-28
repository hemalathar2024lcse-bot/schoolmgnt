"use client";

import Panel from "@/components/Panel";
import Badge from "@/components/Badge";
import StatCard from "@/components/StatCard";
import { fees, dashboardStats } from "@/lib/data";
import { Wallet, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function FeesPage() {
  const overdueTotal = fees.filter((f) => f.status === "Overdue").reduce((a, f) => a + f.amount, 0);
  const pendingTotal = fees.filter((f) => f.status === "Pending").reduce((a, f) => a + f.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Collected" value={`${dashboardStats.feesCollectedPct}%`} icon={CheckCircle2} accent="teal" />
        <StatCard label="Pending" value={`₹${pendingTotal.toLocaleString()}`} icon={Wallet} accent="gold" />
        <StatCard label="Overdue" value={`₹${overdueTotal.toLocaleString()}`} icon={AlertTriangle} accent="rust" />
      </div>

      <Panel title="Outstanding Fees" subtitle="Sorted by due date">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-2 text-[12px] uppercase tracking-wide border-b border-line">
                <th className="px-5 sm:px-6 py-3 font-normal">Student</th>
                <th className="px-3 py-3 font-normal">Grade</th>
                <th className="px-3 py-3 font-normal">Amount</th>
                <th className="px-3 py-3 font-normal">Due date</th>
                <th className="px-3 py-3 font-normal">Status</th>
                <th className="px-3 py-3 font-normal text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {fees.map((f) => (
                <tr key={f.id} className="hover:bg-surface-2/60 transition-colors">
                  <td className="px-5 sm:px-6 py-3.5 text-foreground whitespace-nowrap">{f.student}</td>
                  <td className="px-3 py-3.5 text-muted">{f.grade}</td>
                  <td className="px-3 py-3.5 text-foreground font-mono">₹{f.amount.toLocaleString()}</td>
                  <td className="px-3 py-3.5 text-muted-2 font-mono text-[13px]">{f.due}</td>
                  <td className="px-3 py-3.5">
                    <Badge status={f.status} />
                  </td>
                  <td className="px-3 py-3.5 text-right">
                    <button className="text-gold text-[13px] hover:text-gold-soft transition-colors">
                      Send reminder
                    </button>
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
