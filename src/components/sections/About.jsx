import { Layers, MonitorPlay, Sparkles, Tv, Wallet, Wifi } from "lucide-react";
import photo from "./photo.png";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { domains, profile } from "../../data/resumeData";

const domainIcons = {
  "ISP Platforms": Wifi,
  "Payments & FinTech": Wallet,
  "IPTV & OTT": MonitorPlay,
  "Cross-Platform TV": Tv,
};

export const About = () => {
  return (
    <section
      id="about"
      className="w-full py-24 sm:py-32 relative"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <MotionSection>
          <SectionHeading
            kicker="01 · About Me"
            title="Engineering Real-World Production Platforms"
            subtitle="Bridging full-stack web architecture, financial billing accuracy, cloud infrastructure, and cross-platform Smart TV delivery."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 xl:col-span-4">
              <TiltCard
                glowColor="rgba(139, 92, 246, 0.22)"
                className="glass-panel border border-white/15 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="flex items-center gap-5 pb-6 border-b border-white/10">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-sky-400 to-violet-500 opacity-70 blur-sm" />
                    <img
                      src={photo}
                      alt={profile.name}
                      className="relative w-24 h-24 rounded-2xl object-cover border border-white/25"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white">
                      {profile.name}
                    </h3>
                    <p className="text-sm font-medium text-sky-400 mt-0.5">
                      {profile.role}
                    </p>
                    <p className="text-xs font-mono-code text-slate-300 mt-1">
                      {profile.location}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-6">
                  {profile.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-[#03050c]/75 border border-white/10 p-3.5"
                    >
                      <p className="text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white mt-1 leading-snug">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-600/20 to-violet-600/20 border border-sky-400/25 px-4 py-3 flex items-center gap-3 text-xs text-slate-100">
                  <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>
                    Focused on reliable payment flows, clean REST APIs, and
                    multi-device Smart TV deployment.
                  </span>
                </div>
              </TiltCard>
            </div>

            <div className="lg:col-span-7 xl:col-span-4 flex">
              <div className="w-full rounded-2xl glass-panel border border-white/15 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="font-mono-code text-xs uppercase tracking-widest text-violet-400 mb-3">
                    Executive Summary
                  </p>
                  <p className="text-slate-100 text-base sm:text-[17px] leading-relaxed">
                    {profile.summary}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/10">
                  <div>
                    <p className="text-xl sm:text-2xl font-display font-bold text-white">
                      4+
                    </p>
                    <p className="text-[11px] font-mono-code text-slate-400 mt-0.5">
                      Production Apps
                    </p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-display font-bold text-sky-400">
                      3 OS
                    </p>
                    <p className="text-[11px] font-mono-code text-slate-400 mt-0.5">
                      Smart TV Builds
                    </p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-display font-bold text-violet-400">
                      8.0
                    </p>
                    <p className="text-[11px] font-mono-code text-slate-400 mt-0.5">
                      B.Tech CGPA
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-12 xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {domains.map((domain) => {
                const Icon = domainIcons[domain.title] || Layers;
                return (
                  <TiltCard
                    key={domain.title}
                    maxTilt={7}
                    glowColor="rgba(56, 189, 248, 0.18)"
                    className="glass-panel border border-white/15 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="font-display font-semibold text-white text-base">
                          {domain.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {domain.description}
                      </p>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
};
