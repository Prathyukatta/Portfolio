import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "../../data/resumeData";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="w-full py-14 sm:py-16 border-b border-slate-800/80"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400">
              Career Timeline
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1.5">
              Professional Experience
            </h2>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Full-stack engineering across ISP subscriber billing, IPTV
              launchers, Smart TV builds, SMS CRM, DRM, and AI integration.
            </p>
          </div>

          <div className="lg:col-span-8 relative space-y-5 before:absolute before:inset-y-2 before:left-4 before:w-px before:bg-slate-800">
            {experiences.map((exp) => (
              <div
                key={`${exp.role}-${exp.period}`}
                className="relative pl-12"
              >
                <span
                  className={`absolute left-2.5 top-6 w-3 h-3 rounded-full border-2 ${
                    exp.current
                      ? "bg-blue-500 border-blue-300"
                      : "bg-[#0b0f17] border-slate-500"
                  }`}
                />

                <article className="rounded-xl surface-card border border-slate-800 p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                            Present
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400">
                          <Briefcase className="w-4 h-4" />
                          {exp.company} · {exp.type}
                        </p>
                        <p className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0b0f17] border border-slate-800 font-mono-code text-xs text-slate-300 shrink-0 self-start">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-2.5 mt-4">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-800">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-[#0b0f17] text-slate-300 border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
