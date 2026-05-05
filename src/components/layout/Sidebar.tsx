"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Receipt,
  User,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";

const sidebarNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Expenses",
    href: "/expenses",
    icon: Receipt,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function Sidebar({
  closeSidebar,
}: {
  closeSidebar?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col h-full w-64 border-r border-border/40 bg-background p-4">

      {/* 🔥 LOGO / TITLE */}
      <div className="mb-6 px-2">
        <h2 className="text-lg font-semibold">Menu</h2>
      </div>

      {/* 🔥 NAV ITEMS */}
      <nav className="flex flex-col gap-1">
        {sidebarNavItems.map((item) => {
          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => closeSidebar?.()} // ✅ CLOSE ON MOBILE
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              {/* 🔥 ACTIVE BG ANIMATION */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-secondary"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              <item.icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* 🔥 OPTIONAL FOOTER */}
      <div className="mt-auto pt-6 text-xs text-muted-foreground px-2">
        ExpenseX © {new Date().getFullYear()}
      </div>
    </aside>
  );
}