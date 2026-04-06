import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "default" | "ghost" | "outline" | "brand" | "danger" | "warning";
export type ButtonSize = "sm" | "md" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  className,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:opacity-50 disabled:pointer-events-none",
        {
          "bg-brand text-white hover:bg-brand-hover": variant === "default",
          "bg-transparent hover:bg-surface-hover": variant === "ghost",
          "border border-border bg-white hover:bg-surface-hover": variant === "outline",
          "bg-brand/10 text-brand hover:bg-brand/15": variant === "brand",
          "bg-danger/10 text-danger hover:bg-danger/15": variant === "danger",
          "bg-warning/15 text-warning-dark hover:bg-warning/25": variant === "warning",
        },
        {
          "h-10 px-4 text-sm": size === "md",
          "h-8 px-3 text-xs": size === "sm",
          "size-10": size === "icon",
        },
        className
      )}
      {...props}
    />
  );
}
