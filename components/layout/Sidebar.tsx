"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CaretDown } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { NavItemConfig, UserProfile } from "@/types/shipping";

interface SidebarProps {
  user: UserProfile;
  navItems: NavItemConfig[];
  className?: string;
}

export function Sidebar({ user, navItems, className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "bg-white border-r border-border flex flex-col gap-5 w-[250px] shrink-0 p-4 h-screen sticky top-0 overflow-y-auto",
        className
      )}
    >
      {/* User profile */}
      <div className="flex items-center gap-4 bg-surface rounded-lg p-2.5">
        <div className="relative size-10 rounded-full shrink-0 overflow-hidden bg-[#e8e8e8]">
          {user.avatarUrl && (
            <Image
              src={user.avatarUrl}
              alt={user.name}
              fill
              className="object-cover"
              sizes="40px"
            />
          )}
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-sm font-medium text-black leading-5 truncate">
            {user.name}
          </span>
          <span className="text-xs font-medium text-[#bfbfbf] leading-5 truncate">
            {user.role}
          </span>
        </div>
        <CaretDown className="size-4 text-[#bfbfbf] shrink-0" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-sm font-medium leading-5 transition-all",
                isActive
                  ? "bg-brand/8 text-black"
                  : "text-black/60 hover:text-black hover:bg-surface-hover"
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand rounded-r-sm" />
              )}
              <span className="size-5 shrink-0 flex items-center justify-center">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
