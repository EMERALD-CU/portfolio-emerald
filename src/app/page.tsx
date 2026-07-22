"use client";
import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { FiMail, FiGithub, FiLinkedin, FiArrowRight, FiX, FiExternalLink } from "react-icons/fi";
import Link from "next/link";
import { projectsData } from "@/data/projectsData";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isImageExpanded, setIsImageExpanded] = useState(false);
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center min-h-[90vh]">
        <div className="max-w-3xl">
          <p className="text-blue-600 font-semibold tracking-wide uppercase mb-3">
            Hello, I’m
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight lg:leading-[1.1]">
            Emerald Alphante Reirezqi
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-600 mb-6 leading-tight">
            Data Science Enthusiast
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl leading-relaxed">
            A data enthusiast leveraging 4+ years of background in manufacturing and logistics to drive data-informed decisions. Passionate about uncovering insights and optimizing systems through advanced analytics and modern technology.
          </p>
          <div className="flex gap-4">
            <Link href="#projects" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2">
              View My Work <FiArrowRight />
            </Link>
            <Link href="https://github.com/EMERALD-CU" target="_blank" className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2">
              <FiGithub className="text-xl" /> GitHub
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                About Me
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                I am a Data Science student with over 4 years of practical experience in the manufacturing industry (Production & Logistics). Working directly with supply chain processes has given me a unique perspective on real-world business efficiency challenges in the field.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Through this digital space, I document my journey in integrating industry-specific knowledge with analytical expertise. The portfolio below showcases a diverse range of my work: from extracting actionable business insights, designing data visualizations, and developing this independent website, to building machine learning models for predictive analytics. I am well-prepared to bring this collaborative approach to roles such as Business Analyst, Data Analyst, or Data Scientist.
              </p>
              <div className="mt-8 pt-8 border-t border-slate-100">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Key Tools & Skills
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    // Programming & Database
                    "Python", "SQL", "TypeScript", 
                    // Data Analytics & BI
                    "Power BI", "Tableau", "Excel", "RapidMiner",
                    // Development & Environment
                    "Google Colaboratory", "GitHub", "Next.js", "Tailwind CSS",
                    // Design & Prototyping
                    "Figma", "Canva",
                    // Core Expertise
                    "Machine Learning"
                  ].map((keyword) => (
                    <span 
                      key={keyword} 
                      className="bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-700 transition-colors px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 cursor-default shadow-sm"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
              {/* Tempat foto profil */}
              <div className="w-72 h-72 bg-slate-200 rounded-2xl rotate-3 shadow-lg border-4 border-white relative overflow-hidden transition-transform hover:rotate-0 duration-500">
                <Image 
                  src="/profile.png"
                  alt="Foto Profil Emerald"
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

      {/* 3. PROJECTS SECTION */}
      <section id="projects" className="py-24 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 flex items-center gap-2">
            <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
            Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project) => (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100 cursor-pointer group flex flex-col h-full"
              >
                {/* Area Gambar */}
                <div className="h-48 bg-slate-200 relative overflow-hidden flex-shrink-0">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Lapisan gradien agar tag kategori lebih terbaca */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-80"></div>
                  
                  <div className="absolute bottom-4 left-4 flex gap-2 z-10">
                    <span className={`text-xs font-bold px-2 py-1 rounded shadow-sm ${project.color}`}>
                      {project.category}
                    </span>
                  </div>
                </div>
                {/* Area Teks */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
                    {project.shortDesc}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-50 flex items-center text-blue-600 font-medium text-sm">
                    View Details <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL POPUP PROJECT */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
          {/* Latar belakang yang bisa diklik untuk menutup */}
          <div 
            className="absolute inset-0" 
            onClick={() => {
              setSelectedProject(null);
              setIsImageExpanded(false);
            }}
          ></div>
          
          {/* Kontainer Modal */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto transform transition-all flex flex-col">
            {/* Tombol Tutup */}
            <button 
              onClick={() => {
                setSelectedProject(null);
                setIsImageExpanded(false);
              }}
              className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors z-10"
            >
              <FiX size={24} />
            </button>

            {/* Gambar Modal */}
            <div 
              className="h-64 sm:h-80 bg-slate-200 relative w-full flex-shrink-0 cursor-pointer group"
              onClick={() => setIsImageExpanded(true)}
            >
               <Image 
                 src={selectedProject.image} 
                 alt={selectedProject.title} 
                 fill 
                 className="object-cover"
                 sizes="(max-width: 768px) 100vw, 768px"
               />
               {/* Lapisan bayangan atas */}
               <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-slate-900/40 to-transparent"></div>
               
               {/* Efek Hover Kaca Pembesar */}
               <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-all duration-300 flex items-center justify-center">
                 <span className="opacity-0 group-hover:opacity-100 text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all">
                   🔍 Zoom in
                 </span>
               </div>
            </div>

            {/* Konten Modal */}
            <div className="p-6 sm:p-10 flex-grow">
              <div className="flex gap-2 mb-4">
                <span className={`text-xs font-bold px-2 py-1 rounded ${selectedProject.color}`}>
                  {selectedProject.category}
                </span>
                <span className="text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-600">
                  {selectedProject.tech}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                {selectedProject.title}
              </h3>
              <p 
                className="text-slate-600 leading-relaxed mb-8 text-lg whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: selectedProject.fullDesc }}
              />
              
              <div className="flex gap-4">
                {selectedProject.link !== "#" && (
                  <a 
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    Visit the Project <FiExternalLink />
                  </a>
                )}
                <button 
                  onClick={() => {
                    setSelectedProject(null);
                    setIsImageExpanded(false);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Close
                  {/* LIGHTBOX: Mode Gambar Layar Penuh */}
                  {isImageExpanded && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-md">
                      {/* Background klik untuk menutup */}
                      <div className="absolute inset-0 cursor-zoom-out" onClick={() => setIsImageExpanded(false)}></div>
                      
                      <button 
                        onClick={() => setIsImageExpanded(false)}
                        className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/25 rounded-full text-white transition-colors z-10"
                      >
                        <FiX size={28} />
                      </button>

                      <div className="relative w-full h-full max-w-7xl max-h-[90vh] pointer-events-none">
                        <Image 
                          src={selectedProject.image} 
                          alt={selectedProject.title} 
                          fill 
                          className="object-contain"
                          sizes="100vw"
                          quality={100}
                        />
                      </div>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Let's Collaborate</h2>
          <p className="text-slate-600 mb-10 leading-relaxed text-lg">
            Have a collaboration offer, a professional opportunity, or just want to exchange ideas on how data and modern technology can optimize systems? My inbox is always open. Let's connect!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a 
              href="mailto:emeraldalphanter@gmail.com" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-colors flex items-center gap-3 w-full sm:w-auto justify-center shadow-md shadow-blue-200"
            >
              <FiMail className="text-xl" /> Send an Email
            </a>
            <a 
              href="http://www.linkedin.com/in/emerald-ar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-lg font-medium transition-colors flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              <FiLinkedin className="text-xl text-blue-700" /> LinkedIn Profile
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Emerald Alphante Reirezqi. All rights reserved.</p>
      </footer>
    </main>
  );
};