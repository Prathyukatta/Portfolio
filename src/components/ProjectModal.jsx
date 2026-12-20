import { useEffect } from "react";
import { CheckCircle2, ExternalLink, Layers, X } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import { ProjectPreview } from "./ProjectPreview";

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-white/15 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-sky-300 bg-sky-500/10 border border-sky-400/25 px-2.5 py-1 rounded-full">
              <Layers className="w-3 h-3" />
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-2.5">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-violet-300 mt-0.5">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ProjectPreview type={project.previewType} title={project.title} />

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-5">
          {project.summary}
        </p>

        <div className="mt-5">
          <h4 className="font-mono-code text-xs uppercase tracking-widest text-slate-400 mb-3">
            Engineering Deliverables
          </h4>
          <ul className="space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-mono-code bg-[#040712] text-sky-200 border border-white/[0.08]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs font-semibold text-white hover:border-sky-400/50 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              GitHub Profile
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-xs font-semibold text-white"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
