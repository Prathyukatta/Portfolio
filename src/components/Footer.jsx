import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { profile } from "../data/resumeData";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 py-8 text-xs sm:text-sm text-slate-400 bg-[#03050c]">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-sky-400/30 text-sky-300 font-mono-code text-[11px] font-bold">
            KP
          </span>
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.role}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a href="#home" className="hover:text-sky-300 transition-colors">
            Top
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-sky-400 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-slate-400 hover:text-violet-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
