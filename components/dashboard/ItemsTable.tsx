"use client";

import { useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { CargoItem } from "@/types/shipping";

const PAGE_SIZE = 6;

const COLUMNS = [
  { key: "id", label: "Item ID" },
  { key: "description", label: "Description" },
  { key: "vendor", label: "Vendor" },
  { key: "quantity", label: "Quantity", align: "right" },
  { key: "unit", label: "Unit" },
  { key: "weight", label: "Weight" },
  { key: "value", label: "Item Value" },
] as const;

interface ItemsTableProps {
  items: CargoItem[];
}

export function ItemsTable({ items }: ItemsTableProps) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const visible = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-black tracking-tight">Items</h2>
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-white">
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "p-3 text-[10px] font-medium text-muted uppercase tracking-widest whitespace-nowrap",
                      "align" in col && col.align === "right" ? "text-right" : "text-left"
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border last:border-0 hover:bg-surface-hover transition-colors"
                >
                  <td className="p-3 font-medium text-black whitespace-nowrap">
                    {item.id}
                  </td>
                  <td className="p-3 text-black/70">{item.description}</td>
                  <td className="p-3 text-black/70 whitespace-nowrap">{item.vendor}</td>
                  <td className="p-3 text-black/70 text-right">{item.quantity}</td>
                  <td className="p-3 text-black/70">{item.unit}</td>
                  <td className="p-3 text-black/70 whitespace-nowrap">{item.weight}</td>
                  <td className="p-3 text-black/70 whitespace-nowrap">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-end gap-3 p-3 border-t border-border">
          <span className="text-xs text-muted font-medium">Items</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="size-6 flex items-center justify-center rounded border border-border text-muted hover:bg-surface-hover disabled:opacity-40 transition-colors"
              aria-label="Previous page"
            >
              <CaretLeft className="size-3" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={cn(
                  "size-6 flex items-center justify-center rounded text-xs font-medium transition-colors",
                  p === page
                    ? "bg-brand text-white"
                    : "border border-border text-muted hover:bg-surface-hover"
                )}
                aria-label={`Page ${p}`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="size-6 flex items-center justify-center rounded border border-border text-muted hover:bg-surface-hover disabled:opacity-40 transition-colors"
              aria-label="Next page"
            >
              <CaretRight className="size-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
