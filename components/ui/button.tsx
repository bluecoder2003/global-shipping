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
          "bg-brand text-white hover:bg-[#0009a0]": variant === "default",
          "bg-transparent hover:bg-surface": variant === "ghost",
          "border border-border bg-white hover:bg-surface": variant === "outline",
          "bg-[rgba(0,13,181,0.1)] text-brand hover:bg-[rgba(0,13,181,0.15)]":
            variant === "brand",
          "bg-[rgba(219,36,36,0.1)] text-danger hover:bg-[rgba(219,36,36,0.15)]":
            variant === "danger",
          "bg-[rgba(255,192,2,0.15)] text-[#a07800] hover:bg-[rgba(255,192,2,0.25)]":
            variant === "warning",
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
