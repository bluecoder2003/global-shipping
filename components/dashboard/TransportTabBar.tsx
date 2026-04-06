"use client";

import { cn } from "@/lib/utils";
import type { TransportMode, TransportTabConfig } from "@/types/shipping";

interface TransportTabBarProps {
  tabs: TransportTabConfig[];
  activeMode: TransportMode;
  onSelect: (mode: TransportMode) => void;
}

export function TransportTabBar({
  tabs,
  activeMode,
  onSelect,
}: TransportTabBarProps) {
  return (
    <div className="grid grid-cols-4 gap-2.5">
      {tabs.map((tab) => {
        const isActive = activeMode === tab.mode;
        return (
          <button
            key={tab.mode}
            onClick={() => onSelect(tab.mode)}
            className={cn(
              "flex items-center justify-between p-4 rounded-lg text-left transition-all border",
              isActive
                ? "bg-brand/5 border-brand-secondary border-[1.5px] shadow-card"
                : "bg-surface border-border hover:bg-surface-hover hover:border-black/15"
            )}
          >
            <span className="size-7 flex items-center justify-center text-muted shrink-0">
              {tab.icon}
            </span>
            <div className="flex flex-col gap-1 flex-1 items-start ml-0">
              <span className="text-base font-medium text-black tracking-tight leading-normal">
                {tab.label}
              </span>
              <span className="text-sm font-medium text-muted tracking-tight leading-[1.5]">
                {tab.subLabel}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
