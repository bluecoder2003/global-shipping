"use client";

import { useState } from "react";
import { CaretDown, CalendarBlank } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

// ─── Internal sub-components ──────────────────────────────────────────────────

function FilterSelect({ label }: { label: string }) {
  return (
    <button className="w-full flex items-center justify-between border border-border rounded-[4px] p-2 text-xs text-black tracking-tight bg-white hover:bg-surface transition-colors">
      <span>{label}</span>
      <CaretDown className="size-[18px] text-muted shrink-0" />
    </button>
  );
}

function DateInput({
  placeholder,
  value,
}: {
  placeholder: string;
  value?: string;
}) {
  return (
    <button className="w-full flex items-center justify-between border border-border rounded-[4px] p-2 text-xs tracking-tight bg-white hover:bg-surface transition-colors">
      <span className={value ? "text-black" : "text-muted"}>
        {value ?? placeholder}
      </span>
      <CalendarBlank weight="duotone" className="size-4 text-muted shrink-0" />
    </button>
  );
}

// ─── FilterPanel ──────────────────────────────────────────────────────────────

interface FilterPanelProps {
  statusOptions?: string[];
  routeOptions?: string[];
  carrierOptions?: string[];
  onApply?: (filters: Record<string, string>) => void;
  onClear?: () => void;
  className?: string;
}

export function FilterPanel({
  statusOptions = ["Emergency"],
  routeOptions = ["Panama Canal"],
  carrierOptions = ["Maersk Line A/S"],
  onApply,
  onClear,
  className,
}: FilterPanelProps) {
  const [dateFrom] = useState("16 Oct");

  return (
    <div
      className={cn(
        "bg-white border border-border rounded-lg p-5 flex flex-col gap-5 w-[240px] shrink-0",
        className
      )}
    >
      <p className="text-base font-medium text-black tracking-tight">
        Add Filters
      </p>

      <div className="flex flex-col gap-4">
        {/* Categorical filters */}
        <div className="flex flex-col gap-2.5">
          {statusOptions.map((label) => (
            <FilterSelect key={label} label={label} />
          ))}
          {routeOptions.map((label) => (
            <FilterSelect key={label} label={label} />
          ))}
          {carrierOptions.map((label) => (
            <FilterSelect key={label} label={label} />
          ))}
        </div>

        {/* Date range */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[10px] font-medium text-black tracking-tight uppercase">
            Delivery Date Range
          </span>
          <div className="flex flex-col gap-1">
            <DateInput value={dateFrom} placeholder="From Date" />
            <DateInput placeholder="Delivery Date" />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2.5">
        <button
          onClick={() => onApply?.({})}
          className="bg-[rgba(0,13,181,0.1)] text-brand text-xs font-medium px-2.5 py-1 rounded-md hover:bg-[rgba(0,13,181,0.15)] transition-colors tracking-tight"
        >
          Apply Filter
        </button>
        <button
          onClick={onClear}
          className="bg-border text-black text-xs font-medium px-2.5 py-1 rounded-md hover:bg-[#ebebeb] transition-colors tracking-tight"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
