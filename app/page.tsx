"use client"
import {
  GridFour,
  ShippingContainer,
  AddressBook,
  TruckTrailer,
  Package,
  ArrowUpRight,
  Path,
} from "@phosphor-icons/react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AlertBanner } from "@/components/dashboard/AlertBanner";
import { StatCard } from "@/components/dashboard/StatCard";
import { MapView } from "@/components/dashboard/MapView";
import type {
  AlertConfig,
  MapPin,
  NavItemConfig,
  StatCardConfig,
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

const ALERTS: AlertConfig[] = [
  {
    id: "alert-1",
    severity: "critical",
    title: "5 critical disruptions detected across routes",
    description:
      "Delays reported near Panama Canal and two European ports. Review impacted shipments to initiate response.",
    href: "/shipment?filter=disrupted",
  },
];

const STATS: StatCardConfig[] = [
  {
    id: "stat-late",
    label: "Shipments running late",
    value: 5,
    icon: <TruckTrailer weight="duotone" className="size-[23px]" />,
    href: "/shipment?filter=late",
  },
  {
    id: "stat-delivery",
    label: "Out for delivery",
    value: 3,
    icon: <Package weight="duotone" className="size-[23px]" />,
    href: "/shipment?filter=out-for-delivery",
  },
  {
    id: "stat-early",
    label: "Shipments running early",
    value: 8,
    icon: <ArrowUpRight weight="duotone" className="size-[23px]" />,
    href: "/shipment?filter=early",
  },
  {
    id: "stat-active",
    label: "Active Shipments",
    value: 20,
    icon: <Path weight="duotone" className="size-[23px]" />,
    href: "/shipment?filter=active",
  },
];

const MAP_PINS: MapPin[] = [
  { id: "p1", lat: 50, lng: -5, status: "running-late" },
  { id: "p2", lat: 48, lng: 2, status: "on-time" },
  { id: "p3", lat: 35, lng: 25, status: "running-early" },
  { id: "p4", lat: 22, lng: 114, status: "running-early" },
  { id: "p5", lat: 1, lng: 104, status: "on-time" },
  { id: "p6", lat: 40, lng: -74, status: "running-late" },
  { id: "p7", lat: 34, lng: -118, status: "running-early" },
  { id: "p8", lat: -23, lng: -46, status: "emergency" },
  { id: "p9", lat: -34, lng: 151, status: "on-time" },
  { id: "p10", lat: 55, lng: 37, status: "running-late" },
  { id: "p11", lat: 31, lng: 121, status: "running-early" },
  { id: "p12", lat: 25, lng: 55, status: "running-late" },
  { id: "p13", lat: 14, lng: -17, status: "on-time" },
  { id: "p14", lat: -4, lng: 15, status: "emergency" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <DashboardLayout
      user={USER}
      navItems={NAV_ITEMS}
      notificationCount={3}
      messageCount={1}
    >
      <div className="flex flex-col gap-6">
        {/* Greeting */}
        <div className="flex flex-col gap-2.5">
          <h1 className="text-[28px] font-medium text-black tracking-tight leading-none">
            Hello, {USER.name}
          </h1>
          <p className="text-lg font-normal text-muted tracking-tight leading-relaxed">
            Here&apos;s the current status for today
          </p>
        </div>

        {/* Alerts */}
        <div className="flex flex-col gap-5">
          {ALERTS.map((alert) => (
            <AlertBanner key={alert.id} alert={alert} />
          ))}

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <StatCard
                key={stat.id}
                label={stat.label}
                value={stat.value}
                icon={stat.icon}
                href={stat.href}
                iconBgClassName={stat.iconBgClassName}
              />
            ))}
          </div>
        </div>

        {/* Map */}
        <MapView pins={MAP_PINS} className="h-[406px]" />
      </div>
    </DashboardLayout>
  );
}
