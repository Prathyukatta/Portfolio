import { useState } from "react";
import {
  Calculator,
  Code2,
  Cpu,
  CreditCard,
  Layout,
  Server,
} from "lucide-react";
import { skillCategories } from "../../data/resumeData";

const iconMap = {
  "Languages & Databases": Code2,
  Frontend: Layout,
  "Backend & APIs": Server,
  "Payments & Integrations": CreditCard,
  "Billing & Business Logic": Calculator,
  "Smart TV, DevOps & AI": Cpu,
};

export const Skills = () => {
  const [selected, setSelected] = useState("All");

  const visible =
    selected === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.title === selected);

  return (
    <section
      id="skills"
      className="w-full py-14 sm:py-16 border-b border-slate-800/80"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 mb-8">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400">
              Technical Skills
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-1.5">
              Stack &amp; Capabilities
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", ...skillCategories.map((c) => c.title)].map((tab) => {
              const active = selected === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelected(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white"
                      : "bg-[#111622] border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visible.map((category) => {
            const Icon = iconMap[category.title] || Code2;
            return (
              <div
                key={category.title}
                className="rounded-xl surface-card border border-slate-800 p-6"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-400 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#0b0f17] text-slate-200 border border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
