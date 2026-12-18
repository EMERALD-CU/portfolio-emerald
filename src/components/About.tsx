import Image from "next/image";

const skillGroups = [
  {
    label: "Programming & ML",
    items: ["Python", "SQL", "Pandas", "Scikit-Learn", "Machine Learning"],
  },
  {
    label: "BI & Data Engineering",
    items: ["Power BI", "Tableau", "MySQL", "Pentaho", "Excel"],
  },
  {
    label: "Workflow & Design",
    items: ["GitHub", "Streamlit", "Figma"],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white px-4 sm:px-6 lg:px-8 border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-3/5">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-emerald-600 rounded-full"></span>
              About Me
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              I am a Data Science undergraduate with over 4 years of practical experience in the manufacturing industry across Production and Logistics. Working directly on the shop floor and within supply chain workflows gives me a grounded perspective on real-world operational bottlenecks and efficiency challenges.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              My portfolio documents end-to-end projects spanning ETL data warehousing, interactive executive dashboards, e-commerce analytics, and numerical optimization models.
            </p>

            <div className="pt-6 border-t border-slate-100 space-y-5">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Core Tools &amp; Skills
              </h3>
              <div className="space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <p className="text-xs font-medium text-slate-500 mb-2">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors px-3.5 py-1.5 rounded-lg text-sm font-medium border border-slate-200 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/5 flex justify-center mt-8 md:mt-0">
            <div className="w-72 h-72 bg-slate-200 rounded-2xl rotate-2 shadow-lg border-4 border-white ring-1 ring-slate-200 relative overflow-hidden transition-transform hover:rotate-0 duration-500">
              <Image
                src="/profile.jpeg"
                alt="Emerald Alphante Reirezqi"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 288px"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}