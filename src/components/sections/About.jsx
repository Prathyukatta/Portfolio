import { Layers, MonitorPlay, Tv, Wallet, Wifi } from "lucide-react";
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
      className="w-full py-14 sm:py-16 border-b border-slate-800/80"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 rounded-xl surface-card border border-slate-800 p-6 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400">
                About Me
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Engineering Reliable Production Software
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {profile.summary}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800">
              <div>
                <p className="text-lg font-bold text-white">4+</p>
                <p className="text-[11px] text-slate-400">Production Apps</p>
              </div>
              <div>
                <p className="text-lg font-bold text-blue-400">3 OS</p>
                <p className="text-[11px] text-slate-400">Smart TV Builds</p>
              </div>
              <div>
                <p className="text-lg font-bold text-white">8.0</p>
                <p className="text-[11px] text-slate-400">B.Tech CGPA</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {domains.map((domain) => {
              const Icon = domainIcons[domain.title] || Layers;
              return (
                <div
                  key={domain.title}
                  className="rounded-xl surface-card border border-slate-800 p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-400 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-semibold text-white text-base">
                        {domain.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {domain.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
