import { useState } from "react";
import {
  Calculator,
  Code2,
  Cpu,
  CreditCard,
  Layout,
  Server,
} from "lucide-react";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { Skills3DCanvas } from "../three/Skills3DCanvas";
import { skillCategories } from "../../data/resumeData";

const iconMap = {
  "Languages & Databases": Code2,
  Frontend: Layout,
  "Backend & APIs": Server,
  "Payments & Integrations": CreditCard,
  "Billing & Business Logic": Calculator,
  "Smart TV, DevOps & AI": Cpu,
};

const accentMap = {
  blue: "from-blue-500/25 to-sky-500/10 border-blue-400/35 text-blue-300",
  violet: "from-violet-500/25 to-purple-500/10 border-violet-400/35 text-violet-300",
  cyan: "from-sky-500/25 to-cyan-500/10 border-sky-400/35 text-sky-300",
  indigo: "from-indigo-500/25 to-blue-500/10 border-indigo-400/35 text-indigo-300",
  sky: "from-cyan-500/25 to-blue-500/10 border-cyan-400/35 text-cyan-300",
  purple: "from-purple-500/25 to-violet-500/10 border-purple-400/35 text-purple-300",
};

export const Skills = () => {
  const [selected, setSelected] = useState("All");

  const visibleCategories =
    selected === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.title === selected);

  const handle3DSelect = (title) => {
    setSelected((prev) => (prev === title ? "All" : title));
  };

  return (
    <section
      id="skills"
      className="w-full py-24 sm:py-32 relative"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <MotionSection>
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8">
            <SectionHeading
              kicker="02 · 3D Technical Matrix"
              title="Interactive 3D Stack & Capabilities"
              subtitle="Hover and click the rotating 3D objects below—or filter categories—to inspect technologies including Docker, CI/CD Pipelines, and AWS."
            />

            <div className="flex flex-wrap gap-2">
              {["All", ...skillCategories.map((c) => c.title)].map((tab) => {
                const active = selected === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelected(tab)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/25"
                        : "glass-panel border border-white/15 text-slate-200 hover:border-sky-400/45 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D WebGL Cubes / Spheres / Octahedrons Stage */}
          <div className="mb-8">
            <Skills3DCanvas
              categories={skillCategories}
              selectedTitle={selected}
              onSelectCategory={handle3DSelect}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleCategories.map((category) => {
              const Icon = iconMap[category.title] || Code2;
              const badgeClasses = accentMap[category.accent] || accentMap.blue;

              return (
                <TiltCard
                  key={category.title}
                  className="glass-panel border border-white/15 p-6 sm:p-7 hover:border-sky-400/40 transition-colors"
                >
                  <div className="flex items-center gap-3.5 mb-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br border flex items-center justify-center ${badgeClasses}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-display font-bold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#03050c]/85 text-slate-100 border border-white/10 hover:border-sky-400/45 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </MotionSection>
      </div>
    </section>
  );
};
