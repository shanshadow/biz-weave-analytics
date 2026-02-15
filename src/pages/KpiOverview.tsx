import KpiCard from "@/components/KpiCard";
import { kpiData, weeklyActivity, monthlySales, regionSales } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area,
} from "recharts";

const COLORS = [
  "hsl(217, 91%, 60%)", "hsl(160, 84%, 39%)", "hsl(38, 92%, 50%)",
  "hsl(350, 89%, 60%)", "hsl(263, 70%, 50%)",
];

const fmt = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : `$${n}`;

const KpiOverview = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">KPI Monitoring Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time key performance indicators across all business units
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <KpiCard title="Total Revenue" value={fmt(kpiData.totalRevenue.value)} change={kpiData.totalRevenue.change} target={fmt(kpiData.totalRevenue.target)} delay={0} />
        <KpiCard title="Total Orders" value={kpiData.totalOrders.value.toLocaleString()} change={kpiData.totalOrders.change} target={kpiData.totalOrders.target.toLocaleString()} delay={80} />
        <KpiCard title="Avg Order Value" value={`$${kpiData.avgOrderValue.value}`} change={kpiData.avgOrderValue.change} target={`$${kpiData.avgOrderValue.target}`} delay={160} />
        <KpiCard title="Customer LTV" value={`$${kpiData.customerLifetimeValue.value}`} change={kpiData.customerLifetimeValue.change} target={`$${kpiData.customerLifetimeValue.target}`} delay={240} />
        <KpiCard title="Net Promoter Score" value={`${kpiData.netPromoterScore.value}`} change={kpiData.netPromoterScore.change} target={`${kpiData.netPromoterScore.target}`} delay={320} />
        <KpiCard title="Operational Efficiency" value={`${kpiData.operationalEfficiency.value}%`} change={kpiData.operationalEfficiency.change} target={`${kpiData.operationalEfficiency.target}%`} delay={400} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Trend */}
        <div className="lg:col-span-2 glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-4">Monthly Revenue vs Target</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlySales}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
              <XAxis dataKey="month" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
              <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}K`} />
              <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
              <Area type="monotone" dataKey="revenue" stroke="hsl(217, 91%, 60%)" fill="url(#revGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="target" stroke="hsl(38, 92%, 50%)" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Regional Split */}
        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-4">Revenue by Region</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={regionSales} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                {regionSales.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {regionSales.map((r, i) => (
              <div key={r.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  {r.name}
                </span>
                <span className="font-mono-nums text-muted-foreground">{r.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="glass-card rounded-lg p-5">
        <h3 className="text-sm font-semibold mb-4">Weekly Activity — Sessions & Conversions</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weeklyActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
            <XAxis dataKey="day" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
            <YAxis yAxisId="left" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
            <Bar yAxisId="left" dataKey="sessions" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} opacity={0.8} />
            <Bar yAxisId="right" dataKey="conversions" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default KpiOverview;
