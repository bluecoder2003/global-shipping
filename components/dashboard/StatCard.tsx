import { ReactNode } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  href?: string;
  /** Tailwind class for the icon circle background */
  iconBgClassName?: string;
  /** Tailwind class for the icon color */
  iconColorClassName?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  icon,
  href = "#",
  iconBgClassName = "bg-brand/10",
  iconColorClassName = "text-brand",
  className,
}: StatCardProps) {
  return (
    <Card className={cn("flex flex-col justify-between p-5 h-[194px] hover:shadow-card-hover transition-shadow", className)}>
      {/* Icon */}
      <div
        className={cn(
          "flex items-center justify-center rounded-full size-[50px] shrink-0",
          iconBgClassName
        )}
      >
        <span className={cn("size-[23px] flex items-center justify-center", iconColorClassName)}>
          {icon}
        </span>
      </div>

      {/* Value + CTA */}
      <div className="flex items-end gap-1 w-full">
        <div className="flex flex-col gap-2.5 flex-1 min-w-0">
          <p className="text-sm font-medium text-muted leading-5 tracking-tight">
            {label}
          </p>
          <p className="text-[42px] font-medium text-black leading-none tracking-tight">
            {value}
          </p>
        </div>
        <Link
          href={href}
          className="shrink-0 bg-brand/10 text-brand text-sm font-medium px-2.5 py-1 rounded-md hover:bg-brand/15 transition-colors tracking-tight"
        >
          View All
        </Link>
      </div>
    </Card>
  );
}
