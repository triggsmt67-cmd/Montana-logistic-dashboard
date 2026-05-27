"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, AlertTriangle, Truck, Settings, Database } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Needs Attention", href: "/needs-attention", icon: AlertTriangle },
  { name: "Shipments", href: "/shipments", icon: Truck },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 border-r border-slate-800/60 bg-slate-950 flex flex-col h-screen sticky top-0 z-10 relative">
      <div className="p-6">
        <h2 className="text-lg font-bold tracking-tighter text-slate-100">Montana Logistics Pro</h2>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        <div className="mb-4 px-2 text-xs font-semibold text-slate-500 uppercase tracking-widest">
          Customer Portal
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
                isActive 
                  ? "bg-blue-500/10 border border-blue-500/30 shadow-[inset_0_0_20px_rgba(59,130,246,0.1),_0_0_15px_rgba(59,130,246,0.15)] text-blue-400" 
                  : "text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent"
              )}
            >
              <item.icon className={cn("h-4 w-4 relative z-10 transition-colors", isActive ? "text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" : "text-slate-500 group-hover:text-slate-300")} />
              <span className="text-sm font-medium relative z-10">{item.name}</span>
            </Link>
          );
        })}

        <div className="mt-8 mb-2 px-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">
          Internal
        </div>
        <Link 
          href="/internal" 
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group",
            pathname === "/internal"
              ? "bg-blue-500/10 border border-blue-500/30 shadow-[inset_0_0_20px_rgba(59,130,246,0.1),_0_0_15px_rgba(59,130,246,0.15)] text-blue-400"
              : "text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent"
          )}
        >
          <Settings className={cn("h-4 w-4 transition-colors", pathname === "/internal" ? "text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" : "text-slate-500 group-hover:text-slate-300")} />
          <span className="text-sm font-medium">Operations</span>
        </Link>
        <Link 
          href="/internal/data-entry" 
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group mt-1",
            pathname === "/internal/data-entry"
              ? "bg-blue-500/10 border border-blue-500/30 shadow-[inset_0_0_20px_rgba(59,130,246,0.1),_0_0_15px_rgba(59,130,246,0.15)] text-blue-400"
              : "text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent"
          )}
        >
          <Database className={cn("h-4 w-4 transition-colors", pathname === "/internal/data-entry" ? "text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" : "text-slate-500 group-hover:text-slate-300")} />
          <span className="text-sm font-medium">Data Entry</span>
        </Link>
      </nav>

      <div className="mt-auto p-4 border-t border-slate-800 bg-slate-950">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-900 hover:shadow-sm transition-all cursor-pointer border border-transparent hover:border-slate-800">
          <div className="h-9 w-9 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            AG
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none mb-1 text-slate-200">Atlanta Grill</span>
            <span className="text-xs text-slate-500 tracking-wide">Customer Account</span>
          </div>
        </div>
      </div>
    </div>
  );
}
