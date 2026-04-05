import { Card } from "@/components/ui/card";
import type { ShipmentMeta } from "@/types/shipping";

interface ShipmentMetaBarProps {
  fields: ShipmentMeta[];
}

export function ShipmentMetaBar({ fields }: ShipmentMetaBarProps) {
  return (
    <Card className="grid divide-x divide-border" style={{ gridTemplateColumns: `repeat(${fields.length}, 1fr)` }}>
      {fields.map((field) => (
        <div key={field.label} className="flex flex-col gap-2 p-5">
          <span className="text-xs text-muted font-medium tracking-tight">
            {field.label}
          </span>
          <span className="text-xl font-medium text-black tracking-tight">
            {field.value}
          </span>
        </div>
      ))}
    </Card>
  );
}
