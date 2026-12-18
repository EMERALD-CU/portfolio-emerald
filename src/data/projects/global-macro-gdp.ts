import { Project } from "@/types/project";

export const globalMacroGdp: Project = {
  id: 4,
  slug: "global-macro-gdp",
  title: "Global Macroeconomic Analysis: Nominal GDP & Regional Benchmarking",
  category: "Data Visualization",
  tech: ["Excel", "Python", "Tableau"],
  color: "bg-emerald-100 text-emerald-800",
  image: "/project-gdp.jpeg",
  shortDesc:
    "Scraped, cleaned, and visualized global nominal GDP data in Tableau to benchmark wealth distribution, high-growth economies, and Indonesia's Asia-Pacific standing.",
  fullDesc: `<strong>1. Project Overview</strong>
A macroeconomic benchmarking study mapping global nominal GDP disparities, emerging-market growth momentum, and Indonesia's competitive position across the Asia-Pacific region through an interactive Tableau dashboard.

<strong>2. Business Problem</strong>
- How concentrated is global nominal GDP between developed and developing economies?
- Which countries show the fastest upward rank mobility globally?
- How does Indonesia's nominal economic output compare head-to-head with peer economies in the Asia-Pacific region?

<strong>3. Technical Approach</strong>
<strong>- Data Ingestion:</strong> Collected global macroeconomic records via web scraping in Python.
<strong>- Data Preprocessing:</strong> Cleaned formats, resolved missing values, and standardized country classifications in Microsoft Excel.
<strong>- Data Visualization:</strong> Designed an interactive Tableau dashboard combining KPI comparisons, treemap proportions, ranking bar charts, and global geospatial maps.

<strong>4. Key Insights</strong>
- <strong>Global Wealth Concentration:</strong> Developed economies account for 87.9M vs. 28.9M in developing nations, despite developing countries outnumbering developed ones 150 to 42.
- <strong>Top-Tier GDP Gap:</strong> The world's largest economies remain heavily dominated by developed nations with a wide nominal gap at the top.
- <strong>Emerging Growth Momentum:</strong> The fastest-rising global rankings occur exclusively among developing economies (ranked 60 and below), signaling strong growth velocity from smaller baselines.
- <strong>Regional Standing:</strong> Among 10 peer economies in the Asia-Pacific region, Indonesia ranks 3rd in nominal GDP, trailing only India and Australia.

<strong>5. Key Takeaways</strong>
Highlights end-to-end analytical storytelling—transforming scraped macroeconomic data into a clear visual benchmark of global inequality and regional competitiveness.`,
  link: "https://public.tableau.com/app/profile/emerald.alphante.reirezqi/viz/GDPNominalNegara/Dashboard1?publish=yes",
  linkLabel: "View Tableau Dashboard",
};