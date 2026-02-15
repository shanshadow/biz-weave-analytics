import { forecastData, trendIndicators } from "@/data/mockData";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend,
} from "recharts";

const TrendsForecasting = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Trends & Forecasting Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Predictive analytics using time-series forecasting models
        </p>
      </div>

      {/* Trend Indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {trendIndicators.map((t, i) => {
          const isGood =
            t.metric === "Churn Rate" || t.metric === "Support Tickets"
              ? t.current < t.previous
              : t.current > t.previous;
          return (
            <div key={t.metric} className="glass-card rounded-lg p-4 opacity-0 animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <p className="text-xs text-muted-foreground mb-1">{t.metric}</p>
              <div className="flex items-end gap-2">
                <span className="text-xl font-bold font-mono-nums">
                  {t.metric.includes("Rate") ? `${t.current}%` : t.current.toLocaleString()}
                </span>
                <span className={`flex items-center gap-0.5 text-xs mb-0.5 ${isGood ? "text-kpi-up" : "text-kpi-down"}`}>
                  {isGood ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  vs {t.metric.includes("Rate") ? `${t.previous}%` : t.previous}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Forecast Chart */}
      <div className="glass-card rounded-lg p-5">
        <h3 className="text-sm font-semibold mb-1">Revenue Forecast — 6 Month Projection</h3>
        <p className="text-xs text-muted-foreground mb-4">
          ARIMA-based forecasting model with historical data overlay
        </p>
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 18%, 22%)" />
            <XAxis dataKey="month" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11 }} angle={-30} textAnchor="end" height={50} />
            <YAxis tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}K`} />
            <Tooltip contentStyle={{ background: "hsl(220, 22%, 14%)", border: "1px solid hsl(220, 18%, 22%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }} />
            <Legend />
            <Line type="monotone" dataKey="actual" stroke="hsl(217, 91%, 60%)" strokeWidth={2.5} dot={{ r: 3 }} name="Actual" />
            <Line type="monotone" dataKey="forecast" stroke="hsl(38, 92%, 50%)" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 3 }} name="Forecast" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Model Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-3">Data Mining Process Applied</h3>
          <div className="space-y-3">
            {[
              { step: "1. Business Understanding", desc: "Defined KPIs: revenue growth, customer retention, operational efficiency" },
              { step: "2. Data Understanding", desc: "Explored 12 months of transaction, customer, and feedback data" },
              { step: "3. Data Preparation", desc: "Cleaned nulls, normalized scales, engineered RFM features" },
              { step: "4. Modeling", desc: "K-Means clustering, Apriori association rules, ARIMA forecasting" },
              { step: "5. Evaluation", desc: "Silhouette score: 0.72, MAPE: 4.3%, Lift > 1.5 for all rules" },
              { step: "6. Deployment", desc: "Interactive dashboards with real-time KPI monitoring" },
            ].map((s) => (
              <div key={s.step}>
                <p className="text-xs font-medium text-primary">{s.step}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-3">Model Performance Metrics</h3>
          <div className="space-y-4">
            {[
              { model: "K-Means Clustering", metric: "Silhouette Score", value: 0.72, max: 1 },
              { model: "ARIMA Forecasting", metric: "MAPE", value: 4.3, max: 10 },
              { model: "Association Rules", metric: "Avg Lift", value: 2.15, max: 3 },
              { model: "Classification (Churn)", metric: "F1 Score", value: 0.84, max: 1 },
            ].map((m) => (
              <div key={m.model}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium">{m.model}</span>
                  <span className="text-muted-foreground font-mono-nums">{m.metric}: {m.value}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-1000"
                    style={{ width: `${(m.value / m.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendsForecasting;
