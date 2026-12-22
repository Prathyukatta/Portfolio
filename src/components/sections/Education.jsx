import { Award, GraduationCap, Medal } from "lucide-react";
import {
  certificationsAndAchievements,
  education,
} from "../../data/resumeData";

export const Education = () => {
  return (
    <section
      id="education"
      className="w-full py-14 sm:py-16 border-b border-slate-800/80"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-8">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400">
            Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1.5">
            Education &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-xl surface-card border border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-400 flex items-center justify-center mb-5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                Bachelor&apos;s Degree
              </p>
              <h3 className="text-xl font-bold text-white mt-1.5 leading-snug">
                {education.degree}
              </h3>
              <p className="text-sm text-slate-300 mt-2">
                {education.institution}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono-code text-slate-400">
                {education.period}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-semibold">
                CGPA: {education.cgpa}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-xl surface-card border border-slate-800 p-6 sm:p-7 divide-y divide-slate-800">
            {certificationsAndAchievements.map((item) => {
              const isAchievement = item.kind === "Achievement";
              return (
                <div
                  key={item.title}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                        isAchievement
                          ? "bg-amber-500/10 border-amber-500/25 text-amber-400"
                          : "bg-blue-500/10 border-blue-500/25 text-blue-400"
                      }`}
                    >
                      {isAchievement ? (
                        <Medal className="w-4 h-4" />
                      ) : (
                        <Award className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.issuer}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono-code text-[11px] text-slate-400 shrink-0">
                    {item.kind}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
