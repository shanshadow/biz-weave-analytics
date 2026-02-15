// ============ SALES DATA ============
export const monthlySales = [
  { month: "Jan", revenue: 42000, profit: 12600, orders: 320, target: 45000 },
  { month: "Feb", revenue: 48000, profit: 15360, orders: 365, target: 45000 },
  { month: "Mar", revenue: 51000, profit: 16830, orders: 410, target: 50000 },
  { month: "Apr", revenue: 46000, profit: 13800, orders: 350, target: 50000 },
  { month: "May", revenue: 55000, profit: 18700, orders: 440, target: 52000 },
  { month: "Jun", revenue: 62000, profit: 21700, orders: 495, target: 55000 },
  { month: "Jul", revenue: 58000, profit: 19720, orders: 465, target: 55000 },
  { month: "Aug", revenue: 67000, profit: 24120, orders: 530, target: 60000 },
  { month: "Sep", revenue: 72000, profit: 27360, orders: 570, target: 60000 },
  { month: "Oct", revenue: 69000, profit: 25530, orders: 548, target: 65000 },
  { month: "Nov", revenue: 78000, profit: 30420, orders: 620, target: 70000 },
  { month: "Dec", revenue: 85000, profit: 34000, orders: 680, target: 75000 },
];

export const productSales = [
  { product: "Electronics", sales: 245000, growth: 12.5 },
  { product: "Apparel", sales: 178000, growth: 8.3 },
  { product: "Home & Garden", sales: 134000, growth: -2.1 },
  { product: "Sports", sales: 98000, growth: 15.7 },
  { product: "Books & Media", sales: 67000, growth: -5.4 },
  { product: "Health", sales: 112000, growth: 22.1 },
];

export const regionSales = [
  { name: "North America", value: 38 },
  { name: "Europe", value: 28 },
  { name: "Asia Pacific", value: 22 },
  { name: "Latin America", value: 8 },
  { name: "Middle East", value: 4 },
];

// ============ CUSTOMER DATA ============
export const customerSegments = [
  { segment: "High Value", count: 1250, avgSpend: 850, retention: 92, color: "hsl(217, 91%, 60%)" },
  { segment: "Regular", count: 4800, avgSpend: 320, retention: 74, color: "hsl(160, 84%, 39%)" },
  { segment: "Occasional", count: 8200, avgSpend: 120, retention: 45, color: "hsl(38, 92%, 50%)" },
  { segment: "At Risk", count: 2100, avgSpend: 80, retention: 22, color: "hsl(350, 89%, 60%)" },
  { segment: "New", count: 3400, avgSpend: 200, retention: 58, color: "hsl(263, 70%, 50%)" },
];

export const customerBehavior = [
  { month: "Jan", newCustomers: 280, returning: 520, churned: 45 },
  { month: "Feb", newCustomers: 310, returning: 540, churned: 38 },
  { month: "Mar", newCustomers: 345, returning: 580, churned: 52 },
  { month: "Apr", newCustomers: 290, returning: 560, churned: 60 },
  { month: "May", newCustomers: 380, returning: 610, churned: 42 },
  { month: "Jun", newCustomers: 420, returning: 650, churned: 35 },
  { month: "Jul", newCustomers: 395, returning: 640, churned: 48 },
  { month: "Aug", newCustomers: 450, returning: 690, churned: 30 },
  { month: "Sep", newCustomers: 480, returning: 720, churned: 28 },
  { month: "Oct", newCustomers: 460, returning: 710, churned: 32 },
  { month: "Nov", newCustomers: 520, returning: 760, churned: 25 },
  { month: "Dec", newCustomers: 580, returning: 810, churned: 22 },
];

export const satisfactionData = [
  { rating: "Very Satisfied", count: 3200 },
  { rating: "Satisfied", count: 4500 },
  { rating: "Neutral", count: 2100 },
  { rating: "Dissatisfied", count: 800 },
  { rating: "Very Dissatisfied", count: 250 },
];

// ============ FORECASTING DATA ============
export const forecastData = [
  { month: "Jan 25", actual: 42000, forecast: null },
  { month: "Feb 25", actual: 48000, forecast: null },
  { month: "Mar 25", actual: 51000, forecast: null },
  { month: "Apr 25", actual: 46000, forecast: null },
  { month: "May 25", actual: 55000, forecast: null },
  { month: "Jun 25", actual: 62000, forecast: null },
  { month: "Jul 25", actual: 58000, forecast: null },
  { month: "Aug 25", actual: 67000, forecast: null },
  { month: "Sep 25", actual: 72000, forecast: null },
  { month: "Oct 25", actual: 69000, forecast: 68000 },
  { month: "Nov 25", actual: 78000, forecast: 76000 },
  { month: "Dec 25", actual: 85000, forecast: 82000 },
  { month: "Jan 26", actual: null, forecast: 88000 },
  { month: "Feb 26", actual: null, forecast: 92000 },
  { month: "Mar 26", actual: null, forecast: 96000 },
  { month: "Apr 26", actual: null, forecast: 91000 },
  { month: "May 26", actual: null, forecast: 99000 },
  { month: "Jun 26", actual: null, forecast: 105000 },
];

export const trendIndicators = [
  { metric: "Revenue Growth", current: 14.2, previous: 11.8, trend: "up" as const },
  { metric: "Customer Acquisition", current: 580, previous: 460, trend: "up" as const },
  { metric: "Avg Order Value", current: 127, previous: 132, trend: "down" as const },
  { metric: "Churn Rate", current: 3.2, previous: 4.1, trend: "up" as const },
  { metric: "Conversion Rate", current: 4.8, previous: 4.2, trend: "up" as const },
  { metric: "Support Tickets", current: 145, previous: 180, trend: "up" as const },
];

// ============ KPI DATA ============
export const kpiData = {
  totalRevenue: { value: 733000, change: 14.2, target: 700000 },
  totalOrders: { value: 5793, change: 8.7, target: 5500 },
  avgOrderValue: { value: 126.5, change: -3.8, target: 130 },
  customerLifetimeValue: { value: 1840, change: 6.2, target: 1800 },
  netPromoterScore: { value: 72, change: 4.5, target: 70 },
  operationalEfficiency: { value: 87.3, change: 2.1, target: 85 },
};

export const weeklyActivity = [
  { day: "Mon", sessions: 1250, conversions: 62 },
  { day: "Tue", sessions: 1380, conversions: 71 },
  { day: "Wed", sessions: 1420, conversions: 68 },
  { day: "Thu", sessions: 1310, conversions: 59 },
  { day: "Fri", sessions: 1190, conversions: 55 },
  { day: "Sat", sessions: 890, conversions: 38 },
  { day: "Sun", sessions: 780, conversions: 32 },
];

// ============ ASSOCIATION RULES (Market Basket) ============
export const associationRules = [
  { antecedent: "Laptop", consequent: "Laptop Bag", support: 0.32, confidence: 0.78, lift: 2.4 },
  { antecedent: "Phone", consequent: "Phone Case", support: 0.45, confidence: 0.82, lift: 1.8 },
  { antecedent: "Camera", consequent: "Memory Card", support: 0.28, confidence: 0.71, lift: 2.1 },
  { antecedent: "Shoes", consequent: "Socks", support: 0.38, confidence: 0.65, lift: 1.6 },
  { antecedent: "Shirt", consequent: "Tie", support: 0.22, confidence: 0.58, lift: 2.8 },
  { antecedent: "TV", consequent: "HDMI Cable", support: 0.35, confidence: 0.74, lift: 2.2 },
];
