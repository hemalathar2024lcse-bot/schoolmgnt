export default function Badge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Paid: "text-teal bg-teal/10 border-teal/30",
    Active: "text-teal bg-teal/10 border-teal/30",
    Present: "text-teal bg-teal/10 border-teal/30",
    Pending: "text-gold bg-gold/10 border-gold/30",
    Late: "text-gold bg-gold/10 border-gold/30",
    Overdue: "text-rust bg-rust/10 border-rust/30",
    Absent: "text-rust bg-rust/10 border-rust/30",
    "On Leave": "text-rust bg-rust/10 border-rust/30",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium border ${
        map[status] ?? "text-muted bg-surface-2 border-line"
      }`}
    >
      {status}
    </span>
  );
}
