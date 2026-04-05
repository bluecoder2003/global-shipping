import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import type { NavItemConfig, UserProfile } from "@/types/shipping";

interface DashboardLayoutProps {
  children: ReactNode;
  user: UserProfile;
  navItems: NavItemConfig[];
  notificationCount?: number;
  messageCount?: number;
}

export function DashboardLayout({
  children,
  user,
  navItems,
  notificationCount,
  messageCount,
}: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar user={user} navItems={navItems} />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar
          notificationCount={notificationCount}
          messageCount={messageCount}
        />
        <main className="flex-1 bg-surface overflow-auto p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
