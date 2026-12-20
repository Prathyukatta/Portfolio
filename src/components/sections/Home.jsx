import { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Download,
  FileText,
  Mail,
  MapPin,
  Move3d,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../SocialIcons";
import { profile } from "../../data/resumeData";

export const Home = ({ onOpenResume, dragOffsetRef }) => {
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!dragging.current || !dragOffsetRef?.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    dragOffsetRef.current.y += dx * 0.008;
    dragOffsetRef.current.x += dy * 0.008;
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-8 overflow-hidden"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-white/15 text-xs text-slate-200">
              <span className="inline-flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Software Engineer I · Infynect Labs (HEPI TV)
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                {profile.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono-code text-xs sm:text-sm uppercase tracking-[0.26em] text-sky-400">
                {profile.role} · 3D Digital Portfolio
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-bold tracking-tight text-white leading-[1.04]">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </h1>
              <p className="text-base sm:text-xl text-slate-200/95 max-w-2xl leading-relaxed">
                {profile.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 hover:shadow-violet-600/40 hover:-translate-y-0.5 transition-all"
              >
                Explore 3D Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel border border-white/15 text-slate-100 font-semibold text-sm hover:border-sky-400/50 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                View Resume
              </button>

              <a
                href={`${import.meta.env.BASE_URL}Resume.pdf`}
                download="Katta_Prathyusha_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl glass-panel border border-white/15 text-slate-200 font-medium text-sm hover:border-violet-400/45 hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4 text-violet-400" />
                PDF
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl glass-panel border border-white/15 text-slate-200 font-medium text-sm hover:border-sky-400/45 hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                Contact
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm text-slate-300">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-slate-200" />
                GitHub
              </a>
              <span className="text-slate-600">/</span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-sky-400" />
                LinkedIn
              </a>
              <span className="text-slate-600">/</span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-violet-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-400" />
                {profile.email}
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15">
              {profile.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl glass-panel border border-white/10 px-3.5 py-2.5"
                >
                  <p className="text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
                    {item.label}
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5 truncate">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Transparent Interactive 3D Viewport Zone */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="lg:col-span-6 h-[320px] sm:h-[420px] lg:h-[580px] relative cursor-grab active:cursor-grabbing select-none flex items-end justify-center lg:justify-end"
          >
            <div className="pointer-events-none inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/15 text-[11px] font-mono-code text-sky-300 mb-3">
              <Move3d className="w-3.5 h-3.5" />
              Move cursor or drag to rotate 3D core
            </div>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex justify-center pt-4 relative z-10">
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-[0.24em] text-slate-300 hover:text-sky-300 transition-colors"
        >
          <span>Scroll to dive deeper</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
