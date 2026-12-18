import { Project } from "@/types/project";

export const manufacturingGaOptimization: Project = {
  id: 2,
  slug: "manufacturing-ga-optimization",
  title: "Manufacturing Cost & Resource Optimization via Genetic Algorithms",
  category: "Machine Learning",
  tech: ["Python", "Excel", "Streamlit"],
  color: "bg-indigo-100 text-indigo-800",
  image: "/project-optimization.jpeg",
  shortDesc:
    "Developed custom Genetic Algorithm simulations in Python and Streamlit, achieving >96% material cutting yield and resolving production line bottlenecks.",
  fullDesc: `<strong>1. Project Overview</strong>
An operations research project applying custom Genetic Algorithms (GA) to solve real-world industrial optimization challenges. Deployed as an interactive Streamlit application, the simulations model production constraints to minimize material waste, balance workloads, and reduce penalty costs.

<strong>2. Business Problem</strong>
- How can raw material waste be minimized during sheet-cutting operations in furniture manufacturing?
- How can production bottlenecks on an automotive assembly line be identified and rebalanced to maximize throughput?
- How can workload allocation be optimized to avoid penalty costs caused by resource overallocation or idle capacity?

<strong>3. Technical Approach</strong>
- Built end-to-end Genetic Algorithm pipelines from scratch in Python, validated alongside Excel operational models.
- Implemented custom objective-driven fitness functions, Roulette Wheel selection, crossover operators, and mutation controls.
- Encoded real-world operational constraints and penalty weights directly into the mathematical model so outputs remain feasible on the shop floor.

<strong>4. Key Results & Impact</strong>
<strong>- Material Yield Maximization:</strong> Optimized cutting patterns in the furniture manufacturing simulation reached <strong>>96% material efficiency</strong>, substantially cutting raw material waste.
<strong>- Assembly Line Balancing:</strong> Identified and resolved bottlenecks in the automotive line model, minimizing workload penalty costs while improving line throughput.
<strong>- Consistent Convergence:</strong> Roulette Wheel selection paired with tuned mutation rates prevented premature convergence to local optima across repeated simulation runs.

<strong>5. Key Takeaways</strong>
Bridges algorithmic optimization with practical manufacturing realities—translating operational constraints into measurable cost reduction and resource efficiency.`,
  link: "https://ga-optimization-emerald.streamlit.app/",
  linkLabel: "Try Live App",
};