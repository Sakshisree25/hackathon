import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { shipments, serviceCenters, routeOptions } from "@/data/mockData";
import { AlertTriangle, Wrench, MapPin, Phone, Route, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function EmergencyPage() {
  const breakdownShipment = shipments[2];
  const [isEmergency] = useState(true);
  const [dispatchSent, setDispatchSent] = useState(false);

  return (
    <DashboardLayout title="Emergency Mode" subtitle="Highway breakdown & emergency response">
      <div className="space-y-6">
        {isEmergency && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="premium-card p-6 border-destructive/20 shadow-[0_8px_40px_rgba(239,68,68,0.06)]"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-2xl bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-destructive animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-bold text-destructive">🚨 EMERGENCY MODE ACTIVE</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Truck breakdown detected — {breakdownShipment.trackingId}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Vehicle", value: breakdownShipment.vehicle },
                { label: "Driver", value: breakdownShipment.driver },
                { label: "Location", value: breakdownShipment.currentLocation },
              ].map((item) => (
                <div key={item.label} className="bg-secondary/50 rounded-2xl p-4">
                  <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-[0.1em]">{item.label}</p>
                  <p className="text-sm font-semibold mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="premium-card overflow-hidden">
            <div className="p-5 border-b border-border/30">
              <h3 className="text-sm font-semibold flex items-center gap-2"><Wrench className="h-4 w-4 text-warning" /> Nearby Service Centers</h3>
            </div>
            <div className="divide-y divide-border/20">
              {serviceCenters.map((sc, i) => (
                <div key={i} className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{sc.name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="h-3 w-3" /> {sc.distance} away</p>
                  </div>
                  <a href={`tel:${sc.phone}`} className="flex items-center gap-1.5 text-xs text-primary bg-primary/8 px-4 py-2 rounded-xl hover:bg-primary/12 transition-all duration-300 font-semibold">
                    <Phone className="h-3 w-3" /> Call
                  </a>
                </div>
              ))}
            </div>
            <div className="p-5">
              <button
                onClick={() => setDispatchSent(true)}
                disabled={dispatchSent}
                className={cn(
                  "w-full py-3 rounded-2xl text-sm font-semibold transition-all duration-500",
                  dispatchSent
                    ? "bg-success/10 text-success cursor-default"
                    : "bg-destructive text-destructive-foreground hover:opacity-90 shadow-lg shadow-destructive/15"
                )}
              >
                {dispatchSent ? "✓ Emergency Repair Dispatched" : "🚑 Dispatch Emergency Repair"}
              </button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="premium-card overflow-hidden">
            <div className="p-5 border-b border-border/30">
              <h3 className="text-sm font-semibold flex items-center gap-2"><Route className="h-4 w-4 text-primary" /> Reroute Suggestions</h3>
            </div>
            <div className="divide-y divide-border/20">
              {routeOptions.map((r, i) => (
                <div key={i} className={cn("p-5", r.recommended && "bg-primary/3")}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{r.name}</span>
                      {r.recommended && <span className="text-[10px] bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold">Recommended</span>}
                    </div>
                    <span className={cn("text-[11px] px-2.5 py-0.5 rounded-full font-semibold", r.traffic === "Low" ? "bg-success/8 text-success" : r.traffic === "Medium" ? "bg-warning/8 text-warning" : "bg-destructive/8 text-destructive")}>
                      {r.traffic} Traffic
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                    <span>📏 {r.distance}</span>
                    <span>⏱️ {r.duration}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5">
              <button className="w-full py-3 rounded-2xl text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all duration-400 flex items-center justify-center gap-2 shadow-lg shadow-primary/15">
                <RefreshCw className="h-4 w-4" /> Apply Best Route & Reschedule
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="premium-card p-6">
          <h3 className="text-sm font-semibold mb-4 tracking-tight">🤖 AI Auto-Suggestions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: "Alternate Route Applied", desc: "Low-traffic route via Bhopal bypass selected", status: "active" },
              { title: "Delivery Rescheduled", desc: "New ETA: Mar 19, 10:00 AM (+24h)", status: "active" },
              { title: "Warehouse Reassigned", desc: "Shipment redirected to Bhopal warehouse", status: "pending" },
              { title: "Customer Notified", desc: "Delay notification sent to receiver", status: "active" },
            ].map((s, i) => (
              <div key={i} className="bg-secondary/50 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className={cn("h-2 w-2 rounded-full", s.status === "active" ? "bg-success" : "bg-warning")} />
                  <p className="text-xs font-semibold">{s.title}</p>
                </div>
                <p className="text-[11px] text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
