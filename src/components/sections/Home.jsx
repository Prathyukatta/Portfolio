import { ArrowRight, Download, FileText, Mail, MapPin } from "lucide-react";
import photo from "./photo.png";
import { Hero3DAccent } from "../Hero3DAccent";
import { GitHubIcon, LinkedInIcon } from "../SocialIcons";
import { profile } from "../../data/resumeData";

export const Home = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative w-full pt-24 pb-14 sm:pt-28 sm:pb-16 border-b border-slate-800/80 hero-glow overflow-hidden"
    >
      {/* Subtle Abstract Wave Contour Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 380"
        fill="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-auto opacity-30"
      >
        <path
          d="M0 240C260 175 440 315 740 245C1040 175 1210 95 1440 155"
          stroke="url(#waveGrad1)"
          strokeWidth="1.2"
        />
        <path
          d="M0 290C290 225 480 355 770 285C1060 215 1230 145 1440 205"
          stroke="url(#waveGrad1)"
          strokeWidth="1"
          opacity="0.6"
        />
        <defs>
          <linearGradient
            id="waveGrad1"
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Introduction */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Software Engineer I @ Infynect Labs (HEPI TV)
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                {profile.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono-code text-xs sm:text-sm uppercase tracking-[0.2em] text-blue-400">
                {profile.role}
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Hi, I&apos;m{" "}
                <span className="text-blue-400">{profile.name}</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {profile.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-medium text-sm transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                View Resume
              </button>

              <a
                href={`${import.meta.env.BASE_URL}Resume.pdf`}
                download="Katta_Prathyusha_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-medium text-sm transition-colors"
              >
                <Download className="w-4 h-4 text-blue-400" />
                Download PDF
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-transparent hover:bg-slate-900 border border-slate-800 text-slate-200 font-medium text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                Contact
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs sm:text-sm text-slate-400">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub
              </a>
              <span className="text-slate-700">|</span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-blue-400" />
                LinkedIn
              </a>
              <span className="text-slate-700">|</span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                {profile.email}
              </a>
            </div>

            {/* Key Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
              {profile.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg bg-[#111622] border border-slate-800 px-3.5 py-2.5"
                >
                  <p className="text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="text-xs font-semibold text-slate-100 mt-0.5 truncate">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Executive Card with Subtle Interactive 3D Top Stage */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-lg rounded-2xl surface-card border border-slate-800 overflow-hidden">
              <div className="bg-[#090d16] border-b border-slate-800/90">
                <Hero3DAccent />
              </div>

              <div className="p-6 flex items-center gap-4">
                <img
                  src={photo}
                  alt={profile.name}
                  className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-white truncate">
                    {profile.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-blue-400 font-medium">
                    {profile.role}
                  </p>
                  <p className="text-xs font-mono-code text-slate-400 mt-0.5">
                    B.Tech CSE · CGPA 8.0 · Bangalore
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
