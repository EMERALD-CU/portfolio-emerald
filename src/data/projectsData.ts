export const projectsData = [
  {
    id: 1,
    title: "Global Macroeconomic Analysis: Nominal GDP Distribution & Regional Benchmarking",
    category: "Data Visualization",
    tech: ["Tools: ", "Excel", " | ", "Python", " | ", "Tableau"],
    color: "bg-blue-100 text-blue-700",
    image: "/project-gdp.jpeg",
    shortDesc: "Interactive visualizations of global macroeconomic analysis based on countries' nominal GDP data.",
    fullDesc: 
        `<strong>1. Project Overview</strong>
        This macroeconomic analytics project presents a comprehensive evaluation of the global nominal Gross Domestic Product (GDP) distribution. The primary focus is to map absolute economic disparities between developed and developing countries and identify growth trends across various regions. Additionally, the project conducts a specific benchmarking analysis to evaluate Indonesia's strategic position within the Asia-Pacific economic constellation.

        <strong>2. Problem Statement</strong>
        This analysis is designed to address the following strategic questions:
           
            - What is the extent of the wealth accumulation disparity (Nominal GDP) between developed and developing countries?
            - Which countries exhibit positive anomalies by experiencing the fastest economic ranking surges globally?
            - How does Indonesia's nominal economic strength compare head-to-head with its neighboring countries in the Asia-Pacific region?

        <strong>3. Methodology</strong>
        This project was executed using an end-to-end data pipeline approach, encompassing:

            <strong>- Data Ingestion:</strong> Utilizing web scraping techniques with Python to extract raw global macroeconomic data (based on IMF projections) from credible public sources.
            <strong>- Data Preprocessing:</strong> Leveraging Microsoft Excel for data cleaning, format normalization, missing value handling, and table restructuring to prepare the raw data for the analytics phase.
            <strong>- Data Visualization:</strong> Designing an interactive executive dashboard in Tableau to present key metric comparisons, comparative proportion charts (treemaps), GDP competition bar charts, and global geospatial mapping.

        <strong>4. Key Findings</strong>
        Based on the exploration of macroeconomic data visualizations, this analysis yields several crucial insights:

        1) There is a massive total GDP gap between developed and developing countries. The analysis reveals a structural irony: although the quantity of developing countries is three times larger (150 countries) than that of developed nations (42 countries), global wealth accumulation remains absolutely dominated by developed countries (87.9 million vs. 28.9 million).
        
        2) The top 10 global economies are predominantly dominated by developed nations (such as the US, Germany, Japan, and the UK). Furthermore, the bar chart visualization illustrates that the GDP value gaps between ranks within this Top 10 cohort are excessively wide (e.g., the massive margin between the United States at the top and China, along with the countries below them).
        
        3) The fastest economic rank acceleration trends occur exclusively within the developing countries group. This phenomenon is dominated by nations ranked 60th and below (such as Zimbabwe, Kyrgyzstan, Haiti, and Ghana), indicating high volatility and aggressive percentage growth potential in small-to-medium-scale economies.
        
        4) Through a head-to-head comparison with 10 neighboring and regional countries (India, Australia, Singapore, Thailand, Philippines, Vietnam, Malaysia, Papua New Guinea, Timor-Leste, and Palau), Indonesia's nominal GDP stands firmly in 3rd place. This power map confirms that Indonesia only trails regional giants like India and Australia, successfully maintaining a significant lead over its peers in the Southeast Asian region.

        <strong>5. Key Takeaways</strong>
        This project demonstrates that the global economic architecture remains heavily centralized around a few developed nations that monopolize wealth, despite the numerical advantage of developing countries. The extreme disparity within the Top 10 highlights a high barrier to entry for becoming an economic superpower. Nevertheless, the primary driver for growth acceleration is currently fueled by developing countries in the lower-middle ranks. On a regional level, these comparative metrics clearly validate Indonesia's status as one of the three major economic pillars in the region, highlighting its fundamental competitiveness within the Asia-Pacific geopolitical landscape.

        `,
    link: "https://public.tableau.com/app/profile/emerald.alphante.reirezqi/viz/GDPNominalNegara/Dashboard1?publish=yes"
  },
  {
    id: 2,
    title: "End-to-End Data Pipeline & Analytics: Health Insurance Risk Assessment",
    category: "Business/Data Analysis",
    tech: ["Tools: ", "MySQL", " | ", "Pentaho", " | ", "Power BI"],
    color: "bg-blue-100 text-blue-700",
    image: "/project-insurance.jpeg",
    shortDesc: "Business intelligence and data engineering workflow to analyze health insurance risks based on lifestyle and sleep quality metrics.",
    fullDesc:
        `<strong>1. Project Overview</strong>
        This data engineering and business intelligence project focuses on assessing customers' health risks based on lifestyle and sleep quality. The core vision of this project is to drive a business transformation: shifting the insurance company’s role from a reactive "hospital bill payer" to a proactive "lifestyle consultant." This approach creates a dual benefit: effectively mitigating potential future claim surges while actively ensuring better, long-term customer health through highly targeted product offerings.
       
        <strong>2. Problem Statement</strong>
        This analysis is designed to solve key business and risk management challenges:

            - How do daily lifestyle habits (physical activity) and occupational stress directly correlate with underlying medical conditions (sleep disorders, BMI, heart rate)?
            - How can the company transition from generic insurance policies to hyper-personalized offerings (e.g., critical illness vs. pension funds) based on individual clinical risk profiles?
            - How can data-driven preventive care strategies be designed to reduce future hospital claims?
                  
        <strong>3. Methodology</strong>
        This project demonstrates a robust Data Engineering and ETL (Extract, Transform, Load) workflow to prepare data for advanced analytics:

        <strong>- Data Ingestion:</strong> Extracted the raw lifestyle and sleep health dataset from Kaggle.
            <strong>- ETL Process (Pentaho):</strong> Executed a structured ETL workflow using Pentaho Data Integration. Data was extracted from three distinct initial databases (db_demografi, db_gaya_hidup, and db_metrik_kesehatan).
            <strong>- Data Warehousing & Modeling (MySQL):</strong> Built a new centralized data warehouse named db_sleep_health_and_lifestyle. Successfully implemented a Star Schema concept by orchestrating the output into three structured tables:
                <ul class="list-[circle] pl-6 my-2 space-y-2">
                  <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">demographics</code> (Gender, Age, Occupation)</li>
                  <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">health_metrics</code> (BMI_Category, Blood Pressure, Heart Rate, Sleep Disorder)</li>
                  <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lifestyle_sleep</code> (Daily activity and sleep duration metrics)</li>
                </ul>
            <strong>- Business Intelligence (Power BI):</strong> Connected the MySQL data warehouse to Power BI to design an interactive executive dashboard for visual storytelling and strategy formulation.
          
        <strong>4. Key Findings</strong>
        The dashboard revealed critical health anomalies that translated into direct actionable business strategies:

            <strong>1) Occupational Well-being & Stress:</strong>

            Insight: Professions such as Sales Representatives, Scientists, and Nurses exhibit significantly high stress levels, which directly correlate with their low average sleep quality.

            Strategy: Redesign policy packages for these high-stress professions by including free mental health counseling add-ons. Additionally, prioritize offering critical illness coverage to secure their financial safety against fatigue-induced medical emergencies.

            <strong>2) Clinical Risk Profiling (BMI vs. Sleep Disorders):</strong>

            Insight: Respiratory sleep disorders (Sleep Apnea) and Insomnia are heavily dominated by respondents in the Overweight and Obese BMI categories. Conversely, normal-weight individuals tend to be healthier or only experience mild insomnia.

            Strategy: Implement preventive care by offering premium discounts for overweight customers who actively participate in exercise or diet programs. This preventive step is far more cost-effective for the company than bearing the burden of severe hospital claims in the future.

            <strong>3) Demographic-Driven Physical Activity Trends:</strong>

            Insight: A stark behavioral contrast occurs at age 45+. Women (45+) become significantly more active, reaching up to 10,000 steps daily. In contrast, Men (45+) become highly sedentary, averaging less than 4,000 steps. Meanwhile, the productive age group (30-45 years) maintains a stable, moderate activity level.

            Strategy:

            - Target Men (45+): Aggressively offer Critical Illness Insurance to financially secure them against high risks associated with a sedentary lifestyle.

            - Target Women (45+): Prioritize offering Pension/Retirement Funds, as their highly active lifestyle strongly supports a longer life expectancy.

            - Target Productive Age (30-45): Introduce gamified insurance programs that offer monthly premium discounts for achieving daily walking goals, locking in healthy habits before they reach senior age.
              
        <strong>5. Key Takeaways</strong>
        This project perfectly marries data engineering with strategic business analytics. Technically, it demonstrates the ability to build a seamless end-to-end pipeline—from raw data extraction and Star Schema modeling in MySQL via Pentaho, to executive visualization in Power BI. Commercially, the analysis successfully translates complex health and lifestyle metrics into actionable, highly targeted insurance strategies that not only protect the company's future financial liabilities but also promote proactive customer wellness.
       
        `,
    link: "https://canva.link/l69nri2sd1mivga"
  },
  {
    id: 3,
    title: "E-Commerce Performance Analysis: Amazon Sale Report",
    category: "Data Visualization",
    tech: ["Tools: ", "Python", " | ", "Excel"],
    color: "bg-blue-100 text-blue-700",
    image: "/project-amazon.jpeg",
    shortDesc: "E-commerce performance analysis and data visualization to drive strategic recommendations for inventory optimization and market expansion.",
    fullDesc:
        `<strong>1. Project Overview</strong>
        This data analysis and visualization project leverages an e-commerce dataset from Kaggle to evaluate sales performance, product category dominance, and geographic market distribution on Amazon. The primary goal is to transform raw operational data into actionable business strategies focusing on inventory optimization, targeted marketing, and operational efficiency, including potential revenue expansion through B2B market segmentation.
       
        <strong>2. Problem Statement</strong>
        The analysis addresses several critical e-commerce operational challenges:

            - How can the business adapt its strategy after experiencing a massive, sudden surge in monthly sales?
            - Which specific product categories drive the most revenue, and how should inventory and advertising budgets be allocated to maximize ROI?
            - Which geographic regions yield the highest sales volume, and how can fulfillment models (Amazon vs. Merchant) be optimized to handle massive B2C demand efficiently?
       
        <strong>3. Methodology</strong>
        This project was executed through a structured, three-milestone data workflow:
            
            <strong>1) Data Architecture: </strong> Designed an Entity-Relationship Diagram (ERD) and performed relational modeling (normalization) to build a solid structural foundation for the raw Kaggle dataset.
            <strong>2) Data Engineering: </strong> Executed comprehensive data preprocessing and querying using Python and Excel to clean anomalies, handle missing values, and aggregate key business metrics.
            <strong>3) Business Intelligence: </strong> Developed an interactive dashboard to visualize trends and formulated strategic, data-driven business recommendations.
       
        <strong>4. Key Findings</strong>
            The analytical dashboard revealed crucial operational insights that translated into targeted strategies:
            
            <strong>1) Sales Trend & New Baseline Establishment:</strong>
            
            Insight: Sales skyrocketed dramatically in April 2022 (jumping from 100K to 28.8M) and stabilized at a high baseline (26.2M - 23.4M) in the following months.
            
            Strategy: Shift the business focus from aggressive customer acquisition to retention. Implement loyalty programs (e.g., next-purchase discounts) and leverage email marketing to drive repeat purchases from this massive new customer base.

            <strong>2) Product Pareto Principle (The Top 3 Drivers):</strong>
            
            Insight: Revenue is heavily concentrated in just three core categories: Set (39.1M), Kurta (21.2M), and Western Dress (11.2M), creating a massive disparity with other products.
            
            Strategy: Prioritize inventory stocking and focus digital ad spend exclusively on these top three categories. Utilize their popularity to initiate cross-selling strategies for complementary items like Tops or Bottoms.

            <strong>3) Geographic Market Concentration:</strong>
            
            Insight: The market is overwhelmingly dominated by two key states: Maharashtra (13.3M) and Karnataka (10.4M).

            Strategy: Reallocate marketing budgets from a generalized approach to highly targeted digital campaigns in these two core regions. Optimize local logistics in these states for faster delivery to boost customer satisfaction.

            <strong>4) Fulfillment Efficiency & B2B Expansion:</strong>
            
            Insight: The order volume is almost entirely B2C (99.2%) and is effectively managed by Amazon's fulfillment network (69.5%).

            Strategy: Continuously monitor FBA/FBM metrics to prevent spikes in canceled or returned orders. Simultaneously, the extreme dominance of B2C highlights a massive, untapped opportunity to strategize and expand the B2B segment (currently at 0.8%) for bulk revenue growth.
          
        <strong>5. Key Takeaways</strong>
        This project demonstrates a strong commercial awareness by translating raw e-commerce data into concrete business actions. By systematically organizing data (ERD & Normalization) and identifying core revenue drivers, the analysis provides clear directives for inventory prioritization, targeted marketing, and customer retention. It proves that maintaining operational efficiency and focusing resource allocation on core markets are just as critical to sustaining e-commerce success as top-line sales growth.
       
        `,
    link: "https://github.com/EMERALD-CU/amazon-sales-analysis.git"
  },
  {
    id: 4,
    title: "Optimizing Manufacturing Costs and Resource Allocation via Genetic Algorithms",
    category: "Machine Learning",
    tech: ["Tools: ", "Python", " | ", "Excel"],
    color: "bg-blue-100 text-blue-700",
    image: "/project-optimization.jpeg",
    shortDesc: "Computational simulations using Genetic Algorithms to optimize manufacturing bottlenecks and maximize resource allocation efficiency.",
    fullDesc:
        `<strong>1. Project Overview</strong>
        This operations research project focuses on solving complex resource allocation and manufacturing optimization problems by leveraging advanced numerical optimization methods, specifically Genetic Algorithms (GA). The core objective is to translate theoretical algorithmic concepts into practical computational simulations that effectively resolve industrial bottlenecks and maximize resource efficiency.
       
        <strong>2. Problem Statement</strong>
        The project was designed to address critical inefficiencies commonly found in industrial manufacturing:

            - How can raw material waste be minimized during the cutting process in furniture manufacturing?
            - How can operational bottlenecks in an automotive production line be identified and resolved to ensure smooth workflow?
            - How can workload distribution be optimized to strictly minimize operational penalty costs associated with resource overallocation or idle time?
                
        <strong>3. Methodology</strong>
        This project utilized computational simulations built with Python and Excel, applying a rigorously structured algorithmic approach:

            - Designed and developed custom Genetic Algorithm workflows from scratch.
            - Systematically coded and executed the algorithm's foundational components, including objective-driven fitness functions, Roulette Wheel selection, crossover techniques, and mutation rates.
            - Rigorously tailored the mathematical models and penalty logic to account for real-world operational constraints, ensuring the simulations reflected actual manufacturing environments rather than just theoretical ideal states.
       
        <strong>4. Key Findings</strong>
        The deployment of the genetic algorithm simulations yielded highly precise and actionable optimizations:

            <strong>- Automotive Line Optimization: </strong> The algorithm successfully identified and resolved operational bottlenecks within the automotive production line simulation. By optimizing the workload distribution, the model significantly minimized workload penalty costs and maximized throughput.
            <strong>- Material Yield Maximization: </strong> In the furniture manufacturing use case, the algorithm's crossover and mutation functions successfully generated optimal cutting patterns, maximizing material cutting efficiency to an impressive >96%, thereby drastically reducing raw material waste and operational costs.
            <strong>- Algorithmic Reliability: </strong> The implemented Roulette Wheel selection ensured optimal convergence, allowing the algorithm to consistently find high-quality solutions without getting trapped in local optima.
       
        <strong>5. Key Takeaways</strong>
        This project bridges the gap between complex computational logic and practical industrial applications. By successfully deploying Genetic Algorithms to solve tangible manufacturing bottlenecks, it demonstrates a strong capability in operations research, algorithmic problem-solving, and process optimization. The ability to model real-world constraints into mathematical fitness functions highlights a deep understanding of how advanced numerical methods can directly drive operational efficiency and cost reduction in a business setting.
       
        `,
    link: "https://ga-optimization-emerald.streamlit.app/"
  },
  {
    id: 5,
    title: "Predicting User Happiness",
    category: "Machine Learning",
    tech: ["Tools: ", "Python", " | ", "Pandas", " | ", "Scikit-Learn"],
    color: "bg-blue-100 text-blue-700",
    image: "/project-happiness.jpeg",
    shortDesc: "Predictive modeling using Python, Pandas, and Scikit-Learn to analyze the impact of social media interactions on mental health balance.",
    fullDesc:
        `<strong>1. Project Overview</strong>
        This machine learning project aims to predict user happiness indices by analyzing social media interaction patterns and mental health balance. The primary objective is to classify users' digital well-being levels, providing a data-driven approach to understanding how digital habits directly impact psychological health.
        
        <strong>2. Problem Statement</strong>
        With the rapid increase in digital consumption, understanding its psychological impact has become crucial. This project addresses the following key questions:

            - How do specific social media interaction patterns correlate with a user's overall happiness index?
            - Can we accurately predict a user's mental health balance and digital well-being using supervised machine learning based on their digital footprint?
        
        <strong>3. Methodology</strong>
        This project demonstrates a solid end-to-end machine learning workflow utilizing Python, Pandas, and Scikit-Learn:

            <strong>- Data Ingestion & Preprocessing:</strong> Extracted a comprehensive dataset from Kaggle, leveraging Pandas for data manipulation, cleaning, and feature engineering.
            <strong>- Model Architecture:</strong> Developed a supervised classification model utilizing the Decision Tree algorithm to map complex, non-linear relationships between social media habits and happiness levels.
            <strong>- Training & Evaluation:</strong> Implemented a rigorous 80:20 train-test split to train the model effectively while ensuring its ability to generalize to unseen data, thereby mitigating the risk of overfitting.

        <strong>4. Key Findings</strong>
        The deployment of the classification model yielded highly reliable predictive outcomes:

            - The Decision Tree model successfully classified users' digital well-being levels, achieving an outstanding 94% accuracy rate.
            - The model's reliability was rigorously validated using the F1-score metric (achieving 0.96 for the positive class), proving its precision and recall capabilities even in nuanced behavioral datasets.
            - Model analysis revealed that Sleep Quality and Stress Level are the strongest predictors of user happiness, heavily outweighing mere screen time duration.
            - The analysis effectively debunked the myth of absolute digital detox; the data demonstrated that users maintaining a balanced and moderated social media presence scored higher on the happiness index than those completely isolated.

        <strong>5. Key Takeaways</strong>
        This project highlights a strong proficiency in predictive modeling and supervised learning workflows. From data wrangling with Pandas to model deployment and evaluation using Scikit-Learn, it demonstrates a deep understanding of classification algorithms and performance validation (F1-score). Furthermore, it showcases the ability to apply data science techniques to solve impactful, real-world behavioral and psychological challenges.
        `,
    link: "https://github.com/EMERALD-CU/predicting-user-happiness.git"
  },
  {
    id: 6,
    title: "BERITA.IN - Mobile Computing App",
    category: "Mobile Development",
    tech: ["Tools: ", "Flutter", " | ", "Dart", " | ", "Figma"],
    color: "bg-blue-100 text-blue-700",
    image: "/project-berita-in.jpeg",
    shortDesc: "A comprehensive digital news application built with Flutter, featuring REST API integration and strictly adhering to MVVM architecture.",
    fullDesc:
        `<strong>1. Project Overview</strong>
        BERITA.IN is a comprehensive digital news application developed using the <strong>Flutter</strong> framework. This mobile computing project focuses on delivering real-time news through a seamless, interactive user interface. It demonstrates a strong proficiency in translating UI/UX designs (Figma) into functional applications while maintaining scalable and clean code architecture.
  
        <strong>2. Core Features & Technologies</strong>
        The application integrates several advanced mobile computing features to ensure a smooth user experience:

            <ul class="list-[circle] pl-8 my-2 space-y-2">
            <li><strong>Real-Time REST API Integration:</strong> Fetches and displays dynamic news data directly from the server, ensuring users receive up-to-date information.</li>
            <li><strong>Hardware Integration (Camera):</strong> Implemented the <code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">image_picker</code> library to access the device's camera hardware, allowing users to capture and update profile pictures within the <em>Berita.in Plus</em> menu.</li>
            <li><strong>Integrated Authentication & Local Storage:</strong> Features interactive Login and Register pages with custom Google Sign-In simulation dialogs. Utilizes <code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">SharedPreferences</code> for secure local storage to manage login states, store user emails, and maintain active authentication sessions.</li>
            <li><strong>Dynamic UI & Navigation:</strong> Features an interactive Bottom Navigation Bar with custom transitions, a horizontal category system with fade gradients, and a daily news archive search function utilizing a calendar picker (<code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">showDatePicker</code>).</li>
            </ul>
        
        <strong>3. Software Architecture</strong>
        To ensure code scalability and maintainability, the project strictly adheres to the <strong>Model-View-ViewModel (MVVM)</strong> architecture combined with the <strong>Provider</strong> state management. The Separation of Concerns (SoC) is structured as follows:

            <ul class="list-[circle] pl-8 my-2 space-y-2">
            <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lib/models/</code> : Defines data structures (e.g., news article models).</li>
            <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lib/viewmodels/</code> : Handles the business logic bridging data and UI via Provider.</li>
            <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lib/services/</code> : Manages external communication layers, including API and Authentication/Storage services.</li>
            <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lib/views/</code> : Contains the main UI screens (Login, Register, Home, Harian, Plus).</li>
            <li><code class="bg-slate-100 text-slate-800 font-mono px-1.5 py-0.5 rounded border border-slate-200 text-sm">lib/widgets/</code> : Houses independent, reusable UI components (custom dialogs, buttons, text fields).</li>
            </ul>

        <strong>4. Key Takeaways</strong>
        This project showcases a versatile engineering skillset. By successfully building BERITA.IN, it proves the capability to manage the entire mobile application lifecycle—from integrating remote APIs and managing complex application states with Provider, to implementing strict structural architectures like MVVM. It highlights an ability to build highly responsive, user-centric mobile applications that are both visually appealing and structurally sound.

        `,
    link: "https://github.com/EMERALD-CU/uts-mobile-computing-berita-in.git"
  },
];