import { Project } from "@/types/project";

export const amazonSalesReport: Project = {
  id: 3,
  slug: "amazon-sales-report",
  title: "E-Commerce Performance Analysis: Amazon Sales Report",
  category: "Data Visualization",
  tech: ["Python", "Excel"],
  color: "bg-emerald-100 text-emerald-800",
  image: "/project-amazon.jpeg",
  shortDesc:
    "Modeled and analyzed Amazon e-commerce sales data to uncover Pareto revenue drivers, regional demand hubs, and untapped B2B expansion opportunities.",
  fullDesc: `<strong>1. Project Overview</strong>
A commercial analytics project evaluating sales trends, product concentration, fulfillment performance, and geographic demand across an Amazon e-commerce dataset. The analysis converts raw transactional records into concrete recommendations for inventory planning, marketing allocation, and channel growth.

<strong>2. Business Problem</strong>
- How should the business sustain momentum after an abrupt monthly revenue surge?
- Which product categories and regions generate the majority of revenue, and how should inventory and ad spend be prioritized?
- How effectively do fulfillment channels (Amazon vs. Merchant) serve current demand, and where are the untapped growth segments?

<strong>3. Technical Approach</strong>
<strong>- Data Architecture:</strong> Designed an Entity-Relationship Diagram (ERD) and normalized the raw Kaggle dataset to enforce clean relational integrity.
<strong>- Data Processing:</strong> Cleaned anomalies, handled missing values, and aggregated commercial KPIs using Python and Excel.
<strong>- Analytical Reporting:</strong> Built visual breakdowns of revenue trends, category Pareto curves, geographic distribution, and fulfillment ratios.

<strong>4. Key Insights & Business Recommendations</strong>
<strong>- Post-Surge Retention:</strong> Revenue jumped from 100K to 28.8M in April 2022 and stabilized at a high baseline (23.4M–26.2M). <em>Action:</em> Pivot focus toward repeat-purchase retention via loyalty discounts and targeted email campaigns.
<strong>- Product Pareto Concentration:</strong> Three categories—Set (39.1M), Kurta (21.2M), and Western Dress (11.2M)—dominate total revenue. <em>Action:</em> Prioritize stock depth and ad budget on these core lines while cross-selling complementary items (Tops, Bottoms).
<strong>- Regional Demand Hubs:</strong> Maharashtra (13.3M) and Karnataka (10.4M) lead order volume. <em>Action:</em> Focus localized digital campaigns and faster last-mile logistics in these two priority states.
<strong>- Fulfillment & B2B Opportunity:</strong> Orders are 99.2% B2C and 69.5% fulfilled by Amazon. <em>Action:</em> Track FBA/FBM cancellation rates closely while developing a dedicated strategy to grow the underutilized B2B segment (currently 0.8%).

<strong>5. Key Takeaways</strong>
Demonstrates strong commercial acumen by pairing structured data modeling with clear inventory, marketing, and channel-expansion priorities.`,
  link: "https://github.com/EMERALD-CU/amazon-sales-analysis",
  linkLabel: "View GitHub Repository",
};