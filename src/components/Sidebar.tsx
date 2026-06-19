"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard, FileText, Plus,
  LogOut, Zap, Crown, Menu, X,
} from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/proposals", label: "Proposals", icon: FileText },
  { href: "/dashboard/proposals/new", label: "New Proposal", icon: Plus },
  { href: "/dashboard/upgrade", label: "Upgrade", icon: Crown },
];

export default function Sidebar({ user }: { user: any }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavContent = () => (
    <>
      <div className="mb-8 px-2 flex items-center justify-between">
        <h1 className="text-xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
          Proposa<span style={{ color: "var(--emerald)" }}>IQ</span>
        </h1>
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(false)}
          style={{ color: "var(--muted)" }}
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors"
              style={{
                background: active ? "var(--surface-2)" : "transparent",
                color: active ? "var(--emerald)" : "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t pt-4 space-y-3" style={{ borderColor: "var(--border)" }}>
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
          style={{ background: "var(--surface-2)", color: "var(--muted)" }}
        >
          <Zap size={14} style={{ color: "var(--emerald)" }} />
          <span>
            <span style={{ color: "var(--text)" }}>{user?.credits ?? 5}</span> credits left
          </span>
        </div>

        <div className="px-3">
          <p className="text-xs truncate" style={{ color: "var(--text)" }}>
            {user?.name}
          </p>
          <p className="text-xs truncate" style={{ color: "var(--muted)", fontSize: "10px" }}>
            {user?.email}
          </p>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm w-full transition-colors hover:text-red-400"
          style={{ color: "var(--muted)", fontFamily: "DM Mono, monospace" }}
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 border-b"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <h1 className="text-lg font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
          Proposa<span style={{ color: "var(--emerald)" }}>IQ</span>
        </h1>
        <button onClick={() => setMobileOpen(true)} style={{ color: "var(--muted)" }}>
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-64 flex flex-col px-4 py-6 h-full"
            style={{ background: "var(--surface)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <NavContent />
          </div>
          <div className="flex-1 bg-black/50" />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex w-60 flex-col border-r px-4 py-6 sticky top-0 h-screen"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <NavContent />
      </aside>
    </>
  );
}