import { Project } from "@/types/project";

export const healthInsuranceRisk: Project = {
  id: 1,
  slug: "health-insurance-risk",
  title: "End-to-End Data Pipeline & Analytics: Health Insurance Risk Assessment",
  category: "Business/Data Analysis",
  tech: ["MySQL", "Pentaho", "Power BI"],
  color: "bg-teal-100 text-teal-800",
  image: "/project-insurance.jpeg",
  shortDesc:
    "Built an end-to-end ETL pipeline, Star Schema data warehouse, and Power BI dashboard to translate lifestyle and sleep metrics into targeted insurance risk strategies.",
  fullDesc: `<strong>1. Project Overview</strong>
An end-to-end data engineering and business intelligence solution designed to evaluate customer health risks through lifestyle and sleep quality indicators. The objective is to shift the insurer's operating model from a reactive claim payer to a proactive health partner—mitigating future claim surges through targeted, risk-based policy design.

<strong>2. Business Problem</strong>
- How do daily physical activity and occupational stress correlate with clinical risk indicators such as sleep disorders, BMI, and heart rate?
- How can insurers move from generic plans to personalized products (e.g., critical illness vs. retirement funds) grounded in customer risk profiles?
- What preventive interventions can measurably reduce long-term hospitalization claims?

<strong>3. Technical Approach</strong>
<strong>- Data Ingestion & ETL (Pentaho):</strong> Extracted and integrated raw datasets from three separate source databases (<code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">db_demografi</code>, <code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">db_gaya_hidup</code>, and <code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">db_metrik_kesehatan</code>) using Pentaho Data Integration.
<strong>- Data Warehousing (MySQL):</strong> Designed a centralized Star Schema warehouse (<code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">db_sleep_health_and_lifestyle</code>) structured into three core tables:
<ul class="list-[circle] pl-6 my-2 space-y-1.5">
  <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">demographics</code> — Gender, age, and occupation.</li>
  <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">health_metrics</code> — BMI category, blood pressure, heart rate, and sleep disorder status.</li>
  <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lifestyle_sleep</code> — Daily activity volume and sleep duration metrics.</li>
</ul>
<strong>- Business Intelligence (Power BI):</strong> Connected the MySQL warehouse directly to Power BI to build an executive risk dashboard for underwriting and product strategy.

<strong>4. Key Insights & Business Recommendations</strong>
<strong>- Occupational Stress Risk:</strong> Sales Representatives, Scientists, and Nurses show the highest stress levels paired with the lowest sleep quality. <em>Action:</em> Bundle mental health counseling add-ons and prioritize critical illness coverage for high-stress cohorts.
<strong>- Clinical BMI Profiling:</strong> Sleep Apnea and Insomnia are concentrated in Overweight and Obese segments. <em>Action:</em> Introduce preventive premium discounts tied to verified fitness or nutrition programs to lower future severe claim liabilities.
<strong>- Age & Gender Activity Divergence (45+):</strong> Women aged 45+ average up to 10,000 daily steps, whereas men aged 45+ drop below 4,000 steps. <em>Action:</em> Target men 45+ with critical illness protection, position retirement/pension products for active women 45+, and engage the 30–45 cohort with gamified step-goal discounts.

<strong>5. Key Takeaways</strong>
Combines ETL engineering and dimensional modeling with commercial underwriting strategy—demonstrating how clean data architecture directly enables proactive risk management.`,
  link: "/docs/Health_Insurance_Risk_Analysis.pdf",
  linkLabel: "View Case Study Deck",
};