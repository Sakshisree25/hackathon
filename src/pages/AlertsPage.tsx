import { useState, useEffect, useMemo } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { alerts as initialAlerts, Alert } from "@/data/mockData";
import {
  AlertTriangle, CloudRain, TrafficCone, Wrench, Thermometer, Clock,
  Wind, CloudFog, Droplets, ChevronDown, Filter, Eye, EyeOff, Zap, MapPin, Truck, Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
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
  traffic: TrafficCone, weather: CloudRain, breakdown: Wrench, temperature: Thermometer, delay: Clock,
};

const severityConfig = {
  critical: {
    gradient: "from-destructive/6 via-destructive/3 to-transparent",
    border: "border-destructive/20",
    badge: "bg-destructive/8 text-destructive",
    icon: "bg-destructive/8 text-destructive",
    dot: "bg-destructive",
    glow: "shadow-[0_0_30px_-5px_rgba(239,68,68,0.12)]",
  },
  high: {
    gradient: "from-warning/6 via-warning/3 to-transparent",
    border: "border-warning/20",
    badge: "bg-warning/8 text-warning",
    icon: "bg-warning/8 text-warning",
    dot: "bg-warning",
    glow: "shadow-[0_0_25px_-5px_rgba(249,115,22,0.1)]",
  },
  medium: {
    gradient: "from-primary/4 via-primary/2 to-transparent",
    border: "border-primary/15",
    badge: "bg-primary/8 text-primary",
    icon: "bg-primary/8 text-primary",
    dot: "bg-primary",
    glow: "",
  },
  low: {
    gradient: "from-secondary/50 via-secondary/25 to-transparent",
    border: "border-border/30",
    badge: "bg-secondary text-muted-foreground",
    icon: "bg-secondary text-muted-foreground",
    dot: "bg-muted-foreground",
    glow: "",
  },
};

const typeLabels: Record<string, string> = {
  all: "All", temperature: "Temperature", weather: "Weather", traffic: "Traffic", breakdown: "Breakdown", delay: "Delay",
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

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
      if (Math.random() < 0.03) {
        const locations = ["Indore, MP", "Surat, Gujarat", "Coimbatore, TN", "Guwahati, Assam", "Patna, Bihar", "Thiruvananthapuram, Kerala", "Varanasi, UP", "Amritsar, Punjab", "Ranchi, Jharkhand"];
        const weatherMessages = [
          "Sudden dense fog reported. Visibility dropped to 30m. All highway traffic suspended.",
          "Flash flooding due to heavy rainfall. Road submerged — shipments diverted.",
          "Severe thunderstorm with hail. Vehicles seeking shelter. Expected delay: 2-3 hours.",
          "Dust storm warning: Visibility below 200m. Desert corridor operations paused.",
          "Temperature sensor alert: Cargo bay at 14°C, exceeding 8°C threshold for vaccines.",
        ];
        const types: Alert["type"][] = ["weather", "temperature", "weather", "weather", "temperature"];
        const severities: Alert["severity"][] = ["critical", "high", "high", "medium", "critical"];
        const idx = Math.floor(Math.random() * weatherMessages.length);
        const newAlert: Alert = {
          id: `rt-${Date.now()}`, type: types[idx], severity: severities[idx],
          message: weatherMessages[idx], shipmentId: String(Math.floor(Math.random() * 6) + 1),
          timestamp: new Date().toISOString(),
          location: locations[Math.floor(Math.random() * locations.length)], resolved: false,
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
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Active Alerts", value: stats.total, icon: Zap, color: "text-primary" },
          { label: "Critical", value: stats.critical, icon: AlertTriangle, color: "text-destructive" },
          { label: "Weather", value: stats.weather, icon: CloudRain, color: "text-info" },
          { label: "Temperature", value: stats.temperature, icon: Thermometer, color: "text-warning" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="premium-card p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-[0.12em]">{stat.label}</p>
                <p className={cn("text-2xl font-bold mt-1.5 tracking-tight", stat.color)}>{stat.value}</p>
              </div>
              <div className={cn("h-10 w-10 rounded-2xl flex items-center justify-center bg-secondary", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap items-center gap-2.5 mb-6">
        <div className="flex items-center gap-1 bg-secondary/60 backdrop-blur-xl rounded-2xl p-1 border border-border/30">
          {(["all", "temperature", "weather", "traffic", "breakdown", "delay"] as FilterType[]).map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-400",
                filterType === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {typeLabels[t]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-secondary/60 backdrop-blur-xl rounded-2xl p-1 border border-border/30">
          {(["all", "critical", "high", "medium", "low"] as FilterSeverity[]).map((s) => (
            <button
              key={s}
              onClick={() => setFilterSeverity(s)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-semibold capitalize transition-all duration-400",
                filterSeverity === s ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowResolved(!showResolved)}
          className={cn(
            "flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-400",
            showResolved ? "border-border/30 text-muted-foreground bg-secondary/30" : "border-primary/20 text-primary bg-primary/5"
          )}
        >
          {showResolved ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {showResolved ? "Showing resolved" : "Hiding resolved"}
        </button>

        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground font-medium">
          <Activity className="h-3.5 w-3.5 text-success animate-pulse" />
          <span>Live</span>
          <span className="text-border">•</span>
          <span>{filtered.length} alerts</span>
        </div>
      </motion.div>

      {/* Alert List */}
      <div className="space-y-3">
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: a.resolved ? 0.5 : 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94], delay: Math.min(index * 0.02, 0.2) }}
                onClick={() => setExpandedId(isExpanded ? null : a.id)}
                className={cn(
                  "relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-500",
                  "bg-card/70 backdrop-blur-2xl hover:bg-card/90",
                  a.resolved ? "border-border/20" : config.border,
                  !a.resolved && config.glow
                )}
              >
                {!a.resolved && <div className={cn("absolute inset-0 bg-gradient-to-r pointer-events-none", config.gradient)} />}

                <div className="relative p-5">
                  <div className="flex items-start gap-4">
                    <div className={cn("h-10 w-10 rounded-2xl flex items-center justify-center shrink-0", a.resolved ? "bg-secondary text-muted-foreground" : config.icon)}>
                      <Icon className="h-[18px] w-[18px]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        {!a.resolved && a.severity === "critical" && (
                          <span className="relative flex h-2 w-2">
                            <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", config.dot)} />
                            <span className={cn("relative inline-flex rounded-full h-2 w-2", config.dot)} />
                          </span>
                        )}
                        <span className={cn("text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider", a.resolved ? "bg-secondary text-muted-foreground" : config.badge)}>
                          {a.severity}
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                          {isWeather && weatherSub !== "general" ? weatherSub : a.type}
                        </span>
                        {a.resolved && (
                          <span className="text-[10px] font-bold text-success flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-success" /> Resolved
                          </span>
                        )}
                        <span className="ml-auto text-[10px] text-muted-foreground/60 font-semibold tabular-nums">{timeAgo(a.timestamp)}</span>
                      </div>

                      <p className="text-sm leading-relaxed">{a.message}</p>

                      <div className="flex items-center gap-3 mt-2.5">
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium"><MapPin className="h-3 w-3" />{a.location}</span>
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium"><Truck className="h-3 w-3" />TRK-2024-00{a.shipmentId}</span>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-border/20 grid grid-cols-2 md:grid-cols-4 gap-3">
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/50 tracking-wider mb-0.5 font-semibold">Type</p>
                                <p className="text-xs font-semibold capitalize">{a.type}{isWeather && weatherSub !== "general" ? ` (${weatherSub})` : ""}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/50 tracking-wider mb-0.5 font-semibold">Detected</p>
                                <p className="text-xs font-semibold">{new Date(a.timestamp).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/50 tracking-wider mb-0.5 font-semibold">Region</p>
                                <p className="text-xs font-semibold">{a.location}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-muted-foreground/50 tracking-wider mb-0.5 font-semibold">Status</p>
                                <p className="text-xs font-semibold">{a.resolved ? "Resolved" : "Active — Monitoring"}</p>
                              </div>
                            </div>
                            {!a.resolved && (
                              <div className="mt-4 flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-8 text-[11px] rounded-xl border-border/30 font-semibold"
                                  onClick={(e) => { e.stopPropagation(); setAlerts(prev => prev.map(al => al.id === a.id ? { ...al, resolved: true } : al)); }}
                                >
                                  Mark Resolved
                                </Button>
                                <Button size="sm" variant="outline" className="h-8 text-[11px] rounded-xl border-border/30 font-semibold" onClick={(e) => e.stopPropagation()}>
                                  View Shipment
                                </Button>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <ChevronDown className={cn("h-4 w-4 text-muted-foreground/30 shrink-0 transition-transform duration-400", isExpanded && "rotate-180")} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
          <div className="h-16 w-16 rounded-3xl bg-secondary flex items-center justify-center mx-auto mb-5">
            <Filter className="h-7 w-7 text-muted-foreground/40" />
          </div>
          <p className="text-sm text-muted-foreground font-medium">No alerts match your filters</p>
        </motion.div>
      )}
    </DashboardLayout>
  );
}
