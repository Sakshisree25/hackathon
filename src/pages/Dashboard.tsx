import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { shipments, alerts, analyticsData } from "@/data/mockData";
import { Package, Truck, Clock, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";

export default function Dashboard() {
  const activeShipments = shipments.filter((s) => s.status !== "Delivered").length;
  const unresolvedAlerts = alerts.filter((a) => !a.resolved);

  return (
    <DashboardLayout title="Dashboard" subtitle="Real-time logistics overview">
      <div className="space-y-8">
        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <MetricCard title="Total Shipments" value={shipments.length} icon={Package} variant="primary" trend={{ value: "12% this week", positive: true }} delay={0} />
          <MetricCard title="Active Vehicles" value={activeShipments} icon={Truck} variant="accent" subtitle="Currently on route" delay={0.08} />
          <MetricCard title="On-Time Delivery" value="87%" icon={Clock} trend={{ value: "3% vs last month", positive: true }} delay={0.16} />
          <MetricCard title="Active Alerts" value={unresolvedAlerts.length} icon={AlertTriangle} variant={unresolvedAlerts.length > 3 ? "destructive" : "warning"} delay={0.24} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Shipments */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-2 premium-card overflow-hidden"
          >
            <div className="p-5 border-b border-border/30 flex items-center justify-between">
              <h3 className="text-sm font-semibold tracking-tight">Recent Shipments</h3>
              <Link to="/tracking" className="text-xs text-primary hover:text-primary/80 font-medium transition-colors duration-300">View All →</Link>
            </div>
            <div className="divide-y divide-border/30">
              {shipments.slice(0, 4).map((s) => (
                <Link to={`/tracking?id=${s.trackingId}`} key={s.id} className="flex items-center justify-between p-5 hover:bg-secondary/40 transition-all duration-400 group">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="h-10 w-10 rounded-2xl bg-primary/8 flex items-center justify-center shrink-0 group-hover:bg-primary/12 transition-colors duration-300">
                      <Package className="h-[18px] w-[18px] text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold font-mono tracking-tight">{s.trackingId}</p>
                      <p className="text-xs text-muted-foreground truncate mt-0.5">{s.origin} → {s.destination}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <StatusBadge status={s.status} />
                    <div className="hidden sm:block w-20">
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${s.progress}%` }} />
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-1 text-right font-medium">{s.progress}%</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Status Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="premium-card p-5"
          >
            <h3 className="text-sm font-semibold tracking-tight mb-5">Status Distribution</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analyticsData.statusDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {analyticsData.statusDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(0 0% 100%)", border: "1px solid hsl(350 25% 92%)", borderRadius: "16px", fontSize: "12px", boxShadow: "0 8px 32px rgba(0,0,0,0.06)" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5 mt-3">
              {analyticsData.statusDistribution.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: s.fill }} />
                    <span className="text-muted-foreground">{s.name}</span>
                  </div>
                  <span className="font-semibold">{s.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="premium-card overflow-hidden"
        >
          <div className="p-5 border-b border-border/30 flex items-center justify-between">
            <h3 className="text-sm font-semibold tracking-tight">Recent Alerts</h3>
            <Link to="/alerts" className="text-xs text-primary hover:text-primary/80 font-medium transition-colors duration-300">View All →</Link>
          </div>
          <div className="divide-y divide-border/30">
            {unresolvedAlerts.slice(0, 3).map((a) => (
              <div key={a.id} className="flex items-start gap-4 p-5">
                <div className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  a.severity === "critical" ? "bg-destructive/8 text-destructive" : "bg-warning/8 text-warning"
                }`}>
                  <AlertTriangle className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed">{a.message}</p>
                  <p className="text-xs text-muted-foreground mt-1.5 font-medium">{a.location} · {new Date(a.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
