import { Database, Target, Layers, BarChart3, CheckCircle, Workflow } from "lucide-react";

const miningSteps = [
  {
    icon: Target,
    title: "Business Understanding",
    description: "Defined business goals around revenue optimization, customer retention, and operational efficiency. Established KPIs and success criteria aligned with stakeholder needs.",
  },
  {
    icon: Database,
    title: "Data Understanding",
    description: "Explored structured (sales records, transactions), semi-structured (CSV/JSON logs), and unstructured data (customer reviews, social media) from multiple business sources.",
  },
  {
    icon: Layers,
    title: "Data Preparation",
    description: "Performed data cleaning, missing value imputation, outlier treatment, feature engineering, normalization, and integration of heterogeneous data sources into a unified schema.",
  },
  {
    icon: Workflow,
    title: "Modeling",
    description: "Applied K-Means clustering for customer segmentation, Apriori algorithm for market basket analysis, and ARIMA time-series forecasting for revenue prediction.",
  },
  {
    icon: CheckCircle,
    title: "Evaluation",
    description: "Assessed models using Silhouette Score (0.72), Support/Confidence/Lift metrics, and MAPE (4.2%). Validated business relevance of extracted patterns.",
  },
  {
    icon: BarChart3,
    title: "Deployment",
    description: "Delivered insights through four interactive dashboards — KPI Overview, Sales Performance, Customer Segments, and Trends & Forecasting — enabling data-driven decisions.",
  },
];

const About = () => {
  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      {/* Hero */}
      <div className="glass-card rounded-xl p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto">
          <Database className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">
          Integrated Business Analytics System
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Using Data Mining and Interactive Dashboards
        </p>
      </div>

      {/* Project Overview */}
      <section className="glass-card rounded-xl p-6 space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Project Overview</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Modern organizations generate vast amounts of data from transactional databases, customer feedback, 
          social media platforms, and external market reports. This project addresses the challenge of integrating, 
          analyzing, and transforming diverse data into actionable insights through a comprehensive business 
          analytics system. It applies the complete data mining process — from collection and cleaning to modeling 
          and deployment — and presents results through interactive dashboards that help stakeholders identify KPIs, 
          customer behavior patterns, sales trends, and operational inefficiencies.
        </p>
      </section>

      {/* Objectives */}
      <section className="glass-card rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Project Objectives</h2>
        <ul className="space-y-2.5">
          {[
            "Collect and integrate structured, semi-structured, and unstructured data from multiple business sources.",
            "Apply the full data mining process: understanding, preparation, modeling, evaluation, and deployment.",
            "Perform descriptive, diagnostic, and predictive analytics using appropriate data mining techniques.",
            "Design and develop interactive dashboards for visualizing KPIs, trends, and patterns.",
            "Provide actionable insights that support business decision-making.",
          ].map((obj, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 text-[10px] font-bold">
                {i + 1}
              </span>
              {obj}
            </li>
          ))}
        </ul>
      </section>

      {/* Data Mining Process */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground px-1">Data Mining Process (CRISP-DM)</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {miningSteps.map((step, i) => (
            <div key={i} className="glass-card rounded-xl p-5 space-y-2.5 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
                  <step.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Step {i + 1}</p>
                  <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="glass-card rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Technology Stack</h2>
        <div className="flex flex-wrap gap-2">
          {["React", "TypeScript", "Tailwind CSS", "Recharts", "Vite", "shadcn/ui", "K-Means Clustering", "Apriori Algorithm", "ARIMA Forecasting"].map((tech) => (
            <span key={tech} className="px-3 py-1.5 rounded-full bg-muted text-xs font-medium text-muted-foreground border border-border">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
