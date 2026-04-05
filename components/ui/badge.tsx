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
        "inline-flex items-center rounded px-2.5 py-0.5 text-xs font-medium tracking-tight",
        {
          "bg-[rgba(0,13,181,0.1)] text-brand": variant === "brand",
          "bg-[rgba(219,36,36,0.1)] text-danger": variant === "danger",
          "bg-[rgba(255,192,2,0.2)] text-[#a07800]": variant === "warning",
          "bg-[rgba(77,161,3,0.2)] text-[#3a7a02]": variant === "success",
          "bg-surface text-muted": variant === "muted",
        },
        className
      )}
      {...props}
    />
  );
}
