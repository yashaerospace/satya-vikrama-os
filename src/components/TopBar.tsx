"use client";

import { Search, Plus, Bell, Command } from "lucide-react";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/projects": "Projects",
  "/tasks": "Tasks",
  "/clients": "Clients",
  "/finance": "Finance",
  "/meetings": "Meetings",
  "/settings": "Settings",
};

export function TopBar() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "Dashboard";

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="flex h-[60px] shrink-0 items-center justify-between border-b border-zinc-800/60 bg-zinc-950 px-6">
      {/* Left: Page title & breadcrumb */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">
          {title}
        </h1>
        <span className="text-xs text-zinc-600 font-medium">
          {today}
        </span>
      </div>

      {/* Center: Search */}
      <div className="hidden md:flex items-center max-w-md flex-1 mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 py-2 pl-10 pr-20 text-sm text-zinc-300 placeholder:text-zinc-600 transition-colors focus:border-zinc-700 focus:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-700"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="flex h-5 items-center rounded border border-zinc-700 bg-zinc-800 px-1.5 text-[10px] font-medium text-zinc-400">
              <Command className="h-2.5 w-2.5 mr-0.5" />K
            </kbd>
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800/60 hover:text-zinc-200">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-zinc-950" />
        </button>

        {/* Add button */}
        <button className="flex h-9 items-center gap-2 rounded-lg bg-violet-600 px-3.5 text-sm font-medium text-white shadow-lg shadow-violet-600/20 transition-all hover:bg-violet-500 hover:shadow-violet-500/25 active:scale-[0.97]">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">New</span>
        </button>
      </div>
    </header>
  );
}
