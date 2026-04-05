"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { VendorRecord } from "@/types/shipping";

interface VendorTableProps {
  vendors: VendorRecord[];
  onNotifyAll?: (selectedIds: string[]) => void;
}

export function VendorTable({ vendors, onNotifyAll }: VendorTableProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [notified, setNotified] = useState<Set<string>>(
    new Set(vendors.filter((v) => v.notified).map((v) => v.id))
  );

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelected((prev) =>
      prev.size === vendors.length ? new Set() : new Set(vendors.map((v) => v.id))
    );
  };

  const handleNotifyAll = () => {
    const ids =
      selected.size > 0 ? Array.from(selected) : vendors.map((v) => v.id);
    setNotified((prev) => new Set([...prev, ...ids]));
    onNotifyAll?.(ids);
  };

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-black tracking-tight">Vendors</h2>
      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-white">
              <th className="w-10 p-3 text-left">
                <input
                  type="checkbox"
                  className="rounded border-border cursor-pointer"
                  checked={selected.size === vendors.length && vendors.length > 0}
                  onChange={toggleAll}
                />
              </th>
              {["Vendor Name", "Contact Person", "Email", "Status"].map(
                (col) => (
                  <th
                    key={col}
                    className="p-3 text-left text-[10px] font-medium text-muted uppercase tracking-widest whitespace-nowrap"
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor) => (
              <tr
                key={vendor.id}
                className="border-b border-border last:border-0 hover:bg-surface transition-colors"
              >
                <td className="p-3">
                  <input
                    type="checkbox"
                    className="rounded border-border cursor-pointer"
                    checked={selected.has(vendor.id)}
                    onChange={() => toggleSelect(vendor.id)}
                  />
                </td>
                <td className="p-3 font-medium text-black">{vendor.name}</td>
                <td className="p-3 text-black/70">{vendor.contactPerson}</td>
                <td className="p-3 text-black/70">{vendor.email}</td>
                <td className="p-3">
                  <span
                    className={cn(
                      "text-xs font-medium",
                      notified.has(vendor.id)
                        ? "text-success"
                        : "text-muted"
                    )}
                  >
                    {notified.has(vendor.id) ? "Notified" : "Not notified"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end p-3 border-t border-border">
          <button
            onClick={handleNotifyAll}
            className="bg-[rgba(0,13,181,0.1)] text-brand text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[rgba(0,13,181,0.15)] transition-colors tracking-tight"
          >
            Notify All Vendors
          </button>
        </div>
      </div>
    </div>
  );
}
