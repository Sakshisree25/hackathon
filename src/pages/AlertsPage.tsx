import { useState, useEffect, useMemo } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { alerts as initialAlerts, Alert } from "@/data/mockData";
import {
  AlertTriangle, CloudRain, TrafficCone, Wrench, Thermometer, Clock,
  Wind, CloudFog, Droplets, ChevronDown, Filter, RefreshCw, MapPin, Truck,
  Activity, Eye, EyeOff, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type WeatherSubtype = "foggy" | "rainy" | "windy" | "general";
type FilterType = "all" | Alert["type"];
type FilterSeverity = "all" | Alert["severity"];

function getWeatherSubtype(message: string): WeatherSubtype {
  const lower = message.toLowerCase();
  if (lower.includes("fog")) return "foggy";
  if (lower.includes("rain") || lower.includes("monsoon") || lower.includes("flood") || lower.includes("waterlog") || lower.includes("shower")) return "rainy";
  if (lower.includes("wind") || lower.includes("cyclone") || lower.includes("gust")) return "windy";
  return "general";
}

function getWeatherIcon(subtype: WeatherSubtype) {
  switch (subtype) {
    case "foggy": return CloudFog;
    case "rainy": return Droplets;
    case "windy": return Wind;
    default: return CloudRain;
  }
}

const typeIcons: Record<string, typeof AlertTriangle> = {
  traffic: TrafficCone,
  weather: CloudRain,
  breakdown: Wrench,
  temperature: Thermometer,
  delay: Clock,
};

const severityConfig = {
  critical: {
    gradient: "from-red-500/10 via-red-500/5 to-transparent",
    border: "border-red-500/30",
    badge: "bg-red-500/15 text-red-400 border-red-500/20",
    icon: "bg-red-500/15 text-red-400",
    dot: "bg-red-500",
    glow: "shadow-[0_0_30px_-5px_rgba(239,68,68,0.2)]",
  },
  high: {
    gradient: "from-orange-500/10 via-orange-500/5 to-transparent",
    border: "border-orange-500/25",
    badge: "bg-orange-500/15 text-orange-400 border-orange-500/20",
    icon: "bg-orange-500/15 text-orange-400",
    dot: "bg-orange-500",
    glow: "shadow-[0_0_25px_-5px_rgba(249,115,22,0.15)]",
  },
  medium: {
    gradient: "from-amber-500/8 via-amber-500/3 to-transparent",
    border: "border-amber-500/20",
    badge: "bg-amber-500/12 text-amber-400 border-amber-500/15",
    icon: "bg-amber-500/12 text-amber-400",
    dot: "bg-amber-500",
    glow: "",
  },
  low: {
    gradient: "from-muted/50 via-muted/25 to-transparent",
    border: "border-border/50",
    badge: "bg-muted text-muted-foreground border-border/30",
    icon: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
    glow: "",
  },
};

const typeLabels: Record<string, string> = {
  all: "All Alerts",
  temperature: "Temperature",
  weather: "Weather",
  traffic: "Traffic",
  breakdown: "Breakdown",
  delay: "Delay",
};

function timeAgo(timestamp: string): string {
  const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterSeverity, setFilterSeverity] = useState<FilterSeverity>("all");
  const [showResolved, setShowResolved] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [, setTick] = useState(0);

  // Real-time simulation: update timestamps and occasionally add new alerts
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);

      // Randomly simulate a new alert ~every 30 seconds
      if (Math.random() < 0.03) {
        const locations = [
          "Indore, Madhya Pradesh", "Surat, Gujarat", "Coimbatore, Tamil Nadu",
          "Guwahati, Assam", "Patna, Bihar", "Thiruvananthapuram, Kerala",
          "Varanasi, Uttar Pradesh", "Amritsar, Punjab", "Ranchi, Jharkhand",
        ];
        const weatherMessages = [
          "Sudden dense fog reported. Visibility dropped to 30m. All highway traffic suspended.",
          "Flash flooding due to heavy rainfall. Road submerged — shipments diverted via alternate route.",
          "Severe thunderstorm with hail. Vehicles seeking shelter. Expected delay: 2-3 hours.",
          "Dust storm warning: Visibility below 200m. Desert corridor operations paused.",
          "Temperature sensor alert: Cargo bay at 14°C, exceeding 8°C threshold for vaccines.",
        ];
        const types: Alert["type"][] = ["weather", "temperature", "weather", "weather", "temperature"];
        const severities: Alert["severity"][] = ["critical", "high", "high", "medium", "critical"];
        const idx = Math.floor(Math.random() * weatherMessages.length);
        const newAlert: Alert = {
          id: `rt-${Date.now()}`,
          type: types[idx],
          severity: severities[idx],
          message: weatherMessages[idx],
          shipmentId: String(Math.floor(Math.random() * 6) + 1),
          timestamp: new Date().toISOString(),
          location: locations[Math.floor(Math.random() * locations.length)],
          resolved: false,
        };
        setAlerts((prev) => [newAlert, ...prev]);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const filtered = useMemo(() => {
    return alerts
      .filter((a) => filterType === "all" || a.type === filterType)
      .filter((a) => filterSeverity === "all" || a.severity === filterSeverity)
      .filter((a) => showResolved || !a.resolved)
      .sort((a, b) => {
        const sev = { critical: 0, high: 1, medium: 2, low: 3 };
        if (a.resolved !== b.resolved) return a.resolved ? 1 : -1;
        if (sev[a.severity] !== sev[b.severity]) return sev[a.severity] - sev[b.severity];
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      });
  }, [alerts, filterType, filterSeverity, showResolved]);

  const stats = useMemo(() => ({
    total: alerts.filter((a) => !a.resolved).length,
    critical: alerts.filter((a) => !a.resolved && a.severity === "critical").length,
    weather: alerts.filter((a) => !a.resolved && a.type === "weather").length,
    temperature: alerts.filter((a) => !a.resolved && a.type === "temperature").length,
  }), [alerts]);

  return (
    <DashboardLayout title="Alerts" subtitle="Real-time monitoring & incident detection">
      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
      >
        {[
          { label: "Active Alerts", value: stats.total, icon: Zap, color: "text-primary" },
          { label: "Critical", value: stats.critical, icon: AlertTriangle, color: "text-red-400" },
          { label: "Weather", value: stats.weather, icon: CloudRain, color: "text-blue-400" },
          { label: "Temperature", value: stats.temperature, icon: Thermometer, color: "text-orange-400" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/60 backdrop-blur-xl p-4 group hover:border-border/60 transition-all duration-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className={cn("text-2xl font-semibold mt-1 tracking-tight", stat.color)}>{stat.value}</p>
              </div>
              <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center bg-muted/50", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/[0.02] group-hover:to-primary/[0.04] transition-all duration-700" />
          </motion.div>
        ))}
      </motion.div>

      {/* Filter Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="flex flex-wrap items-center gap-2 mb-5"
      >
        <div className="flex items-center gap-1.5 bg-muted/30 backdrop-blur-sm rounded-xl p-1 border border-border/30">
          {(["all", "temperature", "weather", "traffic", "breakdown", "delay"] as FilterType[]).map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300",
                filterType === t
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {typeLabels[t]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 bg-muted/30 backdrop-blur-sm rounded-xl p-1 border border-border/30">
          {(["all", "critical", "high", "medium", "low"] as FilterSeverity[]).map((s) => (
            <button
              key={s}
              onClick={() => setFilterSeverity(s)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-300",
                filterSeverity === s
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowResolved(!showResolved)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-300",
            showResolved
              ? "border-border/40 text-muted-foreground bg-muted/20"
              : "border-primary/30 text-primary bg-primary/5"
          )}
        >
          {showResolved ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {showResolved ? "Showing resolved" : "Hiding resolved"}
        </button>

        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
          <Activity className="h-3.5 w-3.5 text-success animate-pulse" />
          <span className="font-medium">Live</span>
          <span className="text-muted-foreground/60">•</span>
          <span>{filtered.length} alerts</span>
        </div>
      </motion.div>

      {/* Alert List */}
      <div className="space-y-2.5">
        <AnimatePresence mode="popLayout">
          {filtered.map((a, index) => {
            const isWeather = a.type === "weather";
            const weatherSub = isWeather ? getWeatherSubtype(a.message) : null;
            const Icon = isWeather && weatherSub ? getWeatherIcon(weatherSub) : typeIcons[a.type];
            const config = severityConfig[a.severity];
            const isExpanded = expandedId === a.id;

            return (
              <motion.div
                key={a.id}
                layout
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: a.resolved ? 0.5 : 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94], delay: Math.min(index * 0.03, 0.3) }}
                onClick={() => setExpandedId(isExpanded ? null : a.id)}
                className={cn(
                  "relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-500",
                  "bg-card/50 backdrop-blur-xl hover:bg-card/70",
                  a.resolved ? "border-border/20" : config.border,
                  !a.resolved && config.glow
                )}
              >
                {/* Gradient overlay */}
                {!a.resolved && (
                  <div className={cn("absolute inset-0 bg-gradient-to-r pointer-events-none", config.gradient)} />
                )}

                <div className="relative p-4">
                  <div className="flex items-start gap-3.5">
                    {/* Icon */}
                    <div className={cn(
                      "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300",
                      a.resolved ? "bg-muted/50 text-muted-foreground" : config.icon
                    )}>
                      <Icon className="h-[18px] w-[18px]" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        {/* Live pulse for unresolved */}
                        {!a.resolved && a.severity === "critical" && (
                          <span className="relative flex h-2 w-2">
                            <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", config.dot)} />
                            <span className={cn("relative inline-flex rounded-full h-2 w-2", config.dot)} />
                          </span>
                        )}
                        <span className={cn(
                          "text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider border",
                          a.resolved ? "bg-muted/50 text-muted-foreground border-border/20" : config.badge
                        )}>
                          {a.severity}
                        </span>
                        <span className="text-[10px] text-muted-foreground/70 uppercase tracking-wider font-medium">
                          {isWeather && weatherSub !== "general"
                            ? weatherSub
                            : a.type}
                        </span>
                        {a.resolved && (
                          <span className="text-[10px] font-semibold text-success flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-success" />
                            Resolved
                          </span>
                        )}
                        <span className="ml-auto text-[10px] text-muted-foreground/50 font-medium tabular-nums">
                          {timeAgo(a.timestamp)}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-foreground/90">{a.message}</p>

                      <div className="flex items-center gap-3 mt-2.5">
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {a.location}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Truck className="h-3 w-3" />
                          TRK-2024-00{a.shipmentId}
                        </span>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-border/30 grid grid-cols-2 md:grid-cols-4 gap-3">
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/60 tracking-wider mb-0.5">Type</p>
                                <p className="text-xs font-medium capitalize">{a.type}{isWeather && weatherSub !== "general" ? ` (${weatherSub})` : ""}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/60 tracking-wider mb-0.5">Detected</p>
                                <p className="text-xs font-medium">{new Date(a.timestamp).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/60 tracking-wider mb-0.5">Region</p>
                                <p className="text-xs font-medium">{a.location}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/60 tracking-wider mb-0.5">Status</p>
                                <p className="text-xs font-medium">{a.resolved ? "Resolved" : "Active — Monitoring"}</p>
                              </div>
                            </div>
                            {!a.resolved && (
                              <div className="mt-3 flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7 text-[11px] rounded-lg border-border/40"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setAlerts(prev => prev.map(al => al.id === a.id ? { ...al, resolved: true } : al));
                                  }}
                                >
                                  Mark Resolved
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7 text-[11px] rounded-lg border-border/40"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  View Shipment
                                </Button>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Expand indicator */}
                    <ChevronDown className={cn(
                      "h-4 w-4 text-muted-foreground/40 shrink-0 transition-transform duration-300",
                      isExpanded && "rotate-180"
                    )} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="h-16 w-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <Filter className="h-7 w-7 text-muted-foreground/50" />
          </div>
          <p className="text-sm text-muted-foreground">No alerts match your filters</p>
        </motion.div>
      )}
    </DashboardLayout>
  );
}
