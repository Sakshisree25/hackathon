import { DashboardLayout } from "@/components/DashboardLayout";
import { Settings, Moon, Sun, Bell, Shield, Database } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoRoute, setAutoRoute] = useState(true);
  const [tempAlerts, setTempAlerts] = useState(true);

  const toggleDark = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <DashboardLayout title="Settings" subtitle="System configuration">
      <div className="max-w-2xl space-y-6">
        <div className="glass-panel rounded-xl divide-y divide-border">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="h-4 w-4 text-primary" /> : <Sun className="h-4 w-4 text-warning" />}
              <div>
                <p className="text-sm font-medium">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Toggle dark/light theme</p>
              </div>
            </div>
            <button onClick={toggleDark} className={cn("w-11 h-6 rounded-full transition-colors relative", darkMode ? "bg-primary" : "bg-muted")}>
              <div className={cn("h-5 w-5 rounded-full bg-card absolute top-0.5 transition-transform", darkMode ? "translate-x-5.5 left-0.5" : "left-0.5")} />
            </button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm font-medium">Push Notifications</p>
                <p className="text-xs text-muted-foreground">Alert notifications for delays and emergencies</p>
              </div>
            </div>
            <button onClick={() => setNotifications(!notifications)} className={cn("w-11 h-6 rounded-full transition-colors relative", notifications ? "bg-primary" : "bg-muted")}>
              <div className={cn("h-5 w-5 rounded-full bg-card absolute top-0.5 transition-transform", notifications ? "translate-x-5.5 left-0.5" : "left-0.5")} />
            </button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm font-medium">Auto Route Optimization</p>
                <p className="text-xs text-muted-foreground">AI automatically selects the best route</p>
              </div>
            </div>
            <button onClick={() => setAutoRoute(!autoRoute)} className={cn("w-11 h-6 rounded-full transition-colors relative", autoRoute ? "bg-primary" : "bg-muted")}>
              <div className={cn("h-5 w-5 rounded-full bg-card absolute top-0.5 transition-transform", autoRoute ? "translate-x-5.5 left-0.5" : "left-0.5")} />
            </button>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm font-medium">Temperature Alerts</p>
                <p className="text-xs text-muted-foreground">Notify when shipment temperature is out of range</p>
              </div>
            </div>
            <button onClick={() => setTempAlerts(!tempAlerts)} className={cn("w-11 h-6 rounded-full transition-colors relative", tempAlerts ? "bg-primary" : "bg-muted")}>
              <div className={cn("h-5 w-5 rounded-full bg-card absolute top-0.5 transition-transform", tempAlerts ? "translate-x-5.5 left-0.5" : "left-0.5")} />
            </button>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-2">System Information</h3>
          <div className="space-y-1 text-xs text-muted-foreground">
            <p>Version: LogiTrack v1.0.0</p>
            <p>API Status: Connected</p>
            <p>Last Sync: {new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
