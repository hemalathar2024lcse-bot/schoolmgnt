"use client";

import { Search, Bell } from "lucide-react";
import { usePathname } from "next/navigation";

const TITLES: Record<string, { title: string; sub: string }> = {
  "/": { title: "Dashboard", sub: "Overview of today, at a glance" },
  "/students": { title: "Students", sub: "Enrollment records and attendance" },
  "/teachers": { title: "Teachers", sub: "Faculty roster and subjects" },
  "/classes": { title: "Classes", sub: "Sections, rooms and schedules" },
  "/attendance": { title: "Attendance", sub: "Daily presence across the school" },
  "/fees": { title: "Fees", sub: "Collections and outstanding dues" },
  "/settings": { title: "Settings", sub: "School and account preferences" },
};

export default function Topbar() {
  const pathname = usePathname();
  const meta = TITLES[pathname] ?? { title: "Greenfield Ledger", sub: "" };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur-sm">
      <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 max-w-[1400px] w-full mx-auto">
        <div className="pl-9 lg:pl-0">
          <h1 className="font-serif text-xl sm:text-2xl text-foreground leading-tight">{meta.title}</h1>
          {meta.sub && <p className="text-[13px] text-muted mt-0.5">{meta.sub}</p>}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-surface border border-line rounded-md px-3 py-2 w-64 focus-within:border-gold/50 transition-colors">
            <Search size={15} className="text-muted-2" />
            <input
              placeholder="Search records…"
              className="bg-transparent outline-none text-sm w-full placeholder:text-muted-2"
            />
          </div>

          <button
            className="relative p-2 rounded-md border border-line bg-surface text-muted hover:text-foreground transition-colors"
            aria-label="Notifications"
          >
            <Bell size={17} />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rust" />
          </button>

          <div className="flex items-center gap-2.5 pl-1">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold/40 to-teal/30 border border-line flex items-center justify-center font-serif text-sm text-foreground">
              HD
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-sm text-foreground">Hema Desai</p>
              <p className="text-[11px] text-muted-2">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
