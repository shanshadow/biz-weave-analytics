import { monthlySales, productSales, associationRules } from "@/data/mockData";
import KpiCard from "@/components/KpiCard";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

const SalesPerformance = () => {
  const totalRev = monthlySales.reduce((s, m) => s + m.revenue, 0);
  const totalProfit = monthlySales.reduce((s, m) => s + m.profit, 0);
  const totalOrders = monthlySales.reduce((s, m) => s + m.orders, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Sales Performance Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">Detailed sales analytics and product performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard title="Annual Revenue" value={`$${(totalRev / 1000).toFixed(0)}K`} change={14.2} delay={0} />
        <KpiCard title="Total Profit" value={`$${(totalProfit / 1000).toFixed(0)}K`} change={18.5} delay={80} />
        <KpiCard title="Total Orders" value={totalOrders.toLocaleString()} change={8.7} delay={160} />
      </div>

      {/* Revenue & Profit Line Chart */}
      <div className="glass-card rounded-lg p-5">
        <h3 className="text-sm font-semibold mb-4">Revenue & Profit Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlySales}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
            <XAxis dataKey="month" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} />
            <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}K`} />
            <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="hsl(217, 91%, 60%)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="profit" stroke="hsl(160, 84%, 39%)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="target" stroke="hsl(38, 92%, 50%)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Product Performance */}
        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-4">Sales by Product Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={productSales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
              <XAxis type="number" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}K`} />
              <YAxis type="category" dataKey="product" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} width={100} />
              <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
              <Bar dataKey="sales" fill="hsl(217, 91%, 60%)" radius={[0, 4, 4, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>

          {/* Growth indicators */}
          <div className="mt-4 space-y-2">
            {productSales.map((p) => (
              <div key={p.product} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{p.product}</span>
                <span className={`flex items-center gap-1 font-medium ${p.growth > 0 ? "text-kpi-up" : "text-kpi-down"}`}>
                  {p.growth > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {p.growth > 0 ? "+" : ""}{p.growth}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Association Rules */}
        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-1">Market Basket Analysis</h3>
          <p className="text-xs text-muted-foreground mb-4">Association rules from transaction data mining</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">If bought</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Then buys</th>
                  <th className="text-right py-2 text-muted-foreground font-medium">Conf.</th>
                  <th className="text-right py-2 text-muted-foreground font-medium">Lift</th>
                </tr>
              </thead>
              <tbody>
                {associationRules.map((rule) => (
                  <tr key={rule.antecedent} className="border-b border-border/50">
                    <td className="py-2.5 font-medium">{rule.antecedent}</td>
                    <td className="py-2.5">{rule.consequent}</td>
                    <td className="py-2.5 text-right font-mono-nums">{(rule.confidence * 100).toFixed(0)}%</td>
                    <td className="py-2.5 text-right font-mono-nums text-accent">{rule.lift.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesPerformance;
