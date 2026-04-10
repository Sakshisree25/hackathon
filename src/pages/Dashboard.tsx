import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { shipments, alerts, analyticsData } from "@/data/mockData";
import { Package, Truck, Clock, AlertTriangle, CheckCircle2, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function Dashboard() {
  const activeShipments = shipments.filter((s) => s.status !== "Delivered").length;
  const delivered = shipments.filter((s) => s.status === "Delivered").length;
  const unresolvedAlerts = alerts.filter((a) => !a.resolved);

  return (
    <DashboardLayout title="Dashboard" subtitle="Real-time logistics overview">
      <div className="space-y-6">
        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Shipments" value={shipments.length} icon={Package} variant="primary" trend={{ value: "12% this week", positive: true }} />
          <MetricCard title="Active Vehicles" value={activeShipments} icon={Truck} variant="accent" subtitle="Currently on route" />
          <MetricCard title="On-Time Delivery" value="87%" icon={Clock} variant="default" trend={{ value: "3% vs last month", positive: true }} />
          <MetricCard title="Active Alerts" value={unresolvedAlerts.length} icon={AlertTriangle} variant={unresolvedAlerts.length > 3 ? "destructive" : "warning"} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Shipments */}
          <div className="lg:col-span-2 glass-panel rounded-xl">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="text-sm font-semibold">Recent Shipments</h3>
              <Link to="/tracking" className="text-xs text-primary hover:underline">View All</Link>
            </div>
            <div className="divide-y divide-border">
              {shipments.slice(0, 4).map((s) => (
                <Link to={`/tracking?id=${s.trackingId}`} key={s.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Package className="h-4 w-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium font-mono">{s.trackingId}</p>
                      <p className="text-xs text-muted-foreground truncate">{s.origin} → {s.destination}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge status={s.status} />
                    <div className="hidden sm:block w-20">
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${s.progress}%` }} />
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5 text-right">{s.progress}%</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Status Distribution */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">Status Distribution</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analyticsData.statusDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {analyticsData.statusDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {analyticsData.statusDistribution.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ background: s.fill }} />
                    <span className="text-muted-foreground">{s.name}</span>
                  </div>
                  <span className="font-medium">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="glass-panel rounded-xl">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="text-sm font-semibold">Recent Alerts</h3>
            <Link to="/alerts" className="text-xs text-primary hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-border">
            {unresolvedAlerts.slice(0, 3).map((a) => (
              <div key={a.id} className="flex items-start gap-3 p-4">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                  a.severity === "critical" ? "bg-destructive/10 text-destructive" : "bg-warning/10 text-warning"
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm">{a.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{a.location} · {new Date(a.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
