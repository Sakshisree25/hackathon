import { DashboardLayout } from "@/components/DashboardLayout";
import { MetricCard } from "@/components/MetricCard";
import { analyticsData, shipments } from "@/data/mockData";
import { Package, CheckCircle2, Clock, Truck } from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const chartStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  fontSize: "12px",
};

export default function AnalyticsPage() {
  return (
    <DashboardLayout title="Analytics" subtitle="Performance metrics and insights">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Shipments" value={shipments.length} icon={Package} variant="primary" />
          <MetricCard title="On-Time Rate" value="87%" icon={CheckCircle2} variant="accent" trend={{ value: "3%", positive: true }} />
          <MetricCard title="Avg Delivery Time" value="2.4 days" icon={Clock} />
          <MetricCard title="Active Vehicles" value={4} icon={Truck} variant="primary" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Delivery Performance */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">Delivery Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.deliveryPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={chartStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Line type="monotone" dataKey="onTime" stroke="hsl(160,84%,39%)" strokeWidth={2} name="On Time %" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="delayed" stroke="hsl(0,72%,51%)" strokeWidth={2} name="Delayed %" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Route Efficiency */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">Route Efficiency</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.routeEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="route" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={chartStyle} />
                  <Bar dataKey="efficiency" fill="hsl(210,100%,50%)" radius={[4, 4, 0, 0]} name="Efficiency %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status Distribution */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">Status Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analyticsData.statusDistribution} cx="50%" cy="50%" outerRadius={90} innerRadius={55} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {analyticsData.statusDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={chartStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Predictions */}
          <div className="glass-panel rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">🤖 AI Delivery Predictions</h3>
            <div className="space-y-4">
              {shipments.filter((s) => s.status !== "Delivered").slice(0, 4).map((s) => {
                const delayProb = Math.floor(Math.random() * 40 + 5);
                const etaHours = Math.floor(Math.random() * 48 + 6);
                return (
                  <div key={s.id} className="p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-medium">{s.trackingId}</span>
                      <span className={`text-xs font-medium ${delayProb > 25 ? "text-warning" : "text-success"}`}>
                        {delayProb}% delay risk
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">ETA: ~{etaHours}h | Fastest: ~{Math.floor(etaHours * 0.8)}h</p>
                    <div className="mt-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${delayProb > 25 ? "bg-warning" : "bg-success"}`} style={{ width: `${100 - delayProb}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
