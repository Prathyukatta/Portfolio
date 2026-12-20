import { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import {
  profile,
  skillCategories,
  experiences,
  projects,
  domains,
  education,
  certificationsAndAchievements,
} from "../data/resumeData";

export const ResumeModal = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const pdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-slate-900 border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 bg-slate-900/95 backdrop-blur-md border-b border-white/10">
          <div>
            <p className="text-[11px] font-mono-code uppercase tracking-wider text-sky-400">
              1-Page Executive Resume
            </p>
            <h3 className="text-base sm:text-lg font-display font-bold text-white">
              {profile.name} — {profile.role}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/15 text-slate-200 hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
              Open PDF
            </a>
            <a
              href={pdfUrl}
              download="Katta_Prathyusha_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white shadow-md transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Classic LaTeX-Style Sheet */}
        <div className="p-4 sm:p-7 bg-slate-950/70">
          <div className="bg-white text-slate-900 rounded-xl shadow-xl p-6 sm:p-10 space-y-5 text-[13px] leading-snug">
            <header className="text-center space-y-1">
              <h2 className="text-2xl sm:text-[26px] font-serif font-bold tracking-wide text-slate-950">
                {profile.name.toUpperCase()}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                {profile.role} · {profile.location}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-slate-700">
                <span>{profile.phone}</span>
                <span className="text-slate-300">|</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-blue-700 hover:underline"
                >
                  {profile.email}
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  LinkedIn
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  GitHub
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href={profile.links.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  Portfolio
                </a>
              </div>
            </header>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-1.5">
                Summary
              </h4>
              <p className="text-slate-800 leading-relaxed">{profile.summary}</p>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-1.5">
                Technical Skills
              </h4>
              <div className="space-y-1">
                {skillCategories.map((cat) => (
                  <p key={cat.title} className="text-slate-800">
                    <strong className="text-slate-950">{cat.title}:</strong>{" "}
                    {cat.items.join(", ")}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2">
                Professional Experience
              </h4>
              <div className="space-y-3">
                {experiences.map((exp) => (
                  <div key={`${exp.role}-${exp.period}`}>
                    <div className="flex flex-wrap justify-between gap-2">
                      <strong className="text-slate-950">{exp.company}</strong>
                      <span className="text-xs font-semibold text-slate-800">
                        {exp.period}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 text-xs italic text-slate-700 mb-1">
                      <span>
                        {exp.role} · {exp.type}
                      </span>
                      <span>Bangalore, India</span>
                    </div>
                    <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-800">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-2">
                Key Projects
              </h4>
              <div className="space-y-2.5">
                {projects.map((p) => (
                  <div key={p.id}>
                    <p className="text-slate-950">
                      <strong>
                        {p.title} — {p.subtitle}
                      </strong>{" "}
                      <span className="italic text-xs font-normal text-slate-700">
                        | {p.stack.join(", ")}
                      </span>
                    </p>
                    <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-800 mt-0.5">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-1.5">
                Domain Expertise
              </h4>
              <p className="text-slate-800">
                {domains
                  .map((d) => `${d.title}: ${d.description}`)
                  .join(" · ")}
              </p>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-900 pb-0.5 mb-1.5">
                Education, Certifications &amp; Achievements
              </h4>
              <div className="flex flex-wrap justify-between gap-2">
                <strong className="text-slate-950">
                  {education.institution} — {education.degree}
                </strong>
                <span className="text-xs font-semibold text-slate-800">
                  {education.period} · CGPA: {education.cgpa}
                </span>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-800 mt-1">
                {certificationsAndAchievements.map((c) => (
                  <li key={c.title}>
                    <strong className="text-slate-950">{c.issuer}:</strong>{" "}
                    {c.title}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
