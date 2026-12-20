import { Award, GraduationCap, Medal } from "lucide-react";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import {
  certificationsAndAchievements,
  education,
} from "../../data/resumeData";

export const Education = () => {
  return (
    <section id="education" className="w-full py-24 sm:py-32 relative">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <MotionSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                kicker="05 · Academic & Credentials"
                title="Education & Achievements"
                subtitle="Academic foundation in Computer Science paired with verified technical certifications and state-level athletic honors."
              />

              <TiltCard
                maxTilt={6}
                glowColor="rgba(56, 189, 248, 0.2)"
                className="glass-panel border border-white/15 p-6 sm:p-8"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/25 to-violet-500/25 border border-sky-400/35 text-sky-300 flex items-center justify-center mb-5">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-sky-400">
                  Undergraduate Degree
                </p>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1.5 leading-snug">
                  {education.degree}
                </h3>
                <p className="text-sm sm:text-base text-slate-200 mt-2">
                  {education.institution}
                </p>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="font-mono-code text-xs text-slate-300">
                    {education.period}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                    CGPA: {education.cgpa}
                  </span>
                </div>
              </TiltCard>
            </div>

            <div className="lg:col-span-7 relative space-y-5 before:absolute before:inset-y-2 before:left-5 sm:before:left-6 before:w-px before:bg-gradient-to-b before:from-sky-400/70 before:via-violet-500/45 before:to-transparent">
              {certificationsAndAchievements.map((item) => {
                const isAchievement = item.kind === "Achievement";
                return (
                  <div key={item.title} className="relative pl-14 sm:pl-16">
                    <span
                      className={`absolute left-3 sm:left-4 top-7 w-4 h-4 rounded-full border-2 ${
                        isAchievement
                          ? "bg-amber-400 border-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.65)]"
                          : "bg-[#03050c] border-violet-400"
                      }`}
                    />
                    <TiltCard
                      maxTilt={5}
                      glowColor="rgba(139, 92, 246, 0.16)"
                      className="glass-panel border border-white/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-violet-400/40 transition-all"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                            isAchievement
                              ? "bg-amber-500/15 border-amber-400/30 text-amber-300"
                              : "bg-violet-500/15 border-violet-400/30 text-violet-300"
                          }`}
                        >
                          {isAchievement ? (
                            <Medal className="w-5 h-5" />
                          ) : (
                            <Award className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base sm:text-lg font-display font-bold text-white">
                              {item.title}
                            </h4>
                            <span
                              className={`text-[10px] font-mono-code uppercase px-2.5 py-0.5 rounded-full border ${
                                isAchievement
                                  ? "bg-amber-500/10 text-amber-300 border-amber-400/25"
                                  : "bg-violet-500/10 text-violet-300 border-violet-400/25"
                              }`}
                            >
                              {item.kind}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 mt-1">
                            {item.issuer}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono-code text-xs text-slate-400 shrink-0">
                        {item.period}
                      </span>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
};
