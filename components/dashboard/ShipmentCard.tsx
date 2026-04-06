import Link from "next/link";
import { SealWarning, MapPin } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { RouteStop, ShipmentRecord } from "@/types/shipping";

// ─── Route pin dot ────────────────────────────────────────────────────────────

function RouteDot({ type }: { type: RouteStop["type"] }) {
  if (type === "incident") {
    return (
      <div className="size-[10px] rounded-full bg-[rgba(219,36,36,0.2)] flex items-center justify-center shrink-0">
        <div className="size-[7.3px] rounded-full bg-danger" />
      </div>
    );
  }
  if (type === "arrival") {
    return <MapPin weight="fill" className="size-[10px] text-black/45 shrink-0" />;
  }
  // departure
  return (
    <div className="size-[10px] rounded-full border-2 border-black/45 bg-white shrink-0" />
  );
}

// ─── Single route stop ────────────────────────────────────────────────────────

function RouteStopCol({ stop }: { stop: RouteStop }) {
  return (
    <div className="flex flex-col gap-0.5 items-start relative z-10 w-[138px]">
      <RouteDot type={stop.type} />
      <span className="text-[10px] text-black/45 leading-6">{stop.label}</span>
      <div className="flex flex-col gap-1">
        <span className="text-[12px] font-medium text-black/88 leading-normal">
          {stop.location}
        </span>
        <span
          className={cn("text-[10px] italic leading-normal", {
            "text-black/45": stop.type === "departure",
            "text-[#faad14]": stop.type === "incident",
            "text-danger": stop.type === "arrival",
          })}
        >
          {stop.datetime}
        </span>
      </div>
    </div>
  );
}

// ─── ShipmentCard ─────────────────────────────────────────────────────────────

interface ShipmentCardProps {
  shipment: ShipmentRecord;
  className?: string;
}

export function ShipmentCard({ shipment, className }: ShipmentCardProps) {
  return (
    <div className={cn("flex flex-col w-full", className)}>
      {/* Header */}
      <div className="bg-white border border-border rounded-t-[10px] flex items-center justify-between p-5 gap-5">
        {/* Left: vessel info */}
        <div className="flex flex-col gap-1 text-sm shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-black leading-6">
              {shipment.imoNumber}
            </span>
            <span className="text-black leading-[21px]">:</span>
            <span className="text-brand-secondary leading-6">{shipment.vesselName}</span>
          </div>
          <p className="text-black leading-6">
            Operating Company: {shipment.operatingCompany}
          </p>
          <p className="text-black leading-6">Cargo Type: {shipment.cargoType}</p>
          <p className="text-black/45 italic leading-6">
            Update : {shipment.updatedAt}
          </p>
        </div>

        {/* Right: route timeline */}
        <div className="relative flex items-start gap-10 shrink-0">
          {/* Dashed connecting line at dot level */}
          <div className="absolute top-[4px] left-2 right-2 h-px border-t border-dashed border-black/20" />

          {shipment.route.map((stop) => (
            <RouteStopCol key={stop.type} stop={stop} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-surface border-x border-b border-border rounded-b-[10px] flex items-center justify-between px-5 py-2.5">
        {shipment.delayText ? (
          <div className="flex items-center gap-1.5 shrink-0">
            <SealWarning weight="duotone" className="size-4 text-danger shrink-0" />
            <p className="text-sm text-black">
              Estimated Delay:{" "}
              <span className="font-semibold italic text-danger">
                {shipment.delayText}
              </span>
            </p>
          </div>
        ) : (
          <span />
        )}
        <Link
          href={shipment.href ?? "#"}
          className="bg-brand/10 text-brand text-xs font-medium px-2.5 py-1 rounded-md hover:bg-brand/15 transition-colors tracking-tight whitespace-nowrap ml-4"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
