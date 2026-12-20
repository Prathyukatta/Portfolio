import { CreditCard, ShieldCheck, Tv, Users } from "lucide-react";

export const ProjectPreview = ({ type, title }) => {
  if (type === "billing") {
    return (
      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#071126] via-[#0a1632] to-[#140e2d] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400/70" />
            <span className="w-2 h-2 rounded-full bg-amber-400/70" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
          </div>
          <span className="font-mono-code text-[10px] text-sky-300 bg-sky-500/15 border border-sky-400/25 px-2 py-0.5 rounded-full">
            RAZORPAY · eKYC · RAILTEL
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-auto pt-2">
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">WALLET</p>
            <p className="text-xs font-bold text-sky-300 mt-1">Deductions</p>
            <div className="h-1.5 w-10 rounded-full bg-sky-400/40 mt-1.5" />
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">KYC</p>
            <p className="text-xs font-bold text-emerald-300 mt-1">Verified</p>
            <div className="h-1.5 w-12 rounded-full bg-emerald-400/40 mt-1.5" />
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5">
            <p className="text-[9px] font-mono-code text-slate-400">INVOICE</p>
            <p className="text-xs font-bold text-violet-300 mt-1">Auto-Gen</p>
            <div className="h-1.5 w-9 rounded-full bg-violet-400/40 mt-1.5" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400">
          <span className="inline-flex items-center gap-1 text-sky-300">
            <CreditCard className="w-3 h-3" /> {title}
          </span>
          <span>PostgreSQL · MySQL</span>
        </div>
      </div>
    );
  }

  if (type === "launcher") {
    return (
      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#081229] via-[#111535] to-[#1b0f35] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-violet-300 bg-violet-500/15 border border-violet-400/25 px-2 py-0.5 rounded-full">
            LIVE TV · LAUNCHER
          </span>
          <span className="font-mono-code text-[10px] text-emerald-300">
            WhatsApp Alerts
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 my-auto pt-2">
          <div className="col-span-2 rounded-lg bg-gradient-to-br from-blue-600/30 to-violet-600/30 border border-sky-400/30 p-2.5 flex flex-col justify-between">
            <Tv className="w-4 h-4 text-sky-300" />
            <p className="text-[11px] font-semibold text-white mt-2">
              Live Stream UI
            </p>
          </div>
          <div className="col-span-2 rounded-lg bg-white/[0.04] border border-white/10 p-2.5 flex flex-col justify-between">
            <p className="text-[9px] font-mono-code text-slate-400">PRO-RATA</p>
            <p className="text-[11px] font-semibold text-violet-300 mt-2">
              Plan Change &amp; Expiry
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400">
          <span>Companion App Flow</span>
          <span>APK · IPK · WGT</span>
        </div>
      </div>
    );
  }

  if (type === "packaging") {
    return (
      <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#061326] via-[#0c1a36] to-[#111233] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-sky-300 bg-sky-500/15 border border-sky-400/25 px-2 py-0.5 rounded-full">
            SMART TV BUILDS
          </span>
          <span className="font-mono-code text-[10px] text-slate-400">
            ADB PROVISIONING
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 my-auto pt-2 text-center">
          {[
            { os: "Android TV", pkg: ".APK", color: "text-emerald-300" },
            { os: "LG webOS", pkg: ".IPK", color: "text-sky-300" },
            { os: "Samsung Tizen", pkg: ".WGT", color: "text-violet-300" },
          ].map((item) => (
            <div
              key={item.pkg}
              className="rounded-lg bg-white/[0.04] border border-white/10 py-3 px-2"
            >
              <p className={`font-mono-code text-xs font-bold ${item.color}`}>
                {item.pkg}
              </p>
              <p className="text-[10px] text-slate-300 mt-1">{item.os}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400">
          <span>Android Studio · Tizen Studio</span>
          <span>Cross-Platform</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#071024] via-[#0d1431] to-[#180d31] border border-white/10 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-[10px] text-indigo-300 bg-indigo-500/15 border border-indigo-400/25 px-2 py-0.5 rounded-full">
          SMS CRM &amp; DRM
        </span>
        <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-emerald-300">
          <ShieldCheck className="w-3 h-3" /> Sync Ready
        </span>
      </div>

      <div className="space-y-2 my-auto pt-2">
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-200">
            <Users className="w-3.5 h-3.5 text-sky-400" /> Subscriber Sync
          </span>
          <span className="text-[10px] font-mono-code text-sky-300">REST API</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
          <span className="text-[11px] text-slate-200">
            DRM Search &amp; Pagination
          </span>
          <span className="text-[10px] font-mono-code text-violet-300">
            Razorpay
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400">
        <span>Validity &amp; Wallets</span>
        <span>Vue.js · Express.js</span>
      </div>
    </div>
  );
};
