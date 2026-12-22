import { CreditCard, ShieldCheck, Tv, Users } from "lucide-react";

export const ProjectPreview = ({ type, title }) => {
  if (type === "billing") {
    return (
      <div className="h-40 w-full rounded-xl bg-[#0b0f17] border border-slate-800 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 rounded-md">
            RAZORPAY · eKYC · RAILTEL
          </span>
          <span className="font-mono-code text-[10px] text-slate-500">
            PostgreSQL · MySQL
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-[#111622] border border-slate-800 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">WALLET</p>
            <p className="text-xs font-semibold text-blue-300 mt-1">Deductions</p>
          </div>
          <div className="rounded-lg bg-[#111622] border border-slate-800 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">KYC</p>
            <p className="text-xs font-semibold text-emerald-400 mt-1">Verified</p>
          </div>
          <div className="rounded-lg bg-[#111622] border border-slate-800 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">INVOICE</p>
            <p className="text-xs font-semibold text-slate-200 mt-1">Auto-Gen</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-slate-300">
            <CreditCard className="w-3.5 h-3.5 text-blue-400" /> {title}
          </span>
          <span>Linux · Nginx</span>
        </div>
      </div>
    );
  }

  if (type === "launcher") {
    return (
      <div className="h-40 w-full rounded-xl bg-[#0b0f17] border border-slate-800 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 rounded-md">
            LIVE TV · LAUNCHER
          </span>
          <span className="font-mono-code text-[10px] text-emerald-400">
            WhatsApp Alerts
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg bg-[#111622] border border-slate-800 p-2.5 flex items-center gap-2.5">
            <Tv className="w-4 h-4 text-blue-400 shrink-0" />
            <span className="text-xs font-semibold text-slate-200">
              Live Stream UI
            </span>
          </div>
          <div className="rounded-lg bg-[#111622] border border-slate-800 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">PRO-RATA</p>
            <p className="text-xs font-semibold text-blue-300 mt-0.5">
              Plan Change &amp; Expiry
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400">
          <span>Companion App Flow</span>
          <span>APK · IPK · WGT</span>
        </div>
      </div>
    );
  }

  if (type === "packaging") {
    return (
      <div className="h-40 w-full rounded-xl bg-[#0b0f17] border border-slate-800 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 rounded-md">
            SMART TV BUILDS
          </span>
          <span className="font-mono-code text-[10px] text-slate-400">
            ADB PROVISIONING
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { os: "Android TV", pkg: ".APK", color: "text-emerald-400" },
            { os: "LG webOS", pkg: ".IPK", color: "text-blue-400" },
            { os: "Samsung Tizen", pkg: ".WGT", color: "text-slate-200" },
          ].map((item) => (
            <div
              key={item.pkg}
              className="rounded-lg bg-[#111622] border border-slate-800 py-2.5 px-2"
            >
              <p className={`font-mono-code text-xs font-bold ${item.color}`}>
                {item.pkg}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">{item.os}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400">
          <span>Android Studio · Tizen Studio</span>
          <span>Cross-Platform</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-40 w-full rounded-xl bg-[#0b0f17] border border-slate-800 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 rounded-md">
          SMS CRM &amp; DRM
        </span>
        <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-emerald-400">
          <ShieldCheck className="w-3 h-3" /> Sync Ready
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-lg bg-[#111622] border border-slate-800 px-3 py-2 flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span className="text-xs text-slate-200">Subscriber Sync</span>
        </div>
        <div className="rounded-lg bg-[#111622] border border-slate-800 px-3 py-2">
          <span className="text-xs text-slate-200">DRM Search &amp; Paging</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400">
        <span>Validity &amp; Wallets</span>
        <span>Vue.js · Express.js</span>
      </div>
    </div>
  );
};
