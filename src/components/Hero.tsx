import Link from "next/link";
import { FiArrowRight, FiGithub, FiLinkedin } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center min-h-[90vh]"
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          Open to Data Analyst &amp; BI Opportunities
        </span>

        <p className="text-emerald-600 font-semibold tracking-wide uppercase mb-2 text-sm">
          Hello, I&apos;m
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-5 leading-tight lg:leading-[1.1]">
          Emerald Alphante Reirezqi
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-600 mb-6 leading-tight">
          Data Science &amp; Analytics Enthusiast
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl leading-relaxed">
          Leveraging 4+ years of hands-on experience in manufacturing and logistics to drive data-informed decisions. Focused on transforming operational data into actionable insights through BI pipelines, analytics, and machine learning.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="#projects"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm shadow-emerald-200"
          >
            View My Work <FiArrowRight />
          </Link>
          <a
            href="https://github.com/EMERALD-CU"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <FiGithub className="text-xl" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/emerald-ar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <FiLinkedin className="text-xl text-emerald-700" /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}