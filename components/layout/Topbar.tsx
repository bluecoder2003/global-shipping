"use client";

import { BellRinging, ChatDots, Funnel, MagnifyingGlass } from "@phosphor-icons/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onSearch?: (query: string) => void;
  onFilter?: () => void;
  notificationCount?: number;
  messageCount?: number;
  className?: string;
}

export function Topbar({
  onSearch,
  onFilter,
  notificationCount = 0,
  messageCount = 0,
  className,
}: TopbarProps) {
  return (
    <header
      className={cn(
        "bg-white border-b border-border flex items-center justify-between px-10 h-[76px] shrink-0 sticky top-0 z-10",
        className
      )}
    >
      {/* Search + filter */}
      <div className="flex items-center gap-2.5">
        <Input
          prefix={<MagnifyingGlass className="size-4" />}
          suffix="⌘/"
          placeholder="Search shipments"
          onChange={(e) => onSearch?.(e.target.value)}
          wrapperClassName="w-[283px]"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={onFilter}
          aria-label="Filter"
        >
          <Funnel weight="duotone" className="size-5 text-muted" />
        </Button>
      </div>

      {/* Action icons */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <BellRinging weight="duotone" className="size-5 text-muted" />
          {notificationCount > 0 && (
            <span className="absolute top-[10px] right-[10px] size-1.5 bg-danger rounded-full" />
          )}
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="relative"
          aria-label="Messages"
        >
          <ChatDots weight="duotone" className="size-5 text-muted" />
          {messageCount > 0 && (
            <span className="absolute top-[10px] right-[10px] size-1.5 bg-danger rounded-full" />
          )}
        </Button>
      </div>
    </header>
  );
}
