import Link from "next/link";
import { SealWarning, Warning, Info } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { AlertConfig } from "@/types/shipping";

const SEVERITY_CONFIG = {
  critical: {
    bg: "bg-[#fff2f1]",
    iconBg: "bg-[rgba(219,36,36,0.1)]",
    iconColor: "text-danger",
    ctaClassName:
      "bg-[rgba(219,36,36,0.1)] text-danger hover:bg-[rgba(219,36,36,0.15)]",
  },
  warning: {
    bg: "bg-[rgba(255,192,2,0.08)]",
    iconBg: "bg-[rgba(255,192,2,0.2)]",
    iconColor: "text-[#a07800]",
    ctaClassName:
      "bg-[rgba(255,192,2,0.2)] text-[#a07800] hover:bg-[rgba(255,192,2,0.3)]",
  },
  info: {
    bg: "bg-[rgba(0,13,181,0.04)]",
    iconBg: "bg-[rgba(0,13,181,0.1)]",
    iconColor: "text-brand",
    ctaClassName:
      "bg-[rgba(0,13,181,0.1)] text-brand hover:bg-[rgba(0,13,181,0.15)]",
  },
} as const;

const SEVERITY_ICONS = {
  critical: SealWarning,
  warning: Warning,
  info: Info,
} as const;

interface AlertBannerProps {
  alert: AlertConfig;
  className?: string;
}

export function AlertBanner({ alert, className }: AlertBannerProps) {
  const config = SEVERITY_CONFIG[alert.severity];
  const Icon = SEVERITY_ICONS[alert.severity];

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-lg px-5 py-3.5",
        config.bg,
        className
      )}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div
          className={cn(
            "flex items-center justify-center rounded-full size-[38px] shrink-0",
            config.iconBg
          )}
        >
          <Icon weight="duotone" className={cn("size-5", config.iconColor)} />
        </div>
        <div className="flex flex-col gap-0.5 min-w-0">
          <p className="text-lg font-medium text-black tracking-tight leading-6">
            {alert.title}
          </p>
          <p className="text-sm font-medium text-muted tracking-tight leading-5 truncate">
            {alert.description}
          </p>
        </div>
      </div>

      {alert.href && (
        <Link
          href={alert.href}
          className={cn(
            "shrink-0 ml-4 text-sm font-medium px-2.5 py-1 rounded-md transition-colors tracking-tight whitespace-nowrap",
            config.ctaClassName
          )}
        >
          View All
        </Link>
      )}
    </div>
  );
}
