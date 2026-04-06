import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "brand" | "danger" | "warning" | "success" | "muted";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "muted",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight",
        {
          "bg-brand/10 text-brand": variant === "brand",
          "bg-danger/10 text-danger": variant === "danger",
          "bg-warning/20 text-warning-dark": variant === "warning",
          "bg-success/15 text-success-dark": variant === "success",
          "bg-surface text-muted": variant === "muted",
        },
        className
      )}
      {...props}
    />
  );
}
