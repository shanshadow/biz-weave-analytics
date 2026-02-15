import { customerSegments, customerBehavior, satisfactionData } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend,
  ScatterChart, Scatter, ZAxis,
} from "recharts";

const COLORS = [
  "hsl(217, 91%, 60%)", "hsl(160, 84%, 39%)", "hsl(38, 92%, 50%)",
  "hsl(350, 89%, 60%)", "hsl(263, 70%, 50%)",
];

const CustomerSegments = () => {
  const scatterData = customerSegments.map((s) => ({
    x: s.avgSpend,
    y: s.retention,
    z: s.count,
    name: s.segment,
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Customer Segmentation Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          K-Means clustering analysis of customer behavior patterns
        </p>
      </div>

      {/* Segment cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {customerSegments.map((seg, i) => (
          <div key={seg.segment} className="glass-card rounded-lg p-4 opacity-0 animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: seg.color }} />
              <span className="text-xs font-semibold">{seg.segment}</span>
            </div>
            <p className="text-lg font-bold font-mono-nums">{seg.count.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">Avg Spend: ${seg.avgSpend} · Ret: {seg.retention}%</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Scatter — Spend vs Retention */}
        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-4">Segment Clusters — Spend vs Retention</h3>
          <ResponsiveContainer width="100%" height={280}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
              <XAxis dataKey="x" name="Avg Spend" unit="$" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
              <YAxis dataKey="y" name="Retention" unit="%" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
              <ZAxis dataKey="z" range={[80, 400]} name="Customers" />
              <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
              <Scatter data={scatterData} fill="hsl(217, 91%, 60%)">
                {scatterData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Satisfaction Pie */}
        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-4">Customer Satisfaction Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={satisfactionData} cx="50%" cy="50%" outerRadius={100} dataKey="count" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {satisfactionData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer Behavior Over Time */}
      <div className="glass-card rounded-lg p-5">
        <h3 className="text-sm font-semibold mb-4">Customer Lifecycle — New / Returning / Churned</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={customerBehavior}>
            <defs>
              <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
            <XAxis dataKey="month" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
            <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
            <Legend />
            <Area type="monotone" dataKey="returning" stroke="hsl(160, 84%, 39%)" fill="url(#retGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="newCustomers" stroke="hsl(217, 91%, 60%)" fill="url(#newGrad)" strokeWidth={2} />
            <Area type="monotone" dataKey="churned" stroke="hsl(350, 89%, 60%)" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CustomerSegments;
