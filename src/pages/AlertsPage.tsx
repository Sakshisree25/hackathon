import { DashboardLayout } from "@/components/DashboardLayout";
import { alerts } from "@/data/mockData";
import { AlertTriangle, CloudRain, TrafficCone, Wrench, Thermometer, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const typeIcons = {
  traffic: TrafficCone,
  weather: CloudRain,
  breakdown: Wrench,
  temperature: Thermometer,
  delay: Clock,
};

const severityStyles = {
  low: "border-muted-foreground/20 bg-muted/50",
  medium: "border-warning/30 bg-warning/5",
  high: "border-warning/50 bg-warning/10 glow-warning",
  critical: "border-destructive/50 bg-destructive/10 glow-destructive",
};

const severityBadge = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-warning/20 text-warning",
  high: "bg-warning/30 text-warning",
  critical: "bg-destructive/20 text-destructive",
};

export default function AlertsPage() {
  const sorted = [...alerts].sort((a, b) => {
    const sev = { critical: 0, high: 1, medium: 2, low: 3 };
    if (a.resolved !== b.resolved) return a.resolved ? 1 : -1;
    return sev[a.severity] - sev[b.severity];
  });

  return (
    <DashboardLayout title="Alerts" subtitle="Real-time notifications and delay detection">
      <div className="space-y-3">
        {sorted.map((a) => {
          const Icon = typeIcons[a.type];
          return (
            <div
              key={a.id}
              className={cn(
                "glass-panel rounded-xl p-4 border transition-all",
                a.resolved ? "opacity-50" : severityStyles[a.severity]
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
                  a.severity === "critical" ? "bg-destructive/20 text-destructive" :
                  a.severity === "high" ? "bg-warning/20 text-warning" :
                  "bg-muted text-muted-foreground"
                )}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium uppercase", severityBadge[a.severity])}>
                      {a.severity}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase">{a.type}</span>
                    {a.resolved && <span className="text-[10px] text-success font-medium">✓ Resolved</span>}
                  </div>
                  <p className="text-sm">{a.message}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                    <span>📍 {a.location}</span>
                    <span>Shipment: {a.shipmentId}</span>
                    <span>{new Date(a.timestamp).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
