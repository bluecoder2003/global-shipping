"use client";

import { ArrowClockwise, CalendarBlank } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { RouteStage, TimelineStopItem } from "@/types/shipping";

// ─── Stop dot ─────────────────────────────────────────────────────────────────

function StopDot({
  type,
  isDelayed,
  isCompleted,
}: {
  type: TimelineStopItem["type"];
  isDelayed?: boolean;
  isCompleted?: boolean;
}) {
  const base = "size-3 rounded-full shrink-0 z-10 relative";

  if (type === "departure") {
    return (
      <div
        className={cn(base, "ring-2 ring-brand-secondary/30")}
        style={{ backgroundColor: "#1b53fe" }}
      />
    );
  }
  if (type === "incident") {
    return (
      <div className={cn(base, "ring-2 ring-danger/30 bg-danger")} />
    );
  }
  if (type === "arrival") {
    return (
      <div
        className={cn(
          base,
          isDelayed
            ? "ring-2 ring-warning/30 bg-warning"
            : "border-2 border-muted bg-white"
        )}
      />
    );
  }
  // stop
  return (
    <div
      className={cn(
        base,
        "bg-white border-2",
        isDelayed ? "border-warning" : isCompleted ? "border-brand-secondary" : "border-black/20"
      )}
    />
  );
}

// ─── RouteTimeline ────────────────────────────────────────────────────────────

interface RouteTimelineProps {
  stages: RouteStage[];
  stops: TimelineStopItem[];
  progressPercent?: number;
  daysLeft?: number;
  onRefresh?: () => void;
}

export function RouteTimeline({
  stages,
  stops,
  progressPercent = 55,
  daysLeft = 6,
  onRefresh,
}: RouteTimelineProps) {
  const completedWidth = Math.min(progressPercent * 0.7, 70);
  const incidentWidth = Math.min(progressPercent * 0.3, 15);

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="font-semibold text-base text-black tracking-tight">Status</p>
        <button
          onClick={onRefresh}
          className="flex items-center gap-1 bg-[rgba(0,13,181,0.1)] text-brand text-xs font-medium px-2.5 py-1 rounded-md hover:bg-[rgba(0,13,181,0.15)] transition-colors tracking-tight"
        >
          <ArrowClockwise className="size-3" />
          Refresh
        </button>
      </div>

      {/* Progress bar */}
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between">
          {stages.map((stage, i) => (
            <span
              key={i}
              className="text-[10px] text-muted font-medium tracking-tight"
            >
              {stage.name}
            </span>
          ))}
        </div>
        <div className="relative h-2 bg-border rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-brand-secondary rounded-l-full"
            style={{ width: `${completedWidth}%` }}
          />
          <div
            className="absolute inset-y-0 bg-danger"
            style={{ left: `${completedWidth}%`, width: `${incidentWidth}%` }}
          />
        </div>
        <p className="text-[10px] text-muted text-right font-medium tracking-tight">
          {daysLeft} Days Left
        </p>
      </div>

      {/* Vertical timeline */}
      <div className="relative flex flex-col">
        {/* Dashed connector */}
        <div className="absolute left-[5px] top-4 bottom-4 w-px border-l border-dashed border-black/15" />

        {stops.map((stop) => {
          if (stop.type === "arrival") {
            return (
              <div key={stop.id} className="relative flex items-start gap-3 py-2">
                <StopDot type={stop.type} isDelayed={stop.isDelayed} />
                <div
                  className={cn(
                    "flex-1 border rounded-lg p-3 flex flex-col gap-1",
                    stop.isDelayed
                      ? "border-warning/40 bg-[rgba(255,192,2,0.04)]"
                      : "border-border"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span
                      className={cn(
                        "text-xs font-medium",
                        stop.isDelayed ? "text-warning" : "text-muted"
                      )}
                    >
                      {stop.label}
                    </span>
                    <div
                      className="flex items-center gap-1 text-[10px]"
                      style={{ color: stop.isDelayed ? "#faad14" : "rgba(0,0,0,0.45)" }}
                    >
                      <CalendarBlank className="size-3" />
                      <span className="whitespace-nowrap">{stop.datetime}</span>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-black">{stop.location}</p>
                  {stop.delayText && (
                    <p className="text-xs text-muted">
                      Delay:{" "}
                      <span className="font-semibold italic text-danger">
                        {stop.delayText}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            );
          }

          const timeColor =
            stop.type === "incident"
              ? "#db2424"
              : stop.isDelayed
              ? "#faad14"
              : "rgba(0,0,0,0.45)";

          return (
            <div key={stop.id} className="relative flex items-start gap-3 py-2">
              <StopDot
                type={stop.type}
                isDelayed={stop.isDelayed}
                isCompleted={stop.isCompleted}
              />
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={cn(
                      "text-xs font-medium",
                      stop.type === "incident"
                        ? "text-danger"
                        : stop.isDelayed
                        ? "text-[#faad14]"
                        : "text-muted"
                    )}
                  >
                    {stop.label}
                  </span>
                  <div
                    className="flex items-center gap-1 text-[10px] whitespace-nowrap"
                    style={{ color: timeColor }}
                  >
                    <CalendarBlank className="size-3 shrink-0" />
                    <span>{stop.datetime}</span>
                  </div>
                </div>
                <p className="text-sm text-black">{stop.location}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
