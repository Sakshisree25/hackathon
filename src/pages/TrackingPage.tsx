import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatusBadge } from "@/components/StatusBadge";
import { shipments } from "@/data/mockData";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Package, MapPin, Thermometer, User, Truck as TruckIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const statusSteps = ["Picked", "In Transit", "Warehouse", "Out for Delivery", "Delivered"] as const;

export default function TrackingPage() {
  const [searchParams] = useSearchParams();
  const prefilledId = searchParams.get("id") || "";
  const [query, setQuery] = useState(prefilledId);
  const [selectedId, setSelectedId] = useState(prefilledId);

  const filteredShipments = query
    ? shipments.filter((s) => s.trackingId.toLowerCase().includes(query.toLowerCase()) || s.origin.toLowerCase().includes(query.toLowerCase()) || s.destination.toLowerCase().includes(query.toLowerCase()))
    : shipments;

  const selected = shipments.find((s) => s.trackingId === selectedId);

  return (
    <DashboardLayout title="Shipment Tracking" subtitle="Track and manage all shipments">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tracking ID, city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-2xl bg-card border border-border/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all duration-300 placeholder:text-muted-foreground/60"
            />
          </div>
          <div className="space-y-3 max-h-[calc(100vh-220px)] overflow-auto">
            {filteredShipments.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                onClick={() => setSelectedId(s.trackingId)}
                className={cn(
                  "w-full text-left premium-card p-4 transition-all duration-400",
                  selectedId === s.trackingId && "border-primary/30 shadow-[0_8px_30px_rgba(255,77,109,0.08)]"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-mono font-semibold">{s.trackingId}</span>
                  <StatusBadge status={s.status} />
                </div>
                <p className="text-xs text-muted-foreground">{s.origin} → {s.destination}</p>
                <div className="mt-3 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${s.progress}%` }} />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.trackingId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="space-y-5"
              >
                <div className="premium-card p-7">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-xl font-bold font-mono tracking-tight">{selected.trackingId}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{selected.type} · {selected.weight}</p>
                    </div>
                    <StatusBadge status={selected.status} />
                  </div>

                  {/* Progress Steps */}
                  <div className="flex items-center justify-between mb-8">
                    {statusSteps.map((step, i) => {
                      const stepIndex = statusSteps.indexOf(selected.status);
                      const isComplete = i <= stepIndex;
                      const isCurrent = i === stepIndex;
                      return (
                        <div key={step} className="flex flex-col items-center flex-1 relative">
                          {i > 0 && (
                            <div className={cn("absolute top-3.5 right-1/2 w-full h-[2px] rounded-full", isComplete ? "bg-primary" : "bg-secondary")} style={{ width: "100%", left: "-50%" }} />
                          )}
                          <div className={cn(
                            "h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold z-10 relative transition-all duration-500",
                            isComplete ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "bg-secondary text-muted-foreground",
                            isCurrent && "ring-4 ring-primary/15 scale-110"
                          )}>
                            {i + 1}
                          </div>
                          <span className={cn("text-[10px] mt-2 text-center font-medium", isComplete ? "text-foreground" : "text-muted-foreground")}>
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Route */}
                  <div className="flex items-center gap-4 p-5 bg-secondary/50 rounded-2xl">
                    <div className="text-center">
                      <MapPin className="h-4 w-4 text-primary mx-auto mb-1.5" />
                      <p className="text-xs font-semibold">{selected.origin}</p>
                    </div>
                    <div className="flex-1 flex items-center gap-2">
                      <div className="flex-1 h-[2px] bg-primary/20 rounded-full relative">
                        <div className="absolute h-[2px] bg-primary rounded-full" style={{ width: `${selected.progress}%` }} />
                        <div className="absolute top-1/2 -translate-y-1/2" style={{ left: `${selected.progress}%` }}>
                          <TruckIcon className="h-4 w-4 text-primary -translate-x-1/2" />
                        </div>
                      </div>
                    </div>
                    <div className="text-center">
                      <MapPin className="h-4 w-4 text-accent mx-auto mb-1.5" />
                      <p className="text-xs font-semibold">{selected.destination}</p>
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="premium-card p-5">
                    <h4 className="text-[11px] text-muted-foreground mb-3 font-semibold uppercase tracking-[0.1em]">Location Info</h4>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5 text-sm"><MapPin className="h-4 w-4 text-primary" /> {selected.currentLocation}</div>
                      <div className="flex items-center gap-2.5 text-sm text-muted-foreground"><ArrowRight className="h-4 w-4" /> ETA: {new Date(selected.eta).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="premium-card p-5">
                    <h4 className="text-[11px] text-muted-foreground mb-3 font-semibold uppercase tracking-[0.1em]">Vehicle & Driver</h4>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5 text-sm"><TruckIcon className="h-4 w-4 text-primary" /> {selected.vehicle}</div>
                      <div className="flex items-center gap-2.5 text-sm text-muted-foreground"><User className="h-4 w-4" /> {selected.driver}</div>
                    </div>
                  </div>
                  {selected.temperatureControlled && (
                    <div className={cn("premium-card p-5 sm:col-span-2", selected.currentTemp !== undefined && selected.tempRange && (selected.currentTemp < selected.tempRange[0] || selected.currentTemp > selected.tempRange[1]) ? "border-destructive/30 shadow-[0_8px_30px_rgba(239,68,68,0.06)]" : "")}>
                      <h4 className="text-[11px] text-muted-foreground mb-3 font-semibold uppercase tracking-[0.1em] flex items-center gap-1.5">
                        <Thermometer className="h-4 w-4" /> Temperature Monitoring
                      </h4>
                      <div className="flex items-center gap-8">
                        <div>
                          <p className="text-3xl font-bold tracking-tight">{selected.currentTemp}°C</p>
                          <p className="text-xs text-muted-foreground mt-1">Current</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{selected.tempRange?.[0]}°C – {selected.tempRange?.[1]}°C</p>
                          <p className="text-xs text-muted-foreground mt-1">Required Range</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Link to="/map" className="block">
                  <div className="premium-card p-4 text-center group">
                    <p className="text-sm font-semibold text-primary group-hover:text-primary/80 transition-colors duration-300">View on Live Map →</p>
                  </div>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="premium-card p-16 text-center"
              >
                <Package className="h-14 w-14 text-muted-foreground/30 mx-auto mb-5" />
                <h3 className="text-xl font-semibold mb-2 tracking-tight">Select a Shipment</h3>
                <p className="text-sm text-muted-foreground">Choose a shipment from the list to view details</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
}
