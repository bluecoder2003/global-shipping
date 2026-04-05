"use client";

import { useState } from "react";
import { Plus, Minus, MapTrifold } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { MapPin, ShipmentStatus } from "@/types/shipping";

const STATUS_CONFIG: Record<
  ShipmentStatus,
  { outer: string; inner: string; label: string }
> = {
  "running-late": {
    outer: "rgba(255,192,2,0.2)",
    inner: "#ffc002",
    label: "Running Late",
  },
  "on-time": {
    outer: "rgba(77,161,3,0.2)",
    inner: "#4da103",
    label: "On Time",
  },
  "running-early": {
    outer: "rgba(27,83,254,0.2)",
    inner: "#1b53fe",
    label: "Running Early",
  },
  emergency: {
    outer: "rgba(219,36,36,0.2)",
    inner: "#db2424",
    label: "Emergency",
  },
};

/**
 * Converts geographic coordinates to percentage-based position on a
 * standard equirectangular world map image (left=-180°, right=180°, top=90°, bottom=-90°).
 */
function latLngToPercent(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return { x, y };
}

interface MapViewProps {
  pins?: MapPin[];
  className?: string;
}

export function MapView({ pins = [], className }: MapViewProps) {
  const [zoom, setZoom] = useState(1);

  return (
    <div className={cn("bg-white rounded-lg relative overflow-hidden", className)}>
      {/* Legend */}
      <div className="absolute top-4 left-5 z-10 flex items-center gap-4 flex-wrap">
        {Object.entries(STATUS_CONFIG).map(([status, { inner, label }]) => (
          <div key={status} className="flex items-center gap-2">
            <div
              className="size-[15px] rounded-[3px] shrink-0"
              style={{ backgroundColor: inner }}
            />
            <span className="text-xs font-medium text-black tracking-tight whitespace-nowrap">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Map canvas */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: 406 }}
      >
        {/* World map background */}
        <div
          className="absolute inset-0 transition-transform duration-300 origin-center"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* SVG world map outline */}
          <svg
            viewBox="0 0 1000 500"
            className="w-full h-full"
            aria-hidden="true"
          >
            {/* Simplified continent outlines for visual context */}
            {/* North America */}
            <path
              d="M 120 80 L 220 70 L 260 90 L 280 130 L 260 160 L 240 180 L 200 200 L 180 220 L 160 240 L 140 230 L 120 200 L 100 180 L 90 150 L 100 120 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
            {/* South America */}
            <path
              d="M 200 240 L 240 230 L 260 260 L 270 300 L 260 340 L 240 370 L 220 380 L 200 370 L 180 340 L 175 300 L 185 260 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
            {/* Europe */}
            <path
              d="M 420 80 L 500 75 L 520 90 L 510 110 L 490 120 L 470 125 L 450 120 L 430 110 L 415 95 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
            {/* Africa */}
            <path
              d="M 430 130 L 500 125 L 530 150 L 540 200 L 530 260 L 500 300 L 470 310 L 440 290 L 420 240 L 415 190 L 420 150 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
            {/* Asia */}
            <path
              d="M 510 75 L 700 65 L 780 80 L 800 110 L 780 140 L 740 155 L 700 160 L 650 150 L 600 155 L 560 145 L 530 130 L 515 110 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
            {/* Australia */}
            <path
              d="M 720 280 L 800 270 L 840 290 L 850 330 L 820 360 L 780 365 L 740 350 L 710 320 L 710 295 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
            {/* Greenland */}
            <path
              d="M 290 40 L 350 35 L 370 55 L 360 75 L 330 80 L 300 70 L 285 55 Z"
              fill="#e8edf2"
              stroke="#d0d8e4"
              strokeWidth="1"
            />
          </svg>

          {/* Pins */}
          {pins.map((pin) => {
            const { x, y } = latLngToPercent(pin.lat, pin.lng);
            const config = STATUS_CONFIG[pin.status];
            return (
              <div
                key={pin.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                style={{ left: `${x}%`, top: `${y}%` }}
                title={pin.label ?? pin.status}
              >
                <div
                  className="size-[10.5px] rounded-full flex items-center justify-center"
                  style={{ backgroundColor: config.outer }}
                >
                  <div
                    className="size-[7.7px] rounded-full"
                    style={{ backgroundColor: config.inner }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Zoom + map controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-10">
        <div className="bg-white rounded-lg shadow-[7px_9px_20px_3px_rgba(112,144,176,0.18)] flex flex-col overflow-hidden">
          <button
            onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
            className="size-8 flex items-center justify-center hover:bg-surface transition-colors"
            aria-label="Zoom in"
          >
            <Plus className="size-4 text-muted" />
          </button>
          <div className="h-px bg-border" />
          <button
            onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))}
            className="size-8 flex items-center justify-center hover:bg-surface transition-colors"
            aria-label="Zoom out"
          >
            <Minus className="size-4 text-muted" />
          </button>
        </div>
        <button
          className="bg-white rounded-lg shadow-[7px_9px_20px_3px_rgba(112,144,176,0.18)] size-8 flex items-center justify-center hover:bg-surface transition-colors"
          aria-label="Reset map view"
          onClick={() => setZoom(1)}
        >
          <MapTrifold weight="duotone" className="size-4 text-muted" />
        </button>
      </div>
    </div>
  );
}
