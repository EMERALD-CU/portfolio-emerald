import { FiMail, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white px-4 sm:px-6 lg:px-8 border-t border-slate-100">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
          Get in Touch
        </span>
        <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-6">
          Let&apos;s Collaborate
        </h2>
        <p className="text-slate-600 mb-10 leading-relaxed text-lg">
          Have a collaboration offer, a data analytics opportunity, or want to discuss how data and modern technology can optimize business operations? My inbox is always open.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="mailto:emeraldalphanter@gmail.com"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-medium transition-colors flex items-center gap-3 w-full sm:w-auto justify-center shadow-md shadow-emerald-200/70"
          >
            <FiMail className="text-xl" /> Send an Email
          </a>
          <a
            href="https://www.linkedin.com/in/emerald-ar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-lg font-medium transition-colors flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <FiLinkedin className="text-xl text-emerald-700" /> LinkedIn Profile
          </a>
        </div>
      </div>
    </section>
  );
}