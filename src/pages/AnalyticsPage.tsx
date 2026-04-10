import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricCard } from "@/components/MetricCard";
import { analyticsData, shipments } from "@/data/mockData";
import { Package, CheckCircle2, Clock, Truck } from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { motion } from "framer-motion";

const chartTooltipStyle = {
  background: "hsl(0 0% 100%)",
  border: "1px solid hsl(350 25% 92%)",
  borderRadius: "16px",
  fontSize: "12px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
};

export default function AnalyticsPage() {
  return (
    <DashboardLayout title="Analytics" subtitle="Performance metrics and insights">
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <MetricCard title="Total Shipments" value={shipments.length} icon={Package} variant="primary" delay={0} />
          <MetricCard title="On-Time Rate" value="87%" icon={CheckCircle2} variant="accent" trend={{ value: "3%", positive: true }} delay={0.08} />
          <MetricCard title="Avg Delivery Time" value="2.4 days" icon={Clock} delay={0.16} />
          <MetricCard title="Active Vehicles" value={4} icon={Truck} variant="primary" delay={0.24} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="premium-card p-6">
            <h3 className="text-sm font-semibold mb-5 tracking-tight">Delivery Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.deliveryPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(350 25% 92%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(350 10% 50%)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(350 10% 50%)" }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Line type="monotone" dataKey="onTime" stroke="hsl(152 60% 45%)" strokeWidth={2.5} name="On Time %" dot={{ r: 4, fill: "hsl(152 60% 45%)" }} />
                  <Line type="monotone" dataKey="delayed" stroke="hsl(0 72% 51%)" strokeWidth={2.5} name="Delayed %" dot={{ r: 4, fill: "hsl(0 72% 51%)" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }} className="premium-card p-6">
            <h3 className="text-sm font-semibold mb-5 tracking-tight">Route Efficiency</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.routeEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(350 25% 92%)" />
                  <XAxis dataKey="route" tick={{ fontSize: 10, fill: "hsl(350 10% 50%)" }} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(350 10% 50%)" }} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="efficiency" fill="hsl(346 100% 65%)" radius={[8, 8, 0, 0]} name="Efficiency %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }} className="premium-card p-6">
            <h3 className="text-sm font-semibold mb-5 tracking-tight">Status Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analyticsData.statusDistribution} cx="50%" cy="50%" outerRadius={90} innerRadius={55} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {analyticsData.statusDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }} className="premium-card p-6">
            <h3 className="text-sm font-semibold mb-5 tracking-tight">🤖 AI Delivery Predictions</h3>
            <div className="space-y-4">
              {shipments.filter((s) => s.status !== "Delivered").slice(0, 4).map((s) => {
                const delayProb = Math.floor(Math.random() * 40 + 5);
                const etaHours = Math.floor(Math.random() * 48 + 6);
                return (
                  <div key={s.id} className="p-4 bg-secondary/50 rounded-2xl">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-mono font-semibold">{s.trackingId}</span>
                      <span className={`text-xs font-semibold ${delayProb > 25 ? "text-warning" : "text-success"}`}>
                        {delayProb}% delay risk
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">ETA: ~{etaHours}h | Fastest: ~{Math.floor(etaHours * 0.8)}h</p>
                    <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-700 ${delayProb > 25 ? "bg-warning" : "bg-success"}`} style={{ width: `${100 - delayProb}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
