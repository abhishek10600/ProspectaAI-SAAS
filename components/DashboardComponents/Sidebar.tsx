"use client";

import { useState } from "react";
import { Sparkles, LayoutDashboard, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <aside
      className={clsx(
        "border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-14 items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <span className="font-semibold tracking-tight">Prospecta AI</span>
        )}
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft
            className={clsx("transition-transform", collapsed && "rotate-180")}
          />
        </Button>
      </div>

      <nav className="p-3 space-y-2">
        <Button variant="secondary" className="w-full justify-start gap-2">
          <LayoutDashboard size={16} />
          {!collapsed && "Dashboard"}
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-2">
          <Sparkles size={16} />
          {!collapsed && "Generate"}
        </Button>
      </nav>
    </aside>
  );
}
