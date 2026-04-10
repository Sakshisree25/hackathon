import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatusBadge } from "@/components/StatusBadge";
import { shipments } from "@/data/mockData";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Package, MapPin, Thermometer, User, Truck as TruckIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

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
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tracking ID, city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="space-y-2 max-h-[calc(100vh-220px)] overflow-auto">
            {filteredShipments.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.trackingId)}
                className={cn(
                  "w-full text-left glass-panel rounded-xl p-4 transition-all hover:border-primary/30",
                  selectedId === s.trackingId && "border-primary/50 glow-primary"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-mono font-medium">{s.trackingId}</span>
                  <StatusBadge status={s.status} />
                </div>
                <p className="text-xs text-muted-foreground">{s.origin} → {s.destination}</p>
                <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${s.progress}%` }} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="space-y-4">
              <div className="glass-panel rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold font-mono">{selected.trackingId}</h3>
                    <p className="text-sm text-muted-foreground">{selected.type} · {selected.weight}</p>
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
                          <div className={cn("absolute top-3 right-1/2 w-full h-0.5", isComplete ? "bg-primary" : "bg-muted")} style={{ width: "100%", left: "-50%" }} />
                        )}
                        <div className={cn(
                          "h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold z-10 relative",
                          isComplete ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                          isCurrent && "ring-4 ring-primary/20"
                        )}>
                          {i + 1}
                        </div>
                        <span className={cn("text-[10px] mt-1 text-center", isComplete ? "text-foreground" : "text-muted-foreground")}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Route */}
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="text-center">
                    <MapPin className="h-4 w-4 text-primary mx-auto mb-1" />
                    <p className="text-xs font-medium">{selected.origin}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-0.5 bg-primary/30 relative">
                      <div className="absolute h-0.5 bg-primary" style={{ width: `${selected.progress}%` }} />
                      <div className="absolute top-1/2 -translate-y-1/2" style={{ left: `${selected.progress}%` }}>
                        <TruckIcon className="h-4 w-4 text-primary -translate-x-1/2" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <MapPin className="h-4 w-4 text-accent mx-auto mb-1" />
                    <p className="text-xs font-medium">{selected.destination}</p>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-panel rounded-xl p-4">
                  <h4 className="text-xs text-muted-foreground mb-3 font-medium">Location Info</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm"><MapPin className="h-3.5 w-3.5 text-primary" /> {selected.currentLocation}</div>
                    <div className="flex items-center gap-2 text-sm"><ArrowRight className="h-3.5 w-3.5 text-muted-foreground" /> ETA: {new Date(selected.eta).toLocaleDateString()}</div>
                  </div>
                </div>
                <div className="glass-panel rounded-xl p-4">
                  <h4 className="text-xs text-muted-foreground mb-3 font-medium">Vehicle & Driver</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm"><TruckIcon className="h-3.5 w-3.5 text-primary" /> {selected.vehicle}</div>
                    <div className="flex items-center gap-2 text-sm"><User className="h-3.5 w-3.5 text-muted-foreground" /> {selected.driver}</div>
                  </div>
                </div>
                {selected.temperatureControlled && (
                  <div className={cn("glass-panel rounded-xl p-4 sm:col-span-2", selected.currentTemp !== undefined && selected.tempRange && (selected.currentTemp < selected.tempRange[0] || selected.currentTemp > selected.tempRange[1]) ? "glow-destructive border-destructive/30" : "")}>
                    <h4 className="text-xs text-muted-foreground mb-3 font-medium flex items-center gap-1">
                      <Thermometer className="h-3.5 w-3.5" /> Temperature Monitoring
                    </h4>
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-2xl font-bold">{selected.currentTemp}°C</p>
                        <p className="text-xs text-muted-foreground">Current</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{selected.tempRange?.[0]}°C – {selected.tempRange?.[1]}°C</p>
                        <p className="text-xs text-muted-foreground">Required Range</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link to="/map" className="block">
                <div className="glass-panel rounded-xl p-4 text-center hover:border-primary/30 transition-colors cursor-pointer">
                  <p className="text-sm font-medium text-primary">View on Live Map →</p>
                </div>
              </Link>
            </div>
          ) : (
            <div className="glass-panel rounded-xl p-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-1">Select a Shipment</h3>
              <p className="text-sm text-muted-foreground">Choose a shipment from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
