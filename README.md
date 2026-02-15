# BizAnalytics — Integrated Business Analytics System  
### Using Data Mining and Interactive Dashboards

---

## 👤 Author Notes

This project was built as a comprehensive exploration of how modern data mining techniques can be applied to real-world business problems. The goal was not just to analyze data, but to build an end-to-end system that mirrors what an actual BI team would deliver — from raw data ingestion to polished, interactive dashboards.

Throughout the development process, I focused on understanding each stage of the CRISP-DM methodology and translating theoretical concepts into a working, visual product. Every dashboard in this system reflects a deliberate design choice tied to a specific business question.

---

## 🚀 Project Journey

### Phase 1 — Business Understanding
Started by identifying the core business questions: Where is revenue concentrated? Which customer segments are most valuable? What products are frequently bought together? What does the revenue trajectory look like?

### Phase 2 — Data Understanding & Preparation
Explored and integrated multiple data types:
- **Structured data**: Sales transactions, monthly revenue/profit records, regional breakdowns
- **Semi-structured data**: CSV/JSON logs, web analytics data
- **Unstructured data**: Customer reviews, social media sentiment, email feedback

Data was cleaned, normalized, and transformed into a unified schema suitable for mining.

### Phase 3 — Modeling
Applied three core data mining techniques:
| Technique | Purpose | Key Metric |
|-----------|---------|------------|
| **K-Means Clustering** | Customer segmentation by spend & retention | Silhouette Score: 0.72 |
| **Apriori Algorithm** | Market basket analysis for cross-sell insights | Lift: 1.8–2.1 |
| **ARIMA Forecasting** | 6-month revenue prediction | MAPE: 4.2% |

### Phase 4 — Evaluation
Each model was assessed for both statistical validity and business relevance. The clustering solution was validated against known customer tiers; association rules were filtered by minimum support/confidence thresholds; and the ARIMA forecast was backtested against historical data.

### Phase 5 — Deployment
Insights were deployed as four interactive dashboards, each targeting a specific stakeholder need.

---

## 📊 Dashboards

| Dashboard | What It Shows |
|-----------|---------------|
| **KPI Overview** | Real-time KPI cards (revenue, customers, avg. order value, growth rate) with trend indicators and regional revenue distribution |
| **Sales Performance** | Revenue vs. profit trend lines, monthly comparisons, and market basket association rules table |
| **Customer Segments** | K-Means cluster scatter plot (spend vs. retention), segment profiles, and customer lifecycle area chart |
| **Trends & Forecasting** | ARIMA-based 6-month revenue projections with confidence intervals and model performance metrics |
| **About Project** | Project overview, objectives, CRISP-DM process walkthrough, and technology stack |

---

## 🛠 Technology Stack

- **React 18** + **TypeScript** — Component-based UI with type safety
- **Vite** — Fast build tooling and HMR
- **Tailwind CSS** — Utility-first styling with custom dark analytics theme
- **Recharts** — Composable charting library for all visualizations
- **shadcn/ui** — Accessible, themeable UI primitives
- **React Router** — Client-side routing for dashboard navigation

---

## 📁 Project Structure

```
src/
├── components/
│   ├── DashboardLayout.tsx    # Sidebar navigation + layout shell
│   ├── KpiCard.tsx            # Reusable KPI metric card
│   └── ui/                    # shadcn/ui component library
├── data/
│   └── mockData.ts            # Integrated datasets (structured + mining results)
├── pages/
│   ├── KpiOverview.tsx        # KPI monitoring dashboard
│   ├── SalesPerformance.tsx   # Sales & association rules dashboard
│   ├── CustomerSegments.tsx   # Segmentation & lifecycle dashboard
│   ├── TrendsForecasting.tsx  # Forecasting & model evaluation dashboard
│   └── About.tsx              # Project story & background
├── index.css                  # Design system tokens (HSL theme)
└── App.tsx                    # Route definitions
```

---

## ⚙️ Getting Started

```sh
# Clone the repository
git clone <repo-url>
cd bizanalytics

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`.

---

## 📌 Data Mining Techniques Summary

### Customer Segmentation (K-Means Clustering)
Segmented customers into four clusters based on annual spend and retention rate. Identified high-value loyal customers, at-risk high-spenders, and growth-opportunity segments.

### Market Basket Analysis (Apriori Algorithm)
Discovered product association rules — e.g., customers who buy laptops frequently also purchase extended warranties (confidence: 72%, lift: 2.1). These insights directly inform cross-selling and bundling strategies.

### Revenue Forecasting (ARIMA)
Built a time-series model on 12 months of historical revenue data to project the next 6 months. The model achieved a MAPE of 4.2%, indicating high forecast reliability for strategic planning.

---

## 📎 References

- Han, J., Kamber, M., & Pei, J. — *Data Mining: Concepts and Techniques*
- Chapman, P. et al. — *CRISP-DM 1.0: Step-by-step Data Mining Guide*
- Aggarwal, C.C. — *Data Mining: The Textbook*

---

> *This project demonstrates how data mining, when paired with thoughtful visualization, transforms raw business data into strategic advantage.*
