"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, Plus } from "lucide-react";

const titles: Record<string, string> = {
  "/": "Dashboard",
  "/campaigns": "Campaigns",
  "/contacts": "Contacts",
  "/email": "Email Automation",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export default function Topbar() {
  const pathname = usePathname();
  const base = "/" + pathname.split("/")[1];
  const title = titles[base] ?? "Phoenix OS";

  return (
    <header className="sticky top-0 z-30 h-16 bg-gray-950/80 backdrop-blur border-b border-gray-800 flex items-center px-6 gap-4">
      <h1 className="text-gray-100 font-semibold text-lg">{title}</h1>

      {/* Search */}
      <div className="ml-6 flex-1 max-w-sm hidden md:flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5">
        <Search size={14} className="text-gray-500" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-gray-300 placeholder-gray-600 outline-none w-full"
        />
        <kbd className="text-[10px] text-gray-600 border border-gray-700 rounded px-1.5 py-0.5">⌘K</kbd>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <button className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors">
          <Plus size={15} />
          <span className="hidden sm:inline">New</span>
        </button>
        <button className="relative p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
