import type { ShipmentStatus } from "@/data/mockData";
import { cn } from "@/lib/utils";

const statusConfig: Record<ShipmentStatus, { bg: string; text: string; dot: string }> = {
  "Picked": { bg: "bg-secondary", text: "text-muted-foreground", dot: "bg-muted-foreground" },
  "In Transit": { bg: "bg-primary/8", text: "text-primary", dot: "bg-primary" },
  "Warehouse": { bg: "bg-warning/8", text: "text-warning", dot: "bg-warning" },
  "Out for Delivery": { bg: "bg-accent/8", text: "text-accent", dot: "bg-accent" },
  "Delivered": { bg: "bg-success/8", text: "text-success", dot: "bg-success" },
};

export function StatusBadge({ status }: { status: ShipmentStatus }) {
  const c = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide", c.bg, c.text)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {status}
    </span>
  );
}
