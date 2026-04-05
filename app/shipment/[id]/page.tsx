"use client";

import Link from "next/link";
import {
  GridFour,
  ShippingContainer,
  AddressBook,
  ArrowLeft,
  Phone,
  ShareNetwork,
} from "@phosphor-icons/react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ShipmentMetaBar } from "@/components/dashboard/ShipmentMetaBar";
import { RouteTimeline } from "@/components/dashboard/RouteTimeline";
import { ShipmentRouteMap } from "@/components/dashboard/ShipmentRouteMap";
import { VendorTable } from "@/components/dashboard/VendorTable";
import { ItemsTable } from "@/components/dashboard/ItemsTable";
import type {
  CargoItem,
  NavItemConfig,
  RouteStage,
  ShipmentMeta,
  TimelineStopItem,
  UserProfile,
  VendorRecord,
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

const META_FIELDS: ShipmentMeta[] = [
  { label: "Shipment ID", value: "IMO 9834729" },
  { label: "Ship Name", value: "MV Horizon Star" },
  { label: "Operating Company", value: "Maersk Line A/S" },
  { label: "Total Containers", value: "142" },
  { label: "Total Items", value: "~2,850" },
];

const STAGES: RouteStage[] = [
  { name: "Colón" },
  { name: "Gatun Locks" },
  { name: "Gatun Lake" },
  { name: "Balboa" },
];

const TIMELINE_STOPS: TimelineStopItem[] = [
  {
    id: "t1",
    type: "departure",
    label: "Departure",
    location: "Colón, Panama (Atlantic Entrance)",
    datetime: "16 Oct 2025, 12:45",
    isCompleted: true,
  },
  {
    id: "t2",
    type: "stop",
    label: "Stop",
    location: "Cristóbal Anchorage",
    datetime: "19 Oct 2025, 12:25",
    isCompleted: true,
  },
  {
    id: "t3",
    type: "incident",
    label: "Incident",
    location: "Gatun Lake, Panama",
    datetime: "1 Nov 2025, 1:45",
  },
  {
    id: "t4",
    type: "stop",
    label: "Stop",
    location: "Pedro Miguel Locks",
    datetime: "5 Nov 2025, 12:45",
    isDelayed: true,
  },
  {
    id: "t5",
    type: "arrival",
    label: "Arrival",
    location: "Balboa, Panama",
    datetime: "25 Nov 2025, 9:45",
    isDelayed: true,
    delayText: "+6 days 21 hours",
  },
];

const VENDORS: VendorRecord[] = [
  { id: "v1", name: "Delphi Automotive", contactPerson: "Rajesh Verma", email: "rajesh@delphi.com", notified: false },
  { id: "v2", name: "Lucas India", contactPerson: "Ananya Menon", email: "ananya@lucas.in", notified: false },
  { id: "v3", name: "Bosch Ltd.", contactPerson: "Rohan Sharma", email: "rohan@bosch.com", notified: false },
  { id: "v4", name: "Rane TRW Steering Systems", contactPerson: "Meera Iyer", email: "meera@rane.com", notified: false },
  { id: "v5", name: "Sundaram Clayton", contactPerson: "Devraj Patel", email: "devraj@sclayton.com", notified: false },
  { id: "v6", name: "Varroc Engineering", contactPerson: "Ishaan Tiwari", email: "ishaan@varroc.com", notified: false },
];

const ITEMS: CargoItem[] = [
  { id: "ITM-2049", description: "Automotive Gear Assembly", vendor: "Delphi Automotive", quantity: 240, unit: "pcs", weight: "1.2 tons", value: "₹14.2 L (~$17K)" },
  { id: "ITM-2050", description: "Steering Column Set", vendor: "Lucas India", quantity: 120, unit: "pcs", weight: "0.9 tons", value: "₹10.1 L (~$12K)" },
  { id: "ITM-2051", description: "Brake Pad Kit", vendor: "Bosch Ltd.", quantity: 450, unit: "pcs", weight: "1.6 tons", value: "₹18.5 L (~$22K)" },
  { id: "ITM-2052", description: "Transmission Housing", vendor: "Rane TRW", quantity: 180, unit: "pcs", weight: "1.8 tons", value: "₹21.6 L (~$26K)" },
  { id: "ITM-2053", description: "Clutch Plate Assembly", vendor: "Sundaram Clayton", quantity: 95, unit: "pcs", weight: "0.7 tons", value: "₹9.8 L (~$12K)" },
  { id: "ITM-2054", description: "Crankshaft Bearings", vendor: "Varroc Engineering", quantity: 320, unit: "pcs", weight: "1.4 tons", value: "₹15.3 L (~$18K)" },
  { id: "ITM-2055", description: "Exhaust Manifold", vendor: "Bosch Ltd.", quantity: 60, unit: "pcs", weight: "0.8 tons", value: "₹8.2 L (~$10K)" },
  { id: "ITM-2056", description: "Fuel Injector Set", vendor: "Delphi Automotive", quantity: 200, unit: "pcs", weight: "0.5 tons", value: "₹12.4 L (~$15K)" },
  { id: "ITM-2057", description: "Drive Shaft Assembly", vendor: "Rane TRW", quantity: 90, unit: "pcs", weight: "1.1 tons", value: "₹17.0 L (~$20K)" },
  { id: "ITM-2058", description: "Coolant Pump", vendor: "Varroc Engineering", quantity: 140, unit: "pcs", weight: "0.6 tons", value: "₹6.9 L (~$8K)" },
  { id: "ITM-2059", description: "ABS Sensor Module", vendor: "Bosch Ltd.", quantity: 300, unit: "pcs", weight: "0.3 tons", value: "₹22.1 L (~$27K)" },
  { id: "ITM-2060", description: "Power Steering Pump", vendor: "Lucas India", quantity: 75, unit: "pcs", weight: "0.9 tons", value: "₹11.3 L (~$14K)" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ShipmentDetailPage() {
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
          <div className="flex items-center gap-3">
            <Link
              href="/shipment"
              className="flex items-center justify-center size-8 rounded-lg border border-border hover:bg-border transition-colors"
              aria-label="Back to shipments"
            >
              <ArrowLeft className="size-4 text-muted" />
            </Link>
            <h1 className="text-2xl font-semibold text-black tracking-tight">
              Shipment Detail
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 border border-border rounded-lg px-4 py-2 text-sm font-medium text-black hover:bg-surface transition-colors">
              <Phone className="size-4" />
              Contact Ship
            </button>
            <button className="flex items-center gap-2 bg-brand text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-[#0009a0] transition-colors">
              <ShareNetwork className="size-4" />
              Share Details
            </button>
          </div>
        </div>

        {/* Meta bar */}
        <ShipmentMetaBar fields={META_FIELDS} />

        {/* Route status + map */}
        <div className="grid grid-cols-[420px_1fr] gap-5">
          <div className="bg-white border border-border rounded-lg p-5">
            <RouteTimeline
              stages={STAGES}
              stops={TIMELINE_STOPS}
              progressPercent={60}
              daysLeft={6}
            />
          </div>
          <ShipmentRouteMap className="min-h-[320px]" />
        </div>

        {/* Vendors */}
        <VendorTable vendors={VENDORS} />

        {/* Items */}
        <ItemsTable items={ITEMS} />
      </div>
    </DashboardLayout>
  );
}
