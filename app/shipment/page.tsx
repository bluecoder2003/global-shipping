"use client";

import { useState } from "react";
import {
  GridFour,
  ShippingContainer,
  AddressBook,
  AirplaneTilt,
  Waves,
  TrainSimple,
  Plus,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { FilterPanel } from "@/components/dashboard/FilterPanel";
import { TransportTabBar } from "@/components/dashboard/TransportTabBar";
import { ShipmentCard } from "@/components/dashboard/ShipmentCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type {
  NavItemConfig,
  ShipmentRecord,
  TransportMode,
  TransportTabConfig,
  UserProfile,
} from "@/types/shipping";

// ─── Static data ──────────────────────────────────────────────────────────────

const USER: UserProfile = {
  name: "Arvind Gupta",
  role: "Operations Manager",
};

const NAV_ITEMS: NavItemConfig[] = [
  {
    label: "Home",
    href: "/",
    icon: <GridFour weight="duotone" className="size-5" />,
  },
  {
    label: "Shipment",
    href: "/shipment",
    icon: <ShippingContainer weight="duotone" className="size-5" />,
  },
  {
    label: "Vendor",
    href: "/vendor",
    icon: <AddressBook weight="duotone" className="size-5" />,
  },
];

const TRANSPORT_TABS: TransportTabConfig[] = [
  {
    mode: "all",
    label: "All",
    subLabel: "67 vehicles in motion",
    icon: <ShippingContainer weight="duotone" className="size-6" />,
  },
  {
    mode: "air",
    label: "Air",
    subLabel: "20 aircrafts on fly",
    icon: <AirplaneTilt weight="duotone" className="size-6" />,
  },
  {
    mode: "ocean",
    label: "Ocean",
    subLabel: "31 ships on route",
    icon: <Waves weight="duotone" className="size-6" />,
  },
  {
    mode: "rail",
    label: "Rail",
    subLabel: "Currently 16 on track",
    icon: <TrainSimple weight="duotone" className="size-6" />,
  },
];

const SHIPMENTS: ShipmentRecord[] = [
  {
    id: "s1",
    imoNumber: "IMO 9834729",
    vesselName: "MV Horizon Star",
    operatingCompany: "Maersk Line A/S",
    cargoType: "Automotive Parts and Textiles",
    updatedAt: "10 mins ago",
    mode: "ocean",
    priority: "high",
    delayText: "+6 days 21 hours",
    href: "/shipment/9834729",
    route: [
      {
        type: "departure",
        label: "Departure",
        location: "Colón, Panama (Atlantic Entrance)",
        datetime: "12:45 PM, 16 Oct",
      },
      {
        type: "incident",
        label: "Incident",
        location: "Gatun Lake, Panama",
        datetime: "1:45 AM, 1 Nov",
      },
      {
        type: "arrival",
        label: "Arrival",
        location: "Balboa, Panama",
        datetime: "Estimated 9:45 PM, 25 Nov",
      },
    ],
  },
  {
    id: "s2",
    imoNumber: "IMO 9723345",
    vesselName: "MSC Aurora",
    operatingCompany: "Evergreen Marine",
    cargoType: "Electronics & Consumer Goods",
    updatedAt: "15 mins ago",
    mode: "ocean",
    priority: "high",
    delayText: "+4 days 3 hours",
    href: "/shipment/9723345",
    route: [
      {
        type: "departure",
        label: "Departure",
        location: "Singapore",
        datetime: "12:45 PM, 22 Oct",
      },
      {
        type: "incident",
        label: "Incident",
        location: "Port Klang",
        datetime: "1:45 AM, 30 Oct",
      },
      {
        type: "arrival",
        label: "Arrival",
        location: "Dubai, UAE",
        datetime: "Estimated 9:45 PM, 12 Nov",
      },
    ],
  },
  {
    id: "s3",
    imoNumber: "IMO 9612481",
    vesselName: "Ever Given",
    operatingCompany: "Evergreen Marine",
    cargoType: "Industrial Equipment",
    updatedAt: "32 mins ago",
    mode: "ocean",
    priority: "high",
    delayText: "+2 days 9 hours",
    href: "/shipment/9612481",
    route: [
      {
        type: "departure",
        label: "Departure",
        location: "Rotterdam, Netherlands",
        datetime: "08:00 AM, 18 Oct",
      },
      {
        type: "incident",
        label: "Incident",
        location: "Suez Canal, Egypt",
        datetime: "11:30 PM, 28 Oct",
      },
      {
        type: "arrival",
        label: "Arrival",
        location: "Jeddah, Saudi Arabia",
        datetime: "Estimated 6:00 AM, 8 Nov",
      },
    ],
  },
  {
    id: "s4",
    imoNumber: "IMO 9441448",
    vesselName: "CMA CGM Antoine",
    operatingCompany: "CMA CGM Group",
    cargoType: "Pharmaceuticals & Food",
    updatedAt: "1 hour ago",
    mode: "air",
    priority: "normal",
    href: "/shipment/9441448",
    route: [
      {
        type: "departure",
        label: "Departure",
        location: "Shanghai Pudong, China",
        datetime: "09:15 AM, 20 Oct",
      },
      {
        type: "incident",
        label: "Incident",
        location: "Hong Kong Int'l",
        datetime: "2:00 PM, 21 Oct",
      },
      {
        type: "arrival",
        label: "Arrival",
        location: "Los Angeles, USA",
        datetime: "Estimated 4:30 PM, 22 Oct",
      },
    ],
  },
  {
    id: "s5",
    imoNumber: "IMO 9299279",
    vesselName: "Cosco Shipping",
    operatingCompany: "COSCO Shipping Lines",
    cargoType: "Steel & Raw Materials",
    updatedAt: "2 hours ago",
    mode: "rail",
    priority: "normal",
    href: "/shipment/9299279",
    route: [
      {
        type: "departure",
        label: "Departure",
        location: "Chengdu, China",
        datetime: "07:00 AM, 15 Oct",
      },
      {
        type: "incident",
        label: "Incident",
        location: "Khorgos, Kazakhstan",
        datetime: "3:45 PM, 22 Oct",
      },
      {
        type: "arrival",
        label: "Arrival",
        location: "Hamburg, Germany",
        datetime: "Estimated 11:00 AM, 5 Nov",
      },
    ],
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ShipmentPage() {
  const [activeMode, setActiveMode] = useState<TransportMode>("ocean");
  const [query, setQuery] = useState("");

  const visibleShipments = SHIPMENTS.filter((s) => {
    const matchesMode = activeMode === "all" || s.mode === activeMode;
    const q = query.toLowerCase();
    const matchesQuery =
      q === "" ||
      s.imoNumber.toLowerCase().includes(q) ||
      s.vesselName.toLowerCase().includes(q) ||
      s.operatingCompany.toLowerCase().includes(q);
    return matchesMode && matchesQuery;
  });

  const highPriority = visibleShipments.filter((s) => s.priority === "high");
  const normal = visibleShipments.filter((s) => s.priority === "normal");

  return (
    <DashboardLayout
      user={USER}
      navItems={NAV_ITEMS}
      notificationCount={3}
      messageCount={1}
    >
      <div className="flex flex-col gap-8">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-black tracking-tight">
            Shipment
          </h1>
          <Button>
            <Plus className="size-4 mr-1.5" />
            Add Shipment
          </Button>
        </div>

        {/* Two-column layout */}
        <div className="flex items-start gap-5">
          <FilterPanel />

          {/* Main content panel */}
          <div className="bg-white border border-border rounded-lg flex flex-col gap-5 p-5 flex-1 min-w-0">
            {/* Transport mode tabs */}
            <TransportTabBar
              tabs={TRANSPORT_TABS}
              activeMode={activeMode}
              onSelect={setActiveMode}
            />

            {/* Inner search */}
            <div className="bg-surface rounded-lg p-2.5">
              <Input
                prefix={<MagnifyingGlass className="size-4" />}
                suffix="⌘/"
                placeholder="Search ship id, location, company, operating company"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {/* High priority cases */}
            {highPriority.length > 0 && (
              <div className="flex flex-col gap-2.5">
                <div>
                  <Badge
                    variant="danger"
                    className="rounded-full px-3 py-1.5 text-[10px] uppercase tracking-tight"
                  >
                    High Priority Cases
                  </Badge>
                </div>
                {highPriority.map((s) => (
                  <ShipmentCard key={s.id} shipment={s} />
                ))}
              </div>
            )}

            {/* Normal priority cases */}
            {normal.length > 0 && (
              <div className="flex flex-col gap-2.5">
                {normal.map((s) => (
                  <ShipmentCard key={s.id} shipment={s} />
                ))}
              </div>
            )}

            {visibleShipments.length === 0 && (
              <p className="text-sm text-muted text-center py-8">
                No shipments match the current filters.
              </p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
