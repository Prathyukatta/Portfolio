import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { GitHubIcon } from "../SocialIcons";
import { ProjectPreview } from "../ProjectPreview";
import { ProjectModal } from "../ProjectModal";
import { Projects3DCanvas } from "../three/Projects3DCanvas";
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
  const [showcaseProject, setShowcaseProject] = useState(projects[0]);
  const [modalProject, setModalProject] = useState(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const nextList =
      cat === "All" ? projects : projects.filter((p) => p.category === cat);
    if (nextList.length > 0) {
      setShowcaseProject(nextList[0]);
    }
  };

  return (
    <section id="projects" className="w-full py-24 sm:py-32 relative">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <MotionSection>
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="04 · 3D Project Showcase"
              title="Production Systems & Interactive 3D Models"
              subtitle="Click any project card to morph the live 3D architectural model, inspect deliverables, or open the full architecture breakdown."
            />

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/25"
                        : "glass-panel border border-white/15 text-slate-200 hover:border-sky-400/45 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Showcase Featured Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch mb-8">
            <div className="lg:col-span-6">
              <Projects3DCanvas previewType={showcaseProject.previewType} />
            </div>

            <div className="lg:col-span-6 rounded-3xl glass-panel border border-white/15 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-code uppercase tracking-wider text-sky-300 bg-sky-500/15 border border-sky-400/30 px-3 py-1 rounded-full">
                    <Layers className="w-3.5 h-3.5" />
                    Active 3D Model · {showcaseProject.category}
                  </span>
                  <span className="font-mono-code text-xs text-slate-400">
                    {showcaseProject.stack.length} Technologies
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-display font-bold text-white">
                  {showcaseProject.title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-violet-300 mt-1">
                  {showcaseProject.subtitle}
                </p>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed mt-4">
                  {showcaseProject.summary}
                </p>

                <ul className="space-y-2.5 mt-5">
                  {showcaseProject.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setModalProject(showcaseProject)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Open Full Architecture
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={showcaseProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-xs sm:text-sm font-medium text-slate-100 hover:border-sky-400/50 transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Full-Width Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-6">
            {filtered.map((project) => {
              const isSelected = showcaseProject.id === project.id;
              return (
                <TiltCard
                  key={project.id}
                  maxTilt={6}
                  glowColor="rgba(139, 92, 246, 0.22)"
                  className={`glass-panel p-6 flex flex-col justify-between transition-colors border ${
                    isSelected
                      ? "border-sky-400/60 shadow-[0_0_35px_rgba(56,189,248,0.16)]"
                      : "border-white/15 hover:border-sky-400/40"
                  }`}
                >
                  <div
                    onClick={() => setShowcaseProject(project)}
                    className="space-y-4 cursor-pointer"
                  >
                    <ProjectPreview
                      type={project.previewType}
                      title={project.title}
                    />

                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-sky-300 mb-1.5">
                        <Layers className="w-3 h-3" />
                        {project.category}
                      </span>
                      <h3 className="text-xl font-display font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-violet-300">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-[#03050c]/85 text-slate-200 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-[#03050c]/85 text-sky-300 border border-sky-400/25">
                          +{project.stack.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setShowcaseProject(project)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                          : "bg-gradient-to-r from-blue-600/90 to-violet-600/90 text-white"
                      }`}
                    >
                      {isSelected ? "Active in 3D" : "Inspect 3D"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </MotionSection>
      </div>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </section>
  );
};
