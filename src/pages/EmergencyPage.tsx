import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { shipments, serviceCenters, routeOptions } from "@/data/mockData";
import { AlertTriangle, Wrench, MapPin, Phone, Route, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EmergencyPage() {
  const breakdownShipment = shipments[2]; // Simulated breakdown
  const [isEmergency, setIsEmergency] = useState(true);
  const [dispatchSent, setDispatchSent] = useState(false);

  return (
    <DashboardLayout title="Emergency Mode" subtitle="Highway breakdown & emergency response">
      <div className="space-y-6">
        {/* Emergency Banner */}
        {isEmergency && (
          <div className="glass-panel rounded-xl p-4 border border-destructive/50 glow-destructive">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-lg bg-destructive/20 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-destructive animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-destructive">🚨 EMERGENCY MODE ACTIVE</h3>
                <p className="text-xs text-muted-foreground">Truck breakdown detected on highway route — {breakdownShipment.trackingId}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Vehicle</p>
                <p className="text-sm font-mono font-medium">{breakdownShipment.vehicle}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Driver</p>
                <p className="text-sm font-medium">{breakdownShipment.driver}</p>
              </div>
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium">{breakdownShipment.currentLocation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Nearby Service Centers */}
          <div className="glass-panel rounded-xl">
            <div className="p-4 border-b border-border">
              <h3 className="text-sm font-semibold flex items-center gap-2"><Wrench className="h-4 w-4 text-warning" /> Nearby Service Centers</h3>
            </div>
            <div className="divide-y divide-border">
              {serviceCenters.map((sc, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{sc.name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" /> {sc.distance} away
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={`tel:${sc.phone}`} className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-lg hover:bg-primary/20 transition-colors">
                      <Phone className="h-3 w-3" /> Call
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4">
              <button
                onClick={() => setDispatchSent(true)}
                disabled={dispatchSent}
                className={cn(
                  "w-full py-2.5 rounded-lg text-sm font-medium transition-all",
                  dispatchSent
                    ? "bg-success/20 text-success cursor-default"
                    : "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                )}
              >
                {dispatchSent ? "✓ Emergency Repair Dispatched" : "🚑 Dispatch Emergency Repair"}
              </button>
            </div>
          </div>

          {/* Reroute Suggestions */}
          <div className="glass-panel rounded-xl">
            <div className="p-4 border-b border-border">
              <h3 className="text-sm font-semibold flex items-center gap-2"><Route className="h-4 w-4 text-primary" /> Reroute Suggestions</h3>
            </div>
            <div className="divide-y divide-border">
              {routeOptions.map((r, i) => (
                <div key={i} className={cn("p-4", r.recommended && "bg-primary/5")}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{r.name}</span>
                      {r.recommended && <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-medium">Recommended</span>}
                    </div>
                    <span className={cn("text-xs px-2 py-0.5 rounded-full", r.traffic === "Low" ? "bg-success/20 text-success" : r.traffic === "Medium" ? "bg-warning/20 text-warning" : "bg-destructive/20 text-destructive")}>
                      {r.traffic} Traffic
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>📏 {r.distance}</span>
                    <span>⏱️ {r.duration}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4">
              <button className="w-full py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                <RefreshCw className="h-4 w-4" /> Apply Best Route & Reschedule
              </button>
            </div>
          </div>
        </div>

        {/* Auto Suggestions */}
        <div className="glass-panel rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-3">🤖 AI Auto-Suggestions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: "Alternate Route Applied", desc: "Low-traffic route via Bhopal bypass selected", status: "active" },
              { title: "Delivery Rescheduled", desc: "New ETA: Mar 19, 10:00 AM (+24h)", status: "active" },
              { title: "Warehouse Reassigned", desc: "Shipment redirected to Bhopal warehouse", status: "pending" },
              { title: "Customer Notified", desc: "Delay notification sent to receiver", status: "active" },
            ].map((s, i) => (
              <div key={i} className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className={cn("h-2 w-2 rounded-full", s.status === "active" ? "bg-success" : "bg-warning")} />
                  <p className="text-xs font-medium">{s.title}</p>
                </div>
                <p className="text-[11px] text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
