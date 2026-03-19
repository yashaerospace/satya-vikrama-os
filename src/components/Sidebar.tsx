"use client";

import {
  Home,
  FolderKanban,
  CheckSquare,
  Users,
  DollarSign,
  Calendar,
  Settings,
  ChevronLeft,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: FolderKanban, label: "Projects", href: "/projects" },
  { icon: CheckSquare, label: "Tasks", href: "/tasks" },
  { icon: Users, label: "Clients", href: "/clients" },
  { icon: DollarSign, label: "Finance", href: "/finance" },
  { icon: Calendar, label: "Meetings", href: "/meetings" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={`relative flex flex-col border-r border-zinc-800/60 bg-zinc-950 transition-all duration-300 ease-in-out ${
        collapsed ? "w-[68px]" : "w-[240px]"
      }`}
    >
      {/* Logo / Brand */}
      <div className="flex h-[60px] items-center gap-3 px-5 border-b border-zinc-800/60">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-600/20">
          <Zap className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <span className="text-sm font-semibold text-zinc-100 tracking-tight">
            SatyaVikrama
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <a
              key={item.label}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-zinc-800/70 text-zinc-100 shadow-sm"
                  : "text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200"
              }`}
            >
              <item.icon
                className={`h-[18px] w-[18px] shrink-0 ${
                  isActive
                    ? "text-violet-400"
                    : "text-zinc-500 group-hover:text-zinc-300"
                }`}
              />
              {!collapsed && <span>{item.label}</span>}
            </a>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-zinc-800/60 px-3 py-4">
        <a
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition-all duration-150 hover:bg-zinc-800/40 hover:text-zinc-200"
        >
          <Settings className="h-[18px] w-[18px] shrink-0 text-zinc-500" />
          {!collapsed && <span>Settings</span>}
        </a>

        {/* User avatar */}
        {!collapsed && (
          <div className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-xs font-bold text-white">
              YS
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-zinc-200">
                Yash S.
              </span>
              <span className="text-xs text-zinc-500">Admin</span>
            </div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[72px] flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-400 shadow-md transition-all hover:border-zinc-600 hover:text-zinc-200"
      >
        <ChevronLeft
          className={`h-3.5 w-3.5 transition-transform duration-300 ${
            collapsed ? "rotate-180" : ""
          }`}
        />
      </button>
    </aside>
  );
}
