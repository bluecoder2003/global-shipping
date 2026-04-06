import * as React from "react";
import { cn } from "@/lib/utils";

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  wrapperClassName?: string;
};

export function Input({
  className,
  prefix,
  suffix,
  wrapperClassName,
  ...props
}: InputProps) {
  if (prefix || suffix) {
    return (
      <div
        className={cn(
          "flex items-center gap-2.5 border border-border rounded-md px-3 h-10 bg-white focus-within:border-brand/40 focus-within:shadow-[0_0_0_3px_rgba(0,13,181,0.06)] transition-all",
          wrapperClassName
        )}
      >
        {prefix && (
          <span className="text-muted shrink-0 flex items-center">{prefix}</span>
        )}
        <input
          className={cn(
            "flex-1 outline-none text-sm bg-transparent placeholder:text-black/25 min-w-0",
            className
          )}
          {...props}
        />
        {suffix && (
          <span className="text-black/20 shrink-0 text-sm font-mono leading-none">
            {suffix}
          </span>
        )}
      </div>
    );
  }

  return (
    <input
      className={cn(
        "flex h-10 w-full border border-border rounded-md px-3 text-sm bg-white outline-none placeholder:text-black/25 focus:border-brand/40 focus:shadow-[0_0_0_3px_rgba(0,13,181,0.06)] transition-all",
        className
      )}
      {...props}
    />
  );
}
