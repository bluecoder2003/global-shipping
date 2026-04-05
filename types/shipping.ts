import type { ReactNode } from "react";

export type ShipmentStatus = "on-time" | "running-late" | "running-early" | "emergency";

export type TransportMode = "all" | "air" | "ocean" | "rail";

export interface UserProfile {
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface NavItemConfig {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface StatCardConfig {
  id: string;
  label: string;
  value: number | string;
  icon: ReactNode;
  iconBgClassName?: string;
  href?: string;
}

export interface AlertConfig {
  id: string;
  title: string;
  description: string;
  severity: "critical" | "warning" | "info";
  href?: string;
}

export interface MapPin {
  id: string;
  lat: number;
  lng: number;
  status: ShipmentStatus;
  label?: string;
}

export interface RouteStop {
  type: "departure" | "incident" | "arrival";
  label: string;
  location: string;
  datetime: string;
}

export interface ShipmentRecord {
  id: string;
  imoNumber: string;
  vesselName: string;
  operatingCompany: string;
  cargoType: string;
  updatedAt: string;
  mode: Exclude<TransportMode, "all">;
  priority: "high" | "normal";
  delayText?: string;
  href?: string;
  route: RouteStop[];
}

export interface TransportTabConfig {
  mode: TransportMode;
  label: string;
  subLabel: string;
  icon: ReactNode;
}

// ─── Shipment detail types ────────────────────────────────────────────────────

export interface ShipmentMeta {
  label: string;
  value: string;
}

export interface RouteStage {
  name: string;
}

export interface TimelineStopItem {
  id: string;
  type: "departure" | "stop" | "incident" | "arrival";
  label: string;
  location: string;
  datetime: string;
  isCompleted?: boolean;
  isDelayed?: boolean;
  delayText?: string;
}

export interface VendorRecord {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  notified: boolean;
}

export interface CargoItem {
  id: string;
  description: string;
  vendor: string;
  quantity: number;
  unit: string;
  weight: string;
  value: string;
}
