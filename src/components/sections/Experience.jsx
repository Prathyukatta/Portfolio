import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeading } from "../ui/SectionHeading";
import { experiences } from "../../data/resumeData";

export const Experience = () => {
  return (
    <section id="experience" className="w-full py-24 sm:py-32 relative">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <MotionSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-5">
              <SectionHeading
                kicker="03 · Career Timeline"
                title="Professional Experience"
                subtitle="Delivering production full-stack features across ISP billing, IPTV launchers, SMS CRM, DRM, and LLM workflows."
              />

              <div className="rounded-2xl glass-panel border border-white/15 p-5 space-y-3">
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-sky-400">
                  Core Responsibilities
                </p>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Full-lifecycle feature delivery from database modeling and
                  Express.js REST APIs to Vue.js interfaces, payment workflows,
                  and Smart TV builds.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 xl:col-span-9 relative space-y-8 before:absolute before:inset-y-2 before:left-5 sm:before:left-6 before:w-px before:bg-gradient-to-b before:from-sky-400/80 before:via-violet-500/50 before:to-transparent">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={`${exp.role}-${exp.period}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative pl-14 sm:pl-16"
                >
                  <span
                    className={`absolute left-3 sm:left-4 top-7 w-4 h-4 rounded-full border-2 ${
                      exp.current
                        ? "bg-sky-400 border-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.85)]"
                        : "bg-[#03050c] border-violet-400"
                    }`}
                  />

                  <div className="rounded-2xl glass-panel border border-white/15 p-6 sm:p-8 hover:border-sky-400/40 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-white/10">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                              Present
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5">
                          <p className="inline-flex items-center gap-2 text-sky-300 font-medium text-sm sm:text-base">
                            <Briefcase className="w-4 h-4" />
                            {exp.company} · {exp.type}
                          </p>
                          <p className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                            <MapPin className="w-3.5 h-3.5 text-violet-400" />
                            {exp.location}
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#03050c]/85 border border-white/10 text-xs font-mono-code text-slate-200 shrink-0 self-start">
                        <Calendar className="w-3.5 h-3.5 text-sky-400" />
                        {exp.period}
                      </div>
                    </div>

                    <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-3 mt-5">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/10">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-blue-500/15 text-sky-300 border border-sky-400/25"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
};
