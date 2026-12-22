import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { GitHubIcon } from "../SocialIcons";
import { ProjectPreview } from "../ProjectPreview";
import { ProjectModal } from "../ProjectModal";
import { projects } from "../../data/resumeData";

const categories = [
  "All",
  "ISP & FinTech",
  "IPTV & Smart TV",
  "Cross-Platform TV",
  "CRM & DRM",
];

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalProject, setModalProject] = useState(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="w-full py-14 sm:py-16 border-b border-slate-800/80"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 mb-8">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1.5">
              Key Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white"
                      : "bg-[#111622] border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="rounded-xl surface-card border border-slate-800 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <ProjectPreview
                  type={project.previewType}
                  title={project.title}
                />

                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-blue-400 mb-1">
                    <Layers className="w-3 h-3" />
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-[#0b0f17] text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 7 && (
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-[#0b0f17] text-blue-400 border border-slate-800">
                      +{project.stack.length - 7} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-5 mt-5 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalProject(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  View Details
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0b0f17] border border-slate-800 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
};
