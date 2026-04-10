import { DashboardLayout } from "@/components/DashboardLayout";
import { Bell, Shield, Database } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [autoRoute, setAutoRoute] = useState(true);
  const [tempAlerts, setTempAlerts] = useState(true);

  const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={cn("w-12 h-7 rounded-full transition-all duration-400 relative", enabled ? "bg-primary shadow-md shadow-primary/20" : "bg-secondary")}
    >
      <div className={cn("h-5 w-5 rounded-full bg-card absolute top-1 transition-all duration-400 shadow-sm", enabled ? "left-6" : "left-1")} />
    </button>
  );

  const settings = [
    { icon: Bell, label: "Push Notifications", desc: "Alert notifications for delays and emergencies", enabled: notifications, toggle: () => setNotifications(!notifications) },
    { icon: Shield, label: "Auto Route Optimization", desc: "AI automatically selects the best route", enabled: autoRoute, toggle: () => setAutoRoute(!autoRoute) },
    { icon: Database, label: "Temperature Alerts", desc: "Notify when shipment temperature is out of range", enabled: tempAlerts, toggle: () => setTempAlerts(!tempAlerts) },
  ];

  return (
    <DashboardLayout title="Settings" subtitle="System configuration">
      <div className="max-w-2xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="premium-card divide-y divide-border/20 overflow-hidden"
        >
          {settings.map((s, i) => (
            <div key={i} className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-2xl bg-primary/8 flex items-center justify-center">
                  <s.icon className="h-[18px] w-[18px] text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{s.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
                </div>
              </div>
              <Toggle enabled={s.enabled} onToggle={s.toggle} />
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="premium-card p-6"
        >
          <h3 className="text-sm font-semibold mb-3 tracking-tight">System Information</h3>
          <div className="space-y-2 text-xs text-muted-foreground font-medium">
            <p>Version: LogiTrack v1.0.0</p>
            <p>API Status: Connected</p>
            <p>Last Sync: {new Date().toLocaleString()}</p>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
