"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpen,
  ClipboardCheck,
  Wallet,
  Settings,
  X,
  Menu,
} from "lucide-react";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: GraduationCap },
  { href: "/teachers", label: "Teachers", icon: Users },
  { href: "/classes", label: "Classes", icon: BookOpen },
  { href: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { href: "/fees", label: "Fees", icon: Wallet },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 px-3 py-2">
      <ul className="space-y-0.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href} className="relative">
              {active && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gold" />
              )}
              <Link
                href={href}
                onClick={onNavigate}
                className={`flex items-center gap-3 mx-1 px-3 py-2.5 rounded-md text-sm transition-colors border-b border-line/0 ${
                  active
                    ? "bg-surface-2 text-foreground font-medium"
                    : "text-muted hover:text-foreground hover:bg-surface/60"
                }`}
              >
                <Icon size={17} strokeWidth={1.8} className={active ? "text-gold" : ""} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* mobile top bar trigger */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 rounded-md bg-surface-2 border border-line text-foreground"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* mobile overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-line flex flex-col transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-5 border-b border-line">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-gold/15 border border-gold/30 flex items-center justify-center text-gold font-serif text-base">
              G
            </div>
            <div className="leading-tight">
              <p className="font-serif text-[15px] text-foreground">Greenfield High</p>
              <p className="text-[11px] tracking-wide text-muted-2 uppercase">Ledger</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="lg:hidden text-muted">
            <X size={18} />
          </button>
        </div>

        <NavLinks onNavigate={() => setOpen(false)} />

        <div className="px-3 pb-3">
          <Link
            href="/settings"
            className="flex items-center gap-3 mx-1 px-3 py-2.5 rounded-md text-sm text-muted hover:text-foreground hover:bg-surface/60 transition-colors"
          >
            <Settings size={17} strokeWidth={1.8} />
            Settings
          </Link>
        </div>

        <div className="px-5 py-4 border-t border-line">
          <p className="text-[11px] text-muted-2 font-mono">Term II · A.Y. 2025–26</p>
        </div>
      </aside>
    </>
  );
}
