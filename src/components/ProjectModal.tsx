"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FiX, FiExternalLink, FiZoomIn } from "react-icons/fi";
import { Project } from "@/types/project";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isImageExpanded) {
          setIsImageExpanded(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isImageExpanded, onClose]);

  return (
    <>
      {/* MAIN MODAL */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm"
      >
        {/* Backdrop click to close */}
        <div className="absolute inset-0" onClick={onClose}></div>

        {/* Modal Container */}
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col z-10">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full text-slate-700 shadow-sm transition-colors z-20 cursor-pointer"
          >
            <FiX size={22} />
          </button>

          {/* Project Cover Image */}
          <div
            className="h-64 sm:h-80 bg-slate-200 relative w-full flex-shrink-0 cursor-zoom-in group"
            onClick={() => setIsImageExpanded(true)}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
            <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-slate-900/35 to-transparent"></div>
            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-all duration-300 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 text-white text-sm font-medium bg-slate-900/70 px-4 py-2 rounded-full backdrop-blur-sm flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all">
                <FiZoomIn size={16} /> Click to expand
              </span>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-10 flex-grow">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${project.color}`}>
                {project.category}
              </span>
              {project.tech.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>

            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5 leading-snug"
            >
              {project.title}
            </h3>

            <div
              className="text-slate-600 leading-relaxed mb-8 text-base whitespace-pre-line"
              dangerouslySetInnerHTML={{ __html: project.fullDesc }}
            />

            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
              {project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  {project.linkLabel} <FiExternalLink />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LIGHTBOX (Fullscreen Image Preview — outside modal & button) */}
      {isImageExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project image"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/95 p-4 md:p-8 backdrop-blur-md"
        >
          <div
            className="absolute inset-0 cursor-zoom-out"
            onClick={() => setIsImageExpanded(false)}
          ></div>

          <button
            type="button"
            onClick={() => setIsImageExpanded(false)}
            aria-label="Close fullscreen image"
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/25 rounded-full text-white transition-colors z-20 cursor-pointer"
          >
            <FiX size={28} />
          </button>

          <div className="relative w-full h-full max-w-7xl max-h-[90vh] pointer-events-none z-10">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-contain"
              sizes="100vw"
              quality={100}
            />
          </div>
        </div>
      )}
    </>
  );
}