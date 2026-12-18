import { Project, ProjectCategory } from "@/types/project";
import { healthInsuranceRisk } from "./health-insurance-risk";
import { manufacturingGaOptimization } from "./manufacturing-ga-optimization";
import { amazonSalesReport } from "./amazon-sales-report";
import { globalMacroGdp } from "./global-macro-gdp";

export const projectsData: Project[] = [
  healthInsuranceRisk,
  manufacturingGaOptimization,
  amazonSalesReport,
  globalMacroGdp,
];

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Business/Data Analysis",
  "Machine Learning",
  "Data Visualization",
];