import { cn } from "@/lib/utils";

interface RouteWaypoint {
  label: string;
  sublabel?: string;
  x: number; // percentage 0-100 within the viewport
  y: number;
  type: "origin" | "destination" | "incident";
}

interface ShipmentRouteMapProps {
  waypoints?: RouteWaypoint[];
  className?: string;
}

// Default: MV Horizon Star route (Panama Canal region)
const DEFAULT_WAYPOINTS: RouteWaypoint[] = [
  { label: "San Francisco", x: 8, y: 34, type: "origin" },
  { label: "New York City", x: 42, y: 28, type: "destination" },
  { label: "Gatun Lake, Panama", sublabel: "8,700 km from origin", x: 33, y: 56, type: "incident" },
];

export function ShipmentRouteMap({
  waypoints = DEFAULT_WAYPOINTS,
  className,
}: ShipmentRouteMapProps) {
  const origin = waypoints.find((w) => w.type === "origin");
  const destination = waypoints.find((w) => w.type === "destination");
  const incident = waypoints.find((w) => w.type === "incident");

  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-[#f0f4f8]", className)}>
      {/* Map SVG — focuses on Atlantic/Americas region */}
      <svg
        viewBox="0 0 700 400"
        className="w-full h-full"
        aria-label="Shipment route map"
      >
        {/* Ocean background */}
        <rect width="700" height="400" fill="#dce8f0" />

        {/* North America */}
        <path
          d="M 40 20 L 160 15 L 200 30 L 220 60 L 210 90 L 190 110 L 170 130 L 150 155 L 130 165 L 110 158 L 85 140 L 70 120 L 55 95 L 45 70 Z"
          fill="#e8edf2"
          stroke="#cdd6e0"
          strokeWidth="1"
        />
        {/* Florida peninsula */}
        <path d="M 155 155 L 165 170 L 155 185 L 148 170 Z" fill="#e8edf2" stroke="#cdd6e0" strokeWidth="0.5" />

        {/* Central America / Caribbean */}
        <path
          d="M 150 165 L 175 175 L 185 190 L 175 205 L 160 200 L 145 185 L 140 175 Z"
          fill="#e8edf2"
          stroke="#cdd6e0"
          strokeWidth="0.8"
        />
        {/* Panama isthmus */}
        <path d="M 168 198 L 195 210 L 200 225 L 185 228 L 170 215 Z" fill="#e8edf2" stroke="#cdd6e0" strokeWidth="0.8" />

        {/* South America */}
        <path
          d="M 155 215 L 210 205 L 240 225 L 255 265 L 250 320 L 235 360 L 210 375 L 185 368 L 165 340 L 158 295 L 155 250 Z"
          fill="#e8edf2"
          stroke="#cdd6e0"
          strokeWidth="1"
        />

        {/* Europe (right side) */}
        <path
          d="M 530 40 L 590 35 L 610 55 L 600 75 L 575 82 L 555 78 L 535 60 Z"
          fill="#e8edf2"
          stroke="#cdd6e0"
          strokeWidth="0.8"
        />

        {/* Africa (partial, right) */}
        <path
          d="M 540 90 L 600 85 L 625 110 L 630 155 L 615 210 L 590 240 L 565 245 L 545 220 L 535 170 L 535 120 Z"
          fill="#e8edf2"
          stroke="#cdd6e0"
          strokeWidth="0.8"
        />

        {/* ── Route paths ── */}
        {origin && destination && (
          <>
            {/* Planned route: blue dashed arc (direct Atlantic route) */}
            <path
              d={`M ${(origin.x / 100) * 700} ${(origin.y / 100) * 400}
                  C ${(origin.x / 100) * 700 + 80} ${(origin.y / 100) * 400 - 60},
                    ${(destination.x / 100) * 700 - 80} ${(destination.y / 100) * 400 - 60},
                    ${(destination.x / 100) * 700} ${(destination.y / 100) * 400}`}
              fill="none"
              stroke="#1b53fe"
              strokeWidth="1.5"
              strokeDasharray="6 4"
              opacity="0.7"
            />
          </>
        )}

        {/* Actual route: origin → incident (red solid) */}
        {origin && incident && (
          <path
            d={`M ${(origin.x / 100) * 700} ${(origin.y / 100) * 400}
                C ${(origin.x / 100) * 700 + 60} ${(origin.y / 100) * 400 + 40},
                  ${(incident.x / 100) * 700 - 40} ${(incident.y / 100) * 400 - 30},
                  ${(incident.x / 100) * 700} ${(incident.y / 100) * 400}`}
            fill="none"
            stroke="#db2424"
            strokeWidth="2"
            opacity="0.85"
          />
        )}

        {/* Waypoint labels + dots */}
        {waypoints.map((wp) => {
          const cx = (wp.x / 100) * 700;
          const cy = (wp.y / 100) * 400;

          return (
            <g key={wp.label}>
              {/* Dot */}
              {wp.type === "incident" ? (
                <>
                  <circle cx={cx} cy={cy} r="6" fill="rgba(219,36,36,0.2)" />
                  <circle cx={cx} cy={cy} r="4" fill="#db2424" />
                </>
              ) : (
                <circle cx={cx} cy={cy} r="5" fill="#1b1b1b" />
              )}

              {/* Label */}
              <text
                x={cx}
                y={cy - 10}
                textAnchor="middle"
                fontSize="9"
                fontFamily="Inter, sans-serif"
                fontWeight="500"
                fill="#1b1b1b"
              >
                {wp.label}
              </text>
              {wp.sublabel && (
                <text
                  x={cx}
                  y={cy - 1}
                  textAnchor="middle"
                  fontSize="7.5"
                  fontFamily="Inter, sans-serif"
                  fill="#db2424"
                  dy="10"
                >
                  {wp.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
