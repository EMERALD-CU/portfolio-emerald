export type ProjectCategory =
  | "Business/Data Analysis"
  | "Machine Learning"
  | "Data Visualization";

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  tech: string[];
  color: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  link: string;
  linkLabel: string;
}